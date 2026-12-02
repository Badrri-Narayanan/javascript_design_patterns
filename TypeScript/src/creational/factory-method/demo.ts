import {
  EmailNotificationService,
  PushNotificationService,
  SmsNotificationService,
  type NotificationService,
} from './notification-service.ts';

export function main(): void {
  const services: NotificationService[] = [
    new EmailNotificationService(),
    new SmsNotificationService(),
    new PushNotificationService(),
  ];
  for (const service of services) {
    service.notify('priya', 'Your order has shipped');
  }
}

if (import.meta.main) main();
