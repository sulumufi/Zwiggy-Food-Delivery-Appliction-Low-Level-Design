import { PaymentStrategy } from './paymentStrategy';

class UpiPaymentStrategy extends PaymentStrategy {
  constructor(private mobileNumber: number) {
    super();
  }

  pay(amount: number): void {
    console.log(
      'Paying Using UPI',
      amount,
      'with Mobile Number:',
      this.mobileNumber
    );
  }
}

export { UpiPaymentStrategy };
