import { EmailNotifier, PushNotifier, SmsNotifier } from './notifiers.js';

export class NotificationService {
  constructor() {
    if (new.target === NotificationService) throw new TypeError('NotificationService is abstract');
  }

  /** The factory method: subclasses decide which notifier to create. */
  createNotifier() {
    throw new Error(`${this.constructor.name} must implement createNotifier()`);
  }

  notify(recipient, message) {
    if (!recipient?.trim()) throw new Error('A recipient is required');
    const receipt = this.createNotifier().deliver(recipient, message);
    console.log(receipt);
    return receipt;
  }
}

export class EmailNotificationService extends NotificationService {
  createNotifier() {
    return new EmailNotifier();
  }
}

export class SmsNotificationService extends NotificationService {
  createNotifier() {
    return new SmsNotifier();
  }
}

export class PushNotificationService extends NotificationService {
  createNotifier() {
    return new PushNotifier();
  }
}
