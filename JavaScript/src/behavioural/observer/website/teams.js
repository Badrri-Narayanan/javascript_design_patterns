import { WebsiteStatus } from './company-website.js';

class Team {
  #reactions;

  constructor(reactions) {
    this.#reactions = reactions;
  }

  notifyChange(status) {
    console.log(`\n${this.constructor.TEAM_NAME}:`);
    const reaction = this.#reactions[status];
    if (reaction) console.log(reaction);
    else console.error('Unknown application state');
  }
}

export class DevTeam extends Team {
  static TEAM_NAME = 'DEV Team';

  constructor() {
    super({
      [WebsiteStatus.DOWN]: 'We are investigating the root cause',
      [WebsiteStatus.UP]: 'Everything is normal',
      [WebsiteStatus.DEPLOYMENT_IN_PROGRESS]: 'We have deployed a new build and we need to verify all the changes look good',
    });
  }
}

export class QaTeam extends Team {
  static TEAM_NAME = 'QA Team';

  constructor() {
    super({
      [WebsiteStatus.DOWN]: 'We noticed something strange, we will report the issue to dev team',
      [WebsiteStatus.UP]: 'Everything is normal',
      [WebsiteStatus.DEPLOYMENT_IN_PROGRESS]: 'We need to run a sanity test to make sure all the features are working fine',
    });
  }
}
