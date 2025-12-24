import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../user/entities/user.entities'; // Import User entity
import { WalletModule } from 'src/wallet/wallet.module';
import { TwilioModule } from 'src/twilio/twilio.module';
import { JwtStrategy } from './strategy';
import { PassportModule } from '@nestjs/passport';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    JwtModule.register({
      secret: process.env.JWT_SECRET, // Secret should be loaded from config/environment
      signOptions: { expiresIn: '1h' },
    }),
    ConfigModule,
    WalletModule,
    TwilioModule,
    PassportModule.register({ defaultStrategy: 'jwt' }), // Registering Passport Module with JWT strategy
  ],
  providers: [AuthService, JwtStrategy],
  controllers: [AuthController],
  exports: [AuthService],
})
export class AuthModule {}
