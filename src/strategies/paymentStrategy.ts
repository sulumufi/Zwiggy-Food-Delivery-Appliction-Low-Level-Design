abstract class PaymentStrategy {
  abstract pay(amount: number): void;
}

export { PaymentStrategy };
