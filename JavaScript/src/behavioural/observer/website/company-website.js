export const WebsiteStatus = Object.freeze({
  UP: 'UP',
  DOWN: 'DOWN',
  DEPLOYMENT_IN_PROGRESS: 'DEPLOYMENT_IN_PROGRESS',
});

// A WebsiteObserver is any object with notifyChange(status).

export class CompanyWebsite {
  #observers = [];
  #status = WebsiteStatus.DOWN;

  subscribe(observer) {
    this.#observers.push(observer);
  }

  unsubscribe(observer) {
    const index = this.#observers.indexOf(observer);
    if (index !== -1) this.#observers.splice(index, 1);
  }

  set status(status) {
    this.#status = status;
    this.#notifyChangeToAll();
  }

  get status() {
    return this.#status;
  }

  #notifyChangeToAll() {
    for (const observer of [...this.#observers]) observer.notifyChange(this.#status);
  }
}
