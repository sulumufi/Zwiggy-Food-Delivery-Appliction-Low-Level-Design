import { MenuItem } from './menuItem';
import { PaymentStrategy } from '../strategies/paymentStrategy';
import { Restaurant } from './restaurant';
import { User } from './user';

abstract class Order {
  private static nextOrderId: number = 1;
  private orderId: number = 0;
  private total: number = 0;
  private user: User | null = null;
  private items: MenuItem[] = [];
  private restaurant: Restaurant | null = null;
  private paymentStrategy: PaymentStrategy | null = null;
  private schedule: string = '';

  constructor() {
    this.orderId = Order.nextOrderId;
    Order.nextOrderId = Order.nextOrderId + 1;
  }

  getUser = (): User | null => {
    return this.user;
  };

  setUser = (user: User): void => {
    this.user = user;
  };

  getItems = (): MenuItem[] => {
    return this.items;
  };

  processPayment = (): boolean => {
    if (this.paymentStrategy == null) {
      console.log('Please choose Payment Method');
      return false;
    }
    this.paymentStrategy.pay(this.total);
    return true;
  };

  getOrderId = (): number => {
    return this.orderId;
  };

  getTotal = (): number => {
    return this.total;
  };

  setTotal = (total: number): void => {
    this.total = total;
  };

  abstract getType(): string;

  getRestaurant = (): Restaurant | null => {
    return this.restaurant;
  };

  setRestaurant = (restaurant: Restaurant): void => {
    this.restaurant = restaurant;
  };

  setItems = (items: MenuItem[]): number => {
    let sum = 0;
    for (const item of items) {
      this.items.push(item);
      sum = sum + item.getPrice();
    }
    return sum;
  };

  setPaymentStrategy = (paymentStrategy: PaymentStrategy): void => {
    this.paymentStrategy = paymentStrategy;
  };

  setSchedule = (schedule: string): void => {
    this.schedule = schedule;
  };

  getSchedule = (): string => {
    return this.schedule;
  };
}

export { Order };
