import { Module } from '@nestjs/common';
import { WalletService } from './wallet.service';
import { WalletController } from './wallet.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Wallet } from './entity/wallet.entity';
import { UserModule } from '../user/user.module';
import { Transaction } from 'src/wallet/dto/transaction.entities';
import { Notification } from 'src/notification/entity/notification.entity';
import { NotificationService } from 'src/notification/notification.service';
import { TransactionFee } from './entity/transaction-fee.entity';
import { TransactionVolume } from './entity/transaction-volume.entity';
import { TotalBalance } from './entity/total-balance.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Wallet, Transaction,Notification,TransactionFee,TransactionVolume,TotalBalance]), UserModule],
  controllers: [WalletController],
  providers: [WalletService ,NotificationService],
  exports: [WalletService],
})
export class WalletModule {}
