import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capture } from '../capture.ts';
import {
  EmailNotificationService,
  NotificationService,
  PushNotificationService,
  SmsNotificationService,
} from '../../src/creational/factory-method/notification-service.ts';
import { EmailNotifier, PushNotifier, SmsNotifier, type Notifier } from '../../src/creational/factory-method/notifiers.ts';

test('each service creates its own notifier', () => {
  assert.ok(new EmailNotificationService().createNotifier() instanceof EmailNotifier);
  assert.ok(new SmsNotificationService().createNotifier() instanceof SmsNotifier);
  assert.ok(new PushNotificationService().createNotifier() instanceof PushNotifier);
});

test('shared workflow uses the subclass product', () => {
  let receipt = '';
  capture(() => {
    receipt = new SmsNotificationService().notify('arjun', 'OTP 1234');
  });
  assert.equal(receipt, 'Sent SMS to arjun: OTP 1234');
});

test('subclasses can supply any notifier', () => {
  const custom = new (class extends NotificationService {
    override createNotifier(): Notifier {
      return { deliver: (recipient) => `Logged for ${recipient}` };
    }
  })();
  assert.equal(capture(() => custom.notify('ops', 'disk full')), 'Logged for ops');
});

test('rejects a missing recipient', () => {
  assert.throws(() => new EmailNotificationService().notify(' ', 'hi'), /A recipient is required/);
});
