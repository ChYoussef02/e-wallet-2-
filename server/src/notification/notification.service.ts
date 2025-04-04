import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Notification } from './entity/notification.entity';
import { Response } from 'express';

@Injectable()
export class NotificationService {
  private clients: Map<number, Response[]> = new Map();

  constructor(
    @InjectRepository(Notification)
    private readonly notificationRepository: Repository<Notification>,
  ) {}

  async getNotifications(userId: number): Promise<Notification[]> {
    return this.notificationRepository.find({
      where: { receiver: { id: userId } },
      order: { createdAt: 'DESC' },
    });
  }

  async markAllAsRead(userId: number): Promise<void> {
    await this.notificationRepository.update({ receiver: { id: userId } }, { isRead: true });
  }

  async createNotification(userId: number, message: string): Promise<Notification> {
    const notification = this.notificationRepository.create({
      message,
      isRead: false,
      createdAt: new Date(),
      receiver: { id: userId },
    });

    const savedNotification = await this.notificationRepository.save(notification);

    this.sendNotification(userId, savedNotification);

    return savedNotification;
  }

  subscribe(userId: number, res: Response) {
    if (!this.clients.has(userId)) {
      this.clients.set(userId, []);
    }
    this.clients.get(userId).push(res);
  }

  unsubscribe(userId: number, res: Response) {
    const userClients = this.clients.get(userId) || [];
    this.clients.set(
      userId,
      userClients.filter((client) => client !== res),
    );
  }

  sendNotification(userId: number, notification: Notification) {
    const userClients = this.clients.get(userId);
    if (!userClients) return;

    const eventData = `data: ${JSON.stringify(notification)}\n\n`;
    userClients.forEach((res) => res.write(eventData));
  }
}
