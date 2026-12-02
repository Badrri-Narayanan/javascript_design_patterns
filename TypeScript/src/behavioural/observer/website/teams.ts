import { WebsiteStatus, type WebsiteObserver } from './company-website.ts';

export class DevTeam implements WebsiteObserver {
  static readonly TEAM_NAME = 'DEV Team';

  notifyChange(status: WebsiteStatus): void {
    console.log(`\n${DevTeam.TEAM_NAME}:`);
    switch (status) {
      case WebsiteStatus.DOWN:
        console.log('We are investigating the root cause');
        break;
      case WebsiteStatus.UP:
        console.log('Everything is normal');
        break;
      case WebsiteStatus.DEPLOYMENT_IN_PROGRESS:
        console.log('We have deployed a new build and we need to verify all the changes look good');
        break;
      default:
        console.error('Unknown application state');
    }
  }
}

export class QaTeam implements WebsiteObserver {
  static readonly TEAM_NAME = 'QA Team';

  notifyChange(status: WebsiteStatus): void {
    console.log(`\n${QaTeam.TEAM_NAME}:`);
    switch (status) {
      case WebsiteStatus.DOWN:
        console.log('We noticed something strange, we will report the issue to dev team');
        break;
      case WebsiteStatus.UP:
        console.log('Everything is normal');
        break;
      case WebsiteStatus.DEPLOYMENT_IN_PROGRESS:
        console.log('We need to run a sanity test to make sure all the features are working fine');
        break;
      default:
        console.error('Unknown application state');
    }
  }
}
