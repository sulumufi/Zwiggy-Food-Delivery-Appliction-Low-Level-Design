import { PaymentStrategy } from './paymentStrategy';

class CreditCardStrategy extends PaymentStrategy {
  constructor(private cardNumber: number) {
    super();
  }

  pay(amount: number): void {
    console.log(
      'Paying Uing Credit card, amount',
      amount,
      'Credi card number:',
      this.cardNumber
    );
  }
}
