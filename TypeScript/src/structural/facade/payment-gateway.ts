const lastFour = (cardNumber: string) => cardNumber.slice(-4);

export class PaymentGateway {
  #nextTransactionId = 1;

  charge(cardNumber: string, amountInRupees: number): boolean {
    if (cardNumber.endsWith('0000')) {
      console.log(`Payment: card ending ${lastFour(cardNumber)} declined`);
      return false;
    }
    console.log(`Payment: charged Rs. ${amountInRupees} to card ending ${lastFour(cardNumber)} (txn ${this.#nextTransactionId++})`);
    return true;
  }
}
