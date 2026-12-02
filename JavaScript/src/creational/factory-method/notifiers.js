// A Notifier is any object with deliver(recipient, message) returning a receipt string.

export class EmailNotifier {
  deliver(recipient, message) {
    return `Sent email to ${recipient}: ${message}`;
  }
}

export class SmsNotifier {
  deliver(recipient, message) {
    return `Sent SMS to ${recipient}: ${message}`;
  }
}

export class PushNotifier {
  deliver(recipient, message) {
    return `Sent push notification to ${recipient}: ${message}`;
  }
}
