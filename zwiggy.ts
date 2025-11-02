import { OrderFactory } from './src/factories/orderFactory';
import { RestaurantManager } from './src/managers/restaurantManager';
import { Cart } from './src/models/cart';
import { MenuItem } from './src/models/menuItem';
import { Order } from './src/models/order';
import { Restaurant } from './src/models/restaurant';
import { User } from './src/models/user';
import { PaymentStrategy } from './src/strategies/paymentStrategy';
import { NowOrderFactory } from './src/factories/nowOrderFactory';
import { ScheduledOrderFactory } from './src/factories/scheduledOrderFactory';
import { NotificationService } from './src/services/notificationService';

class Zwiggy {
  constructor() {
    this.initializeRestaurant();
  }

  initializeRestaurant = () => {
    const restaurant1: Restaurant = new Restaurant('Mehfil', 'Hyderabad');
    restaurant1.addMenuItem(new MenuItem('cb1', 'Chicken Biriyani', 150));
    restaurant1.addMenuItem(
      new MenuItem('cb1', 'Chicken Biriyani - Boneless', 200)
    );

    const restaurant2: Restaurant = new Restaurant('Pista House', 'Hyderabad');
    restaurant2.addMenuItem(new MenuItem('cb1', 'Chicken Biriyani', 150));
    restaurant2.addMenuItem(
      new MenuItem('cb2', 'Chicken Biriyani - Boneless', 200)
    );

    const restaurant3: Restaurant = new Restaurant('Rahmath', 'Calicut');
    restaurant3.addMenuItem(new MenuItem('cb1', 'Chicken Biriyani', 150));
    restaurant3.addMenuItem(
      new MenuItem('cb2', 'Chicken Biriyani - Boneless', 200)
    );

    const restaurantManager: RestaurantManager =
      RestaurantManager.getInstance();
    restaurantManager.addRestaurant(restaurant1);
    restaurantManager.addRestaurant(restaurant2);
    restaurantManager.addRestaurant(restaurant3);
  };

  searchRestaurant = (location: string) => {
    RestaurantManager.getInstance().searchByLocation(location);
  };

  selectRestaurant = (user: User, restaurant: Restaurant) => {
    const cart = user.getCart();
    cart.setRestaurant(restaurant);
  };

  addToCart = (user: User, itemCode: string): void => {
    const restaurant: Restaurant | null = user.getCart().getRestaurant();

    if (restaurant == null) {
      console.log('Select a restuarant before Adding item to cart');
      return;
    }

    for (const item of restaurant.getMenuitems()) {
      if (item.getCode() == itemCode) {
        user.getCart().addItem(item);
        break;
      }
    }
  };

  checkoutNow = (
    user: User,
    orderType: string,
    paymentStrategy: PaymentStrategy
  ): Order => {
    return this.checkout(
      user,
      orderType,
      paymentStrategy,
      new NowOrderFactory()
    );
  };

  checkoutScheduel = (
    user: User,
    orderType: string,
    paymentStrategy: PaymentStrategy,
    scheduledTime: string
  ) => {
    return this.checkout(
      user,
      orderType,
      paymentStrategy,
      new ScheduledOrderFactory(scheduledTime)
    );
  };

  checkout = (
    user: User,
    orderType: string,
    paymentStrategy: PaymentStrategy,
    orderFactory: OrderFactory
  ): Order => {
    if (user.getCart().isEmpty()) {
      console.log('No items in cart');
      throw new Error('No item in Cart');
    }

    const cart: Cart = user.getCart();
    const restaurant: Restaurant | null = cart.getRestaurant();
    const menuItems: MenuItem[] = cart.getItems();
    const totalCost: number = cart.getTotalCost();

    const order: Order = orderFactory.createOrder(
      user,
      cart,
      restaurant,
      paymentStrategy,
      menuItems,
      orderType,
      totalCost
    );
    return order;
  };

  payForOrder = (user: User, order: Order) => {
    const isPaymentSuccess = order.processPayment();

    if (isPaymentSuccess) {
      NotificationService.notify(order);
      user.getCart().clear();
    }
  };
}

export { Zwiggy };
