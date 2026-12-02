import { EmailNotificationService, PushNotificationService, SmsNotificationService } from './notification-service.js';

export function main() {
  const services = [new EmailNotificationService(), new SmsNotificationService(), new PushNotificationService()];
  for (const service of services) {
    service.notify('priya', 'Your order has shipped');
  }
}

if (import.meta.main) main();
