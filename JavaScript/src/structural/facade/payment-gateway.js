const lastFour = (cardNumber) => cardNumber.slice(-4);

export class PaymentGateway {
  #nextTransactionId = 1;

  charge(cardNumber, amountInRupees) {
    if (cardNumber.endsWith('0000')) {
      console.log(`Payment: card ending ${lastFour(cardNumber)} declined`);
      return false;
    }
    console.log(
      `Payment: charged Rs. ${amountInRupees} to card ending ${lastFour(cardNumber)} (txn ${this.#nextTransactionId++})`,
    );
    return true;
  }
}
