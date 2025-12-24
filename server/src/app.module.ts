import { Module, OnModuleInit } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WalletModule } from './wallet/wallet.module';
import { PaymentModule } from './konnect/payment/payment.module';
import { WebhookModule } from './konnect/webhook/webhook.module';
import { NotificationModule } from './notification/notification.module';
import { TwilioModule } from './twilio/twilio.module';
import { ChatModule } from './chat/chat.module';
import { FeeStructureModule } from './feeManagement/feeManagement.module';
import { CreateAdminSeed } from './auth/seeds/create-admin.seed';
import { APP_GUARD } from '@nestjs/core';
// import { RolesGuard } from './auth/guard/roles.guard';


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),


    TypeOrmModule.forRoot({
        type:'postgres',
        port: +process.env.DB_PORT ,
        username: process.env.DB_USERNAME,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        autoLoadEntities: true,
        synchronize: true,
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        logging: true,
    }),
    AuthModule,
    UserModule,
    PaymentModule,
    WebhookModule,
    WalletModule,
    NotificationModule,
    TwilioModule,
    ChatModule,
    FeeStructureModule,

  ],
  providers: [CreateAdminSeed ],

})
export class AppModule implements OnModuleInit {
  constructor(private readonly createAdminSeed: CreateAdminSeed) {}

  // Implement the OnModuleInit lifecycle hook
  async onModuleInit() {
    await this.createAdminSeed.run();  // Run the seed when the module initializes
  }
}


