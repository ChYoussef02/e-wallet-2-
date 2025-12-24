import { Body, Controller, Delete, Get, HttpCode, HttpStatus, NotFoundException, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthDto } from './dto';
import { User } from 'src/user/entities/user.entities';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Role } from './enums/roles.enum';
import { JwtGuard } from './guard/jwt.guard';
import { Throttle } from '@nestjs/throttler';
import { Roles } from './decorator/roles.decorator';
import { Public } from './decorator/public.decorator';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService ,
    @InjectRepository(User) private userRepository: Repository<User>,

  ) {}

  @Public()
  @Post('signup')
  signup(@Body() dto: AuthDto) {
    console.log(dto)
    return this.authService.signup(dto);
  }
  @Public()
  @HttpCode(HttpStatus.OK)
  @Throttle(5, 60)
  @Post('signin')
  signin(@Body() dto: AuthDto) {
    return this.authService.signin(dto);
  }
  @Public()
  @HttpCode(HttpStatus.OK)
  @Post('verify-sms')
  verifySms(@Body() body: { phoneNumber: string; code: string }) {
    return this.authService.verifySms(body.phoneNumber, body.code);
  }



  // these are ADMIN  endpoint we have to use guard role so the user cant access


  /*@UseGuards(JwtGuard)
  @Roles(Role.ADMIN) */
  @Public()
  @Get('user-count')
  async getUserCount(): Promise<number> {
    const userCount = await this.authService.getTotalUserCount();
    return userCount;
  }

 @Public()
 @Get('users')
async getUsers(
  @Query('page') page: number = 1,
  @Query('limit') limit: number = 10,
  @Query('search') search?: string
): Promise<{ users: User[]; totalCount: number }> {
  return this.authService.getUsersWithPagination(page, limit, search);
}

@Public()

  @Patch('freeze/:id')
  async freezeUser(@Param('id') id: number) {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) return { error: 'User not found' };

    user.isFrozen = true;
    await this.userRepository.save(user);
    return { message: `User with ID ${id} has been frozen.` };
  }
  @Public()

  @Patch('unfreeze/:id')

  async unfreezeUser(@Param('id') id: number) {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) return { error: 'User not found' };

    user.isFrozen = false;
    await this.userRepository.save(user);
    return { message: `User with ID ${id} has been unfrozen.` };
  }
  @Public()

  @Delete('users/:id')
async deleteUser(@Param('id') id: number) {
  const user = await this.userRepository.findOneBy({ id });
  if (!user) throw new NotFoundException('User not found');

  await this.userRepository.delete(id);
  return { message: 'User deleted successfully' };
}





}
