import { CompanyWebsite, WebsiteStatus } from './company-website.ts';
import { DevTeam, QaTeam } from './teams.ts';

export function main(): void {
  const website = new CompanyWebsite();
  website.subscribe(new DevTeam());
  website.subscribe(new QaTeam());

  console.log('WEBSITE STATE: Created the company website and deploying the changes');
  website.status = WebsiteStatus.DEPLOYMENT_IN_PROGRESS;
  console.log('\nWEBSITE STATE: The website is now live');
  website.status = WebsiteStatus.UP;
  console.log('\nWEBSITE STATE: Huge surge in user requests, unable to cope. Server going down');
  website.status = WebsiteStatus.DOWN;
  console.log('\nWEBSITE STATE: Fixing the issue and re-deploying changes');
  website.status = WebsiteStatus.DEPLOYMENT_IN_PROGRESS;
  console.log('\nWEBSITE STATE: The build was successful');
  website.status = WebsiteStatus.UP;
}

if (import.meta.main) main();
