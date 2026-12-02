export const WebsiteStatus = { UP: 'UP', DOWN: 'DOWN', DEPLOYMENT_IN_PROGRESS: 'DEPLOYMENT_IN_PROGRESS' } as const;
export type WebsiteStatus = (typeof WebsiteStatus)[keyof typeof WebsiteStatus];

export interface WebsiteObserver {
  notifyChange(status: WebsiteStatus): void;
}

export class CompanyWebsite {
  readonly #observers: WebsiteObserver[] = [];
  #status: WebsiteStatus = WebsiteStatus.DOWN;

  subscribe(observer: WebsiteObserver): void {
    this.#observers.push(observer);
  }

  unsubscribe(observer: WebsiteObserver): void {
    const index = this.#observers.indexOf(observer);
    if (index !== -1) this.#observers.splice(index, 1);
  }

  set status(status: WebsiteStatus) {
    this.#status = status;
    this.#notifyChangeToAll();
  }

  get status(): WebsiteStatus {
    return this.#status;
  }

  #notifyChangeToAll(): void {
    for (const observer of [...this.#observers]) observer.notifyChange(this.#status);
  }
}
