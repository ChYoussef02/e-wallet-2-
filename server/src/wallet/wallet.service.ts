import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource, EntityManager } from 'typeorm';
import { Wallet } from './entity/wallet.entity';
import { User } from 'src/user/entities/user.entities';
import { Transaction } from './dto/transaction.entities';
import { Notification } from '../notification/entity/notification.entity';
import { SendMoneyDto } from './dto/send-money.dto';
import { TransactionResponseDto } from './dto/transaction-response.dto';
import { NotificationService } from 'src/notification/notification.service';
import { TransactionFee } from './entity/transaction-fee.entity';
import { TransactionVolume } from './entity/transaction-volume.entity';
import { TotalBalance } from './entity/total-balance.entity';
import { FeeStructure} from '../feeManagement/entity/feeStructure.entity';
import axios from "axios"
import { Role } from 'src/auth/enums/roles.enum';



@Injectable()
export class WalletService {
  constructor(
    @InjectRepository(Wallet)
    private readonly walletRepository: Repository<Wallet>,
    @InjectRepository(Transaction)
    private readonly transactionRepository: Repository<Transaction>,
    @InjectRepository(Notification)
    private readonly notificationRepository: Repository<Notification>,
    private readonly notificationService: NotificationService,
    private readonly dataSource: DataSource,
    @InjectRepository(TransactionFee)
    private readonly transactionFeeRepository: Repository<TransactionFee>,
    @InjectRepository(TransactionVolume)
    private readonly transactionVolumeRepository: Repository<TransactionVolume>,
    @InjectRepository(TotalBalance)
    private readonly totalBalanceRepository: Repository<TotalBalance>,
    @InjectRepository(FeeStructure)
    private readonly feeStructureRepository: Repository<FeeStructure>,



  ) {}

  async createWallet(user)  : Promise<Wallet> {
    const wallet = this.walletRepository.create({ user});
    return this.walletRepository.save(wallet);
  }

  async getBalance(userId: number): Promise<number> {
    const wallet = await this.walletRepository.findOne({
      where: { user: { id: userId } },
      relations: ['user'],
    });

    if (!wallet) {
      throw new NotFoundException('Wallet not found');
    }
    return wallet.balance / 1000;
  }

  async updateBalance(parsedOrderId: number, amount: number): Promise<Wallet> {
    const wallet = await this.walletRepository.findOne({
      where: { user: { id: parsedOrderId } },
      relations: ['user'],
    });

    if (!wallet) {
      throw new NotFoundException('Wallet not found');
    }

    // Update the wallet balance
    wallet.balance = Number(wallet.balance) + Number(amount);     console.log("wallet :",wallet)
     await this.walletRepository.save(wallet);

     const fundingTransaction = this.transactionRepository.create({
      owner: wallet.user.id,
      receiverWalletId: wallet.walletId,
      receiverEmail: wallet.user.email,
      amount : amount / 1000,
      status: 'SUCCESS',
      category: 'Funding Wallet',
      date: new Date(),
    });
      await this.transactionRepository.save(fundingTransaction);
      console.log("this is the ammount in update total balance",amount)
      const totalBalanceRepo = this.dataSource.getRepository(TotalBalance);
      let chargeVolumeRecord = await totalBalanceRepo.findOne({ where: { id: 6 } });

      if (!chargeVolumeRecord) {
        // Create new record if it doesn't exist
        chargeVolumeRecord = totalBalanceRepo.create({
          id: 6,
          totalCharges: amount,
        });
      } else {
        // Update the totalCharges by adding the new amount
        chargeVolumeRecord.totalCharges += amount;
      }

      // Save the record (either new or updated)
      await totalBalanceRepo.save(chargeVolumeRecord);



    return wallet;
  }


  async sendMoney(sendMoneyDto: SendMoneyDto): Promise<boolean> {
    const { userId, amount, recipientIdentifier , note } = sendMoneyDto;
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    console.log('dto :', sendMoneyDto);

    // Security check
    if (amount >500000) {
      throw new Error(`you cant transfer this amount : ${amount} its more than 5000`);
    }

    // Fee setup
    const activeFee = await queryRunner.manager.findOne(FeeStructure, {
      where: {
        active: true,
        appliesTo: 'transfers',
      },
    });

    let transactionFee = 0;

    if (activeFee) {
      if (activeFee.type === 'percentage') {
        transactionFee = (amount * activeFee.value) / 100;
      } else if (activeFee.type === 'fixed') {
        transactionFee = activeFee.value;
      } else {
        throw new Error(`Unsupported fee type: ${activeFee.type}`);
      }
    }

    if (!recipientIdentifier || !amount) {
      throw new BadRequestException('Recipient identifier and amount are required');
    }

    try {
      const senderWallet = await queryRunner.manager.findOne(Wallet, {
        where: { user: { id: userId } },
        relations: ['user'],
      });

      if (!senderWallet) {
        throw new NotFoundException('Sender wallet not found');
      }

      if (
        (recipientIdentifier.includes('@') && senderWallet.user.email === recipientIdentifier) ||
        (!recipientIdentifier.includes('@') && senderWallet.user.phoneNumber === recipientIdentifier)
      ) {
        throw new BadRequestException('You cannot send money to yourself');
      }

      const user = await queryRunner.manager.findOne(User, {
        where: { id: userId },
      });

      if (!user) {
        throw new NotFoundException('User not found');
      }

      if (user.isFrozen) {
        throw new ForbiddenException('Your account is frozen and cannot perform transactions');
      }

      let receiverWallet: Wallet;
      const isEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(recipientIdentifier);
      const isPhoneNumber = /^[0-9\+\-\(\)\s]*$/.test(recipientIdentifier);

      if (isEmail) {
        receiverWallet = await queryRunner.manager.findOne(Wallet, {
          where: { user: { email: recipientIdentifier } },
          relations: ['user'],
        });
      } else if (isPhoneNumber) {
        receiverWallet = await queryRunner.manager.findOne(Wallet, {
          where: { user: { phoneNumber: recipientIdentifier } },
          relations: ['user'],
        });
      }

      if (!receiverWallet) {
        throw new NotFoundException('Receiver wallet not found');
      }

      const totalDeduction = amount + transactionFee;

      if (senderWallet.balance < totalDeduction) {
        throw new BadRequestException('Insufficient funds');
      }

      senderWallet.balance -= totalDeduction;
      receiverWallet.balance += amount;

      await queryRunner.manager.save(senderWallet);
      await queryRunner.manager.save(receiverWallet);

      // RISK SCORING ------------------------------------------
      const currentHour = new Date().getHours();
      const weekday = new Date().getDay();

      const previousTransactions = await this.transactionRepository.find({
        where: { owner: senderWallet.user.id },
        order: { date: 'DESC' },
        take: 5,
      });

      const previousAmounts = previousTransactions.map(tx => tx.amount);
      const knownIPs = previousTransactions.map(t => t.ipAddress).filter(ip => ip);
      const knownDevices = previousTransactions.map(t => t.deviceId).filter(dev => dev);

      const recipientCount = await this.transactionRepository.count({
        where: { receiverEmail: receiverWallet.user.email },
      });

      const fraudPayload = {
        amount,
        balance: senderWallet.balance,
        hour: currentHour,
        weekday: weekday,
        category: 'transfer',
        ipAddress: sendMoneyDto.ipAddress,
        deviceId: sendMoneyDto.deviceId,
        recipient_count: recipientCount,
        previous_amounts: previousAmounts.length > 0 ? previousAmounts : [0],
        knownIPs: knownIPs.length > 0 ? knownIPs : ['unknown'],
        knownDevices: knownDevices.length > 0 ? knownDevices : ['unknown'],
      };

      const response = await axios.post('http://localhost:8000/predict', fraudPayload);
      const riskScore = response.data.risk_score;
      const isFlagged = riskScore > 70;

      if (riskScore > 85) {
        const blockedTransaction = this.transactionRepository.create({
          owner: senderWallet.user.id,
          senderWalletId: senderWallet.walletId,
          receiverWalletId: receiverWallet.walletId,
          receiverEmail: receiverWallet.user.email,
          amount,
          category: 'Blocked Transfer',
          date: new Date(),
          ipAddress: sendMoneyDto.ipAddress,
          deviceId: sendMoneyDto.deviceId,
          score: riskScore,
          flagged: isFlagged,
          senderName: senderWallet.user.fullName,
        });

        await queryRunner.manager.save(blockedTransaction);

        const admin = await queryRunner.manager.findOne(User, {
          where: { role: Role.ADMIN },
        });

        if (admin) {


          this.notificationService.createNotification(admin.id, `⚠️ High-risk transaction blocked for user ${senderWallet.user.email} (Risk Score: ${riskScore})`);
          this.notificationService.createNotification(senderWallet.user.id, `⚠️ Your transaction has been blocked due to security issues  (Risk Score: ${riskScore}) please confirm if thats you from e-mail confirmation`);

        }

        await queryRunner.commitTransaction();
        return false;
      }

      const senderTransaction = this.transactionRepository.create({
        owner: senderWallet.user.id,
        senderWalletId: senderWallet.walletId,
        receiverWalletId: receiverWallet.walletId,
        receiverEmail: receiverWallet.user.email,
        amount : amount/1000,
        status: 'SUCCESS',
        category: 'Transfer',
        date: new Date(),
        ipAddress: sendMoneyDto.ipAddress,
        deviceId: sendMoneyDto.deviceId,
        score: riskScore,
        flagged: isFlagged,
        senderName: senderWallet.user.fullName,
      });

      const receiverTransaction = this.transactionRepository.create({
        senderWalletId: senderWallet.walletId,
        receiverWalletId: receiverWallet.walletId,
        receiverEmail: receiverWallet.user.email,
        amount : amount/1000,
        status: 'SUCCESS',
        category: 'Deposit',
        date: new Date(),
        owner: receiverWallet.user.id,
      });

      await queryRunner.manager.save([senderTransaction, receiverTransaction]);

      // Update total fees
      let feeRecord = await queryRunner.manager
        .createQueryBuilder(TransactionFee, 'fee')
        .getOne();

      if (!feeRecord) {
        feeRecord = new TransactionFee();
        feeRecord.totalFeesCollected = 0;
      }

      feeRecord.totalFeesCollected = Number(feeRecord.totalFeesCollected) + Number(transactionFee);
      await queryRunner.manager.save(feeRecord);

      // Update total transaction volume
      let volumeRecord = await queryRunner.manager
        .createQueryBuilder(TransactionVolume, 'volume')
        .getOne();

      if (!volumeRecord) {
        volumeRecord = new TransactionVolume();
        volumeRecord.totalTransactionVolume = 0;
      }

      volumeRecord.totalTransactionVolume = Number(volumeRecord.totalTransactionVolume) + amount;
      await queryRunner.manager.save(volumeRecord);



      this.notificationService.createNotification(
        receiverWallet.user.id,
        `You received TND ${amount} from ${senderWallet.user.email || senderWallet.user.phoneNumber}` +
          (note ? `\n Sender has left a note: ${note}` : "")
      );




      await queryRunner.commitTransaction();
      return true;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }



async getTotalFees(): Promise<number> {
  const feeRecord = await this.transactionFeeRepository.findOne({ where: {} });
  return feeRecord.totalFeesCollected ? feeRecord.totalFeesCollected : 0;
}

async getTransactionVolume(): Promise<number> {
  const volumeRecord = await this.transactionVolumeRepository.findOne({where:{}});
  if (!volumeRecord) {
    return 0; // Return 0 if no record exists
  }
  return volumeRecord.totalTransactionVolume /1000; // Return the totalTransactionVolume value
}

async getTotalBalance(): Promise<number> {
  const totalBalance = await this.totalBalanceRepository.findOne({where:{}});
  if (!totalBalance) {
    return 0; // Return 0 if no record exists
  }
  return totalBalance.totalCharges / 1000;
}


  async getTransactionsByUser(
    userId: number,
    skip: number,
    limit: number,
  ): Promise<TransactionResponseDto> {
    const [transactions, totalTransactions] = await this.transactionRepository.findAndCount({
      where: { owner: userId },
      order: { date: "DESC" },
      skip,
      take: limit,
    });

    const totalPages = Math.ceil(totalTransactions / limit);

    return {
      transactions,
      totalPages,
      currentPage: Math.ceil(skip / limit) + 1,
    };
  }


  async getRecentTransactions(userId: number): Promise<Transaction[]> {
    return this.transactionRepository.find({
      where: { owner: userId },
      order: { date: "DESC" },
      take: 4,
    });
  }




  async getFlaggedTransactions(
    page: number = 1,
    limit: number = 10,
    search?: string,
  ): Promise<{ transactions: Transaction[]; totalCount: number }> {
    const queryBuilder = this.transactionRepository.createQueryBuilder('transaction');

    // Apply the search filter if provided
    if (search) {
      queryBuilder.andWhere(
        '(transaction.senderName LIKE :search )',
        { search: `%${search}%` },
      );
    }

    // Apply the flagged filter
    queryBuilder.andWhere('transaction.flagged = :flagged', { flagged: true });


    // Get the total count of flagged transactions
    const totalCount = await queryBuilder.getCount();

    // Get the transactions for the current page
    const transactions = await queryBuilder.orderBy('transaction.date', 'DESC')

      .skip((page - 1) * limit)
      .take(limit)
      .getMany();


    return {
      transactions,
      totalCount,
    };
  }

  async withdraw(userId: number, amount: number): Promise<boolean> {
    // Start a transaction
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Check if user exists
      const wallet = await queryRunner.manager.findOne(Wallet, { where: { userId }, relations: ["user"] });

      if (!wallet) {
        throw new NotFoundException("Wallet not found for this user");
      }

      // Check if user has enough balance
      if (wallet.balance < amount) {
        throw new Error("Insufficient balance");
      }

      // Deduct the amount from the wallet balance
      wallet.balance -= amount;
      await queryRunner.manager.save(wallet);  // Saving the wallet

      // Create the transaction record
      const transaction = queryRunner.manager.create(Transaction, {
        senderWalletId: wallet.walletId,
        receiverWalletId: wallet.walletId,
        receiverEmail: wallet.user.email,
        amount,
        status: "SUCCESS",
        category: "Withdraw",
        date: new Date(),
        owner: wallet.user.id,
      });

      await queryRunner.manager.save(transaction);

      await queryRunner.commitTransaction();

      return true;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }

  }


  async getTransactionCount(): Promise<number> {
    const count = await this.transactionRepository.count();
    console.log("count transactions : ", count )
    return count;
  }

}
