import { Order } from '../models/order';

class OrderManager {
  private static instance: OrderManager;
  private orders: Order[] = [];

  private constructor() {}

  static getInstance = (): OrderManager => {
    if (this.instance == null) {
      this.instance = new OrderManager();
    }
    return this.instance;
  };

  addOrder = (order: Order): void => {
    this.orders.push(order);
  };

  listOrder = (): void => {
    console.log('Lising orders:');
    for (const order of this.orders) {
      console.log('Order Id:', order.getOrderId());
      console.log('Order Type :', order.getType());
      console.log('Order Total:', order.getTotal());
      console.log('Scheduled at:', order.getSchedule());
    }
  };
}
