import { Body, Controller, Delete, Get, HttpCode, HttpStatus, NotFoundException, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthDto } from './dto';
 // import { Roles } from './decorator/roles.decorator';
import { User } from 'src/user/entities/user.entities';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Role } from './enums/roles.enum';
// import { RolesGuard } from './guard/roles.guard';
import { JwtGuard } from './guard/jwt.guard';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService ,
    @InjectRepository(User) private userRepository: Repository<User>,

  ) {}

  @Post('signup')
  signup(@Body() dto: AuthDto) {
    console.log(dto)
    return this.authService.signup(dto);
  }

  @HttpCode(HttpStatus.OK)
  @Post('signin')
  signin(@Body() dto: AuthDto) {
    return this.authService.signin(dto);
  }

  @HttpCode(HttpStatus.OK)
  @Post('verify-sms')
  verifySms(@Body() body: { phoneNumber: string; code: string }) {
    return this.authService.verifySms(body.phoneNumber, body.code);
  }

  @Get('user-count')
  async getUserCount(): Promise<number> {
    const userCount = await this.authService.getTotalUserCount();
    return userCount;
  }
  @Get('users')
  async getUsers(
    @Query('page') page: number = 1, // Default to page 1
    @Query('limit') limit: number = 10, // Default to limit of 10 users per page
  ): Promise<{ users: User[], totalCount: number }> {
    return this.authService.getUsersWithPagination(page, limit);
  }

  @Patch('freeze/:id')
  async freezeUser(@Param('id') id: number) {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) return { error: 'User not found' };

    user.isFrozen = true;
    await this.userRepository.save(user);
    return { message: `User with ID ${id} has been frozen.` };
  }

  @Patch('unfreeze/:id')
  async unfreezeUser(@Param('id') id: number) {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) return { error: 'User not found' };

    user.isFrozen = false;
    await this.userRepository.save(user);
    return { message: `User with ID ${id} has been unfrozen.` };
  }

  @Delete('users/:id')
async deleteUser(@Param('id') id: number) {
  const user = await this.userRepository.findOneBy({ id });
  if (!user) throw new NotFoundException('User not found');

  await this.userRepository.delete(id);
  return { message: 'User deleted successfully' };
}





/*
   @Get('admin-data')
   @UseGuards(JwtGuard, RolesGuard)
   @Roles(Role.ADMIN)
   getAdminData() {
     return { message: 'This is admin-only data' };
   }

   @Patch('make-admin/:id')
   @UseGuards(JwtGuard, RolesGuard)
   @Roles(Role.ADMIN)
   async makeAdmin(@Param('id') id: number) {
     const user = await this.userRepository.findOne({ where: { id } });
     if (!user) return { error: 'User not found' };

     user.role = Role.ADMIN;
     await this.userRepository.save(user);
     return { message: `User with ID ${id} is now an admin` };
   }*/
}