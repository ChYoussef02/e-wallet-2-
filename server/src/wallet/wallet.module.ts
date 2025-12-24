import { Module } from '@nestjs/common';
import { WalletService } from './wallet.service';
import { WalletController } from './wallet.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Wallet } from './entity/wallet.entity';
import { UserModule } from '../user/user.module';
import { Transaction } from 'src/wallet/dto/transaction.entities';
import { Notification } from 'src/notification/entity/notification.entity';
import { TransactionFee } from './entity/transaction-fee.entity';
import { TransactionVolume } from './entity/transaction-volume.entity';
import { TotalBalance } from './entity/total-balance.entity';
import { FeeStructure } from '../feeManagement/entity/feeStructure.entity';
import { NotificationModule } from 'src/notification/notification.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Wallet,
      Transaction,
      Notification,
      TransactionFee,
      TransactionVolume,
      TotalBalance,
      FeeStructure
    ]),
    UserModule,
    NotificationModule,
  ],
  controllers: [WalletController],
  providers: [WalletService],
  exports: [WalletService],
})
export class WalletModule {}
