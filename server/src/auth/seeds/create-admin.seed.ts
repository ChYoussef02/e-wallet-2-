 import { Injectable } from '@nestjs/common';
import { AuthService } from '../auth.service';
import { Role } from '../enums/roles.enum';
import { AuthDto } from '../dto';

@Injectable()
export class CreateAdminSeed {
  constructor(private readonly authService: AuthService) {}

  async run() {
    const adminEmail = 'admin@example.com';
    const existingAdmin = await this.authService.findByEmail(adminEmail);


    if (!existingAdmin) {
      // Create a new admin user
      const adminDto: AuthDto = {
        fullName: 'Admin User',
        email: adminEmail,
        password: 'admin123',
        phoneNumber: '1234567890',
        role: Role.ADMIN,
      };

      try {
        await this.authService.signup(adminDto);
        console.log('Admin user created!');
      } catch (error) {
        console.error('Error creating admin user:', error);
      }
    } else {
      console.log('Admin already exists.');
    }
  }
}
