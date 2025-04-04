import { Controller, Get, Post, Param, Body, Res, Req } from '@nestjs/common';
import { Response } from 'express';
import { NotificationService } from './notification.service';

@Controller('notifications')
export class NotificationController {
  constructor(private readonly notificationsService: NotificationService) {}

  @Get(':userId')
  async getNotifications(@Param('userId') userId: number) {
    return this.notificationsService.getNotifications(userId);
  }

  @Post('mark-as-read')
  async markAllAsRead(@Body('userId') userId: number) {
    return this.notificationsService.markAllAsRead(userId);
  }

  @Get('stream/:userId')
  async subscribeToNotifications(
    @Param('userId') userId: number,
    @Res() res: Response,
    @Req() req: Request,  // Inject req
  ) {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders();

    this.notificationsService.subscribe(userId, res);

    res.on('close', () => {
      this.notificationsService.unsubscribe(userId, res);
    });
  }
}

