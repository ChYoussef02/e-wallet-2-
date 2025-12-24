import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Notification } from './entity/notification.entity';
import { User } from 'src/user/entities/user.entities';
import { Observable, Subject } from 'rxjs';
import { Role } from 'src/auth/enums/roles.enum';

@Injectable()
export class NotificationService {
  private subjects: Map<number, Subject<Notification>> = new Map();

  constructor(
    @InjectRepository(Notification)
    private readonly notificationRepository: Repository<Notification>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async getNotifications(userId: number): Promise<Notification[]> {
    const numericUserId = Number(userId);
    return this.notificationRepository.find({
      where: { receiver: { id: numericUserId } },
      order: { createdAt: 'DESC' },
    });
  }

  async markAllAsRead(userId: number): Promise<void> {
    const numericUserId = Number(userId);
    await this.notificationRepository.update({ receiver: { id: numericUserId } }, { isRead: true });
  }

  async createNotification(userId: number, message: string): Promise<Notification> {
    const numericUserId = Number(userId);

    const notification = this.notificationRepository.create({
      message,
      isRead: false,
      createdAt: new Date(),
      receiver: { id: numericUserId },
    });

    const saved = await this.notificationRepository.save(notification);
    console.log('[Notification Created]', saved);

    this.sendNotification(numericUserId, saved);
    return saved;
  }

  subscribe(userId: number): Observable<{ data: Notification }> {
    const numericUserId = Number(userId);

    if (!this.subjects.has(numericUserId)) {
      this.subjects.set(numericUserId, new Subject<Notification>());
    }

    const subject = this.subjects.get(numericUserId);

    return new Observable((subscriber) => {
      console.log('[Subscribed]', numericUserId);

      const subscription = subject.subscribe((notification) => {
        subscriber.next({ data: notification });
      });



      return () => {
        subscription.unsubscribe();
        console.log('[Unsubscribed]', numericUserId);
      };
    });
  }

  sendNotification(userId: number, notification: Notification) {
    const numericUserId = Number(userId);

    if (!this.subjects.has(numericUserId)) {
      this.subjects.set(numericUserId, new Subject<Notification>());
    }

    const subject = this.subjects.get(numericUserId);
    console.log('[Sending Notification To]', numericUserId, notification);

    subject?.next(notification);
  }

  async sendNotificationToUserByEmail(email: string, message: string): Promise<Notification> {
    const user = await this.userRepository.findOne({ where: { email } });
    if (!user) throw new NotFoundException(`User with email ${email} not found`);

    return this.createNotification(user.id, message);
  }

  async sendNotificationToAllUsers(message: string): Promise<void> {
    const users = await this.userRepository.find({
      where: { role: Role.USER }, // Only fetch users with role 'user'
    });
    await Promise.all(
      users.map(user => this.createNotification(user.id, message)) // sendNotification is reused inside
    );
  }
}
