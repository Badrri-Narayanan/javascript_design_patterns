import { EmailNotifier, PushNotifier, SmsNotifier, type Notifier } from './notifiers.ts';

export abstract class NotificationService {
  /** The factory method: each subclass decides which Notifier to create. */
  abstract createNotifier(): Notifier;

  /** Shared workflow; subclasses are expected not to override it (Java marks it final). */
  notify(recipient: string, message: string): string {
    if (!recipient?.trim()) throw new Error('A recipient is required');
    const receipt = this.createNotifier().deliver(recipient, message);
    console.log(receipt);
    return receipt;
  }
}

export class EmailNotificationService extends NotificationService {
  override createNotifier(): Notifier {
    return new EmailNotifier();
  }
}

export class SmsNotificationService extends NotificationService {
  override createNotifier(): Notifier {
    return new SmsNotifier();
  }
}

export class PushNotificationService extends NotificationService {
  override createNotifier(): Notifier {
    return new PushNotifier();
  }
}
