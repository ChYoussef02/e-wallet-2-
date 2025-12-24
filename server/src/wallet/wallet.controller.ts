import { Controller, Post, Get, Body, Param, ParseIntPipe, UseGuards, Req, Query, ValidationPipe, UsePipes } from '@nestjs/common';
import { WalletService } from './wallet.service';
import { AuthGuard } from '@nestjs/passport';
import { InjectRepository } from '@nestjs/typeorm';
import { Transaction } from './dto/transaction.entities';
import { Repository } from 'typeorm';
import { SendMoneyDto } from './dto/send-money.dto';
import { Throttle } from '@nestjs/throttler';
import { Roles } from 'src/auth/decorator/roles.decorator';
import { Role } from 'src/auth/enums/roles.enum';
//import { RolesGuard } from 'src/auth/guard/roles.guard';
import { Request } from 'express';
import { JwtGuard } from 'src/auth/guard';
import { Public } from 'src/auth/decorator/public.decorator';
import { InjectEntityManager } from '@nestjs/typeorm';


@Controller('wallet')
export class WalletController {
  constructor(private readonly walletService: WalletService ,
      @InjectRepository(Transaction)
        private readonly transactionRepository: Repository<Transaction>,


  ) {}


  @Public()
  @Get('balance/:userId')
  async getBalance(@Param('userId', ParseIntPipe) userId: number) {
    return this.walletService.getBalance(userId);
  }
  @Public()
  @Post('send')
  @Throttle(3, 60)
  @UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
  async sendMoney(@Body() sendMoneyDto: SendMoneyDto) {



    return this.walletService.sendMoney(sendMoneyDto);
  }


  @Public()
  @Get('transactions')
  async getTransactions(
    @Query('userId') userId: number,
    @Query('page') page: number = 1,
    @Query('pageSize') pageSize: number = 5,

  ) {
    const skip = (page - 1) * pageSize;
    const limit = pageSize;
    return this.walletService.getTransactionsByUser(userId, skip, limit);
  }

  @Public()
  @Get('transactions/home')
async getRecentTransactions(@Query('userId') userId: number) {
  return this.walletService.getRecentTransactions(userId);
}


  @Public()
  @Get('total-fees')
  async getTotalFees(): Promise<number> {
    return await this.walletService.getTotalFees();
  }



     @Public()
    @Get('transaction-volume')
  async getTransactionVolume(): Promise<number> {
    return await this.walletService.getTransactionVolume();
  }


  @Public()
    @Get('total-balance')
  async getTotalBalance(): Promise<number> {
    return await this.walletService.getTotalBalance();
  }
  @Public()
  @Get('admin/flagged-transactions')
  async getFlaggedTransactions(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
    @Query('search') search?: string

  ): Promise<{ transactions: Transaction[]; totalCount: number }> {
    return this.walletService.getFlaggedTransactions(page, limit, search);
  }

  @Public()
  @Post('withdraw')
  async withdraw(@Body() body: { userId: number, amount: number }) {
    const { userId, amount } = body;
    try {
      const message = await this.walletService.withdraw(userId, amount);
      return { message };
    } catch (error) {
      return { error: error.message };
    }
  }

  @Public()
  @Get('/transaction-count')
    async getTransactionCount(): Promise<number> {
      const totalTransactions = await this.walletService.getTransactionCount();
      return totalTransactions;

    }

}
