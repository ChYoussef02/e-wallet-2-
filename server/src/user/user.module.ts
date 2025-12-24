// user.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entities'; // make sure path is correct
import { UserService } from './user.service';

@Module({
  imports: [TypeOrmModule.forFeature([User])], // 👈 this makes UserRepository available
  providers: [UserService],
  exports: [TypeOrmModule], // 👈 export it so others (like NotificationModule) can use it
})
export class UserModule {}
