import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Wallet } from './entity/wallet.entity';
import { User } from 'src/user/entities/user.entities';
import { Transaction } from './dto/transaction.entities';
import { Notification } from '../notification/entity/notification.entity';
import { CreateWalletDto } from './dto/create-wallet.dto';
import { UpdateBalanceDto } from './dto/update-balance.dto';
import { SendMoneyDto } from './dto/send-money.dto';
import { TransactionResponseDto } from './dto/transaction-response.dto';
import { NotificationService } from 'src/notification/notification.service';
import { TransactionFee } from './entity/transaction-fee.entity';
import { TransactionVolume } from './entity/transaction-volume.entity';
import { TotalBalance } from './entity/total-balance.entity';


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
    return wallet.balance;
  }

  async updateBalance(userId: number, amount: number): Promise<Wallet> {
    const wallet = await this.walletRepository.findOne({
      where: { user: { id: userId } },
      relations: ['user'],
    });

    if (!wallet) {
      throw new NotFoundException('Wallet not found');
    }

    // Update the wallet balance
    wallet.balance += amount;
    await this.walletRepository.save(wallet);

    // Now update the ChargeVolume entity to accumulate the total charges
    let chargeVolumeRecord = await this.dataSource.getRepository(TotalBalance).findOne({});

    // If no charge volume record exists, create a new one
    if (!chargeVolumeRecord) {
      chargeVolumeRecord = new TotalBalance();
      chargeVolumeRecord.totalCharges = 0; // Initialize with 0
    }

    // Add the current amount to the total charges
    chargeVolumeRecord.totalCharges += amount;

    // Save the updated charge volume record
    await this.dataSource.getRepository(TotalBalance).save(chargeVolumeRecord);

    return wallet;
  }


  async sendMoney(sendMoneyDto: SendMoneyDto): Promise<boolean> {
    const { userId, amount, recipientIdentifier } = sendMoneyDto;
    const transactionFee = 1; // $1 fee

    if (!recipientIdentifier || !amount) {
      throw new BadRequestException('Recipient identifier and amount are required');
    }



    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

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

      senderWallet.balance -= totalDeduction; // Deduct amount + fee
      receiverWallet.balance += amount; // Only transfer the intended amount

      await queryRunner.manager.save(senderWallet);
      await queryRunner.manager.save(receiverWallet);

      // Create transaction records
      const senderTransaction = this.transactionRepository.create({
        owner: senderWallet.user.id,
        senderWalletId: senderWallet.walletId,
        receiverWalletId: receiverWallet.walletId,
        receiverEmail: receiverWallet.user.email,
        amount,
        status: 'SUCCESS',
        category: 'Transfer',
        date: new Date(),
      });

      const receiverTransaction = this.transactionRepository.create({
        senderWalletId: senderWallet.walletId,
        receiverWalletId: receiverWallet.walletId,
        receiverEmail: receiverWallet.user.email,
        amount,
        status: 'SUCCESS',
        category: 'Deposit',
        date: new Date(),
        owner: receiverWallet.user.id,
      });

      await queryRunner.manager.save([senderTransaction, receiverTransaction]);

       // working on the total fees for the Admin dashboard
      let feeRecord = await queryRunner.manager
      .createQueryBuilder(TransactionFee, 'fee')
      .getOne();
    console.log(feeRecord, typeof(feeRecord))
    // If no record exists, create a new one
    if (!feeRecord) {
      feeRecord = new TransactionFee();
      feeRecord.totalFeesCollected = 0;  // Initialize with 0 if no record is found
    }
     console.log("transaction Fee and the type",transactionFee , typeof(transactionFee))

     console.log("feerecord.totalfees and his type ",feeRecord.totalFeesCollected,typeof(feeRecord.totalFeesCollected))

     feeRecord.totalFeesCollected = Number(feeRecord.totalFeesCollected);

     // Add the transaction fee to the existing total
    feeRecord.totalFeesCollected += transactionFee;  // Add the current transaction fee

    // Save the updated record
    await queryRunner.manager.save(feeRecord);


    //transaction volume for the admin dashboard

    let volumeRecord = await queryRunner.manager
    .createQueryBuilder(TransactionVolume, 'volume')
    .getOne();
  if (!volumeRecord) {
    volumeRecord = new TransactionVolume();
    volumeRecord.totalTransactionVolume = 0;
  }
  volumeRecord.totalTransactionVolume = Number(volumeRecord.totalTransactionVolume);
  volumeRecord.totalTransactionVolume += amount; // Add the transaction amount
  await queryRunner.manager.save(volumeRecord);







    // Create and store notification in DB
      const notification = this.notificationRepository.create({
        receiver: receiverWallet.user,
        message: `You received $${amount} from ${senderWallet.user.email || senderWallet.user.phoneNumber}`,
        isRead: false,
        createdAt: new Date(),
      });

      await queryRunner.manager.save(notification);

      // Send SSE notification to recipient
      this.notificationService.sendNotification(
        receiverWallet.user.id,
        notification
      );

      // Commit transaction if everything is successful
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
  return volumeRecord.totalTransactionVolume; // Return the totalTransactionVolume value
}

async getTotalBalance(): Promise<number> {
  const totalBalance = await this.totalBalanceRepository.findOne({where:{}});
  if (!totalBalance) {
    return 0; // Return 0 if no record exists
  }
  return totalBalance.totalCharges; // Return the totalTransactionVolume value
}


  async getTransactionsByUser(
    userId: number,
    skip: number,
    limit: number,
  ): Promise<TransactionResponseDto> {
    const [transactions, totalTransactions] = await this.transactionRepository.findAndCount({
      where: { owner: userId },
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
      order: { date: "DESC" }, // Sort by newest first
      take: 4, // Limit to 3 transactions
    });
  }

}
