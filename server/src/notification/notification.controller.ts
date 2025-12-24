import { Controller, Get, Post, Param, Body, Sse, MessageEvent } from '@nestjs/common';
import {  Observable } from 'rxjs';
import { NotificationService } from './notification.service';
import { Public } from 'src/auth/decorator/public.decorator';
import { Notification } from './entity/notification.entity';
import { User } from 'src/user/entities/user.entities';

@Controller('notifications')
export class NotificationController {
  constructor(private readonly notificationsService: NotificationService) {}

  @Public()
  @Get(':userId')
  async getNotifications(@Param('userId') userId: number) {
    return this.notificationsService.getNotifications(userId);
  }

  @Public()
  @Post('mark-as-read')
  async markAllAsRead(@Body('userId') userId: number) {
    return this.notificationsService.markAllAsRead(userId);
  }

  @Public()

  @Get('stream/:userId')
  @Sse()
  subscribeToNotifications(@Param('userId') userId: number): Observable<MessageEvent> {
    return this.notificationsService.subscribe(userId);
  }



  @Public()
  @Post('send-to-user')
  async sendToUser(@Body('email') email: string, @Body('message') message: string) {
    return this.notificationsService.sendNotificationToUserByEmail(email, message);
  }

  @Public()
  @Post('send-to-all')
  async sendToAll(@Body('message') message: string) {
    await this.notificationsService.sendNotificationToAllUsers(message);
    return { success: true, message: 'Notifications sent to all users' };
  }
}
