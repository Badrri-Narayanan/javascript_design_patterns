export interface Notifier {
  deliver(recipient: string, message: string): string;
}

export class EmailNotifier implements Notifier {
  deliver(recipient: string, message: string): string {
    return `Sent email to ${recipient}: ${message}`;
  }
}

export class SmsNotifier implements Notifier {
  deliver(recipient: string, message: string): string {
    return `Sent SMS to ${recipient}: ${message}`;
  }
}

export class PushNotifier implements Notifier {
  deliver(recipient: string, message: string): string {
    return `Sent push notification to ${recipient}: ${message}`;
  }
}
