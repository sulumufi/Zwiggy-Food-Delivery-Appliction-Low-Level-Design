import { Cart } from '../models/cart';
import { DeliverOrder } from '../models/deliveryOrder';
import { MenuItem } from '../models/menuItem';
import { Order } from '../models/order';
import { PaymentStrategy } from '../strategies/paymentStrategy';
import { PickUpOrder } from '../models/pickupOrder';
import { Restaurant } from '../models/restaurant';
import { User } from '../models/user';
import { OrderFactory } from './orderFactory';

class ScheduledOrderFactory extends OrderFactory {
  private order: Order | null = null;
  constructor(private scheduledTime: string) {
    super();
  }

  createOrder(
    user: User,
    cart: Cart,
    restaurant: Restaurant,
    paymentStrategy: PaymentStrategy,
    menuItems: MenuItem[],
    orderType: string,
    totalCost: number
  ): Order {
    if (orderType == 'Delivery') {
      const deliveryOrder = new DeliverOrder();
      deliveryOrder.setUserAdress(user.getAddress());
      this.order = deliveryOrder;
    } else {
      const pickupOrder = new PickUpOrder();
      pickupOrder.setRestaurantAddress(restaurant.getLocation());
      this.order = pickupOrder;
    }

    this.order.setUser(user);
    this.order.setRestaurant(restaurant);
    this.order.setItems(menuItems);
    this.order.setPaymentStrategy(paymentStrategy);
    this.order.setSchedule(this.scheduledTime);
    this.order.setTotal(totalCost);
    return this.order;
  }
}

export { ScheduledOrderFactory };
