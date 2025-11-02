import { Cart } from '../models/cart';
import { MenuItem } from '../models/menuItem';
import { Order } from '../models/order';
import { PaymentStrategy } from '../strategies/paymentStrategy';
import { Restaurant } from '../models/restaurant';
import { User } from '../models/user';

abstract class OrderFactory {
  abstract createOrder(
    user: User,
    cart: Cart,
    restaurant: Restaurant | null,
    paymentStrategy: PaymentStrategy,
    menuItems: MenuItem[],
    orderType: string,
    totalCost: number
  ): Order;
}

export { OrderFactory };
