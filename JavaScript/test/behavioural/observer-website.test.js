import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capture } from '../capture.js';
import { CompanyWebsite, WebsiteStatus } from '../../src/behavioural/observer/website/company-website.js';
import { DevTeam, QaTeam } from '../../src/behavioural/observer/website/teams.js';

test('notifies subscribers until they unsubscribe', () => {
  const website = new CompanyWebsite();
  const received = [];
  const observer = { notifyChange: (status) => received.push(status) };
  website.subscribe(observer);
  website.status = WebsiteStatus.UP;
  website.status = WebsiteStatus.DOWN;
  website.unsubscribe(observer);
  website.status = WebsiteStatus.UP;
  assert.deepEqual(received, [WebsiteStatus.UP, WebsiteStatus.DOWN]);
});

test('each team reacts in its own way', () => {
  const website = new CompanyWebsite();
  website.subscribe(new DevTeam());
  website.subscribe(new QaTeam());
  const output = capture(() => (website.status = WebsiteStatus.DOWN));
  assert.equal(
    output,
    '\nDEV Team:\nWe are investigating the root cause\n\nQA Team:\nWe noticed something strange, we will report the issue to dev team',
  );
});
