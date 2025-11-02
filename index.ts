import { RestaurantManager } from './src/managers/restaurantManager';
import { MenuItem } from './src/models/menuItem';
import { Order } from './src/models/order';
import { User } from './src/models/user';
import { PaymentStrategy } from './src/strategies/paymentStrategy';
import { UpiPaymentStrategy } from './src/strategies/upiPaymentStrategy';
import { Zwiggy } from './zwiggy';

const main = (): void => {
  const zwiggy = new Zwiggy();

  const user1 = new User(100, 'sulaiman', 'hyderabad');

  // user search restaurant with location
  const restaurantManager = RestaurantManager.getInstance();

  console.log('searching..');
  const restaurantList = restaurantManager.searchByLocation('Hyderabad');

  if (restaurantList.length == 0) {
    console.log('No restaurants found witht the given location');
    return;
  }

  console.log('-'.repeat(30), 'Restaurants', '-'.repeat(30));
  for (const restaurant of restaurantList) {
    console.log('Name :', restaurant.getRestaurantName());
    console.log('Id :', restaurant.getRestaurantId());
  }
  console.log('-'.repeat(30), 'Restaurants', '-'.repeat(30));

  const selectedRestaurant = restaurantList[0];
  zwiggy.selectRestaurant(user1, selectedRestaurant);

  const menuItmes = selectedRestaurant.getMenuitems();
  console.log('-'.repeat(30), 'Menu', '-'.repeat(30));
  for (const menuItem of menuItmes) {
    console.log(menuItem.getCode());
    console.log(menuItem.getName());
    console.log(menuItem.getPrice());
  }
  console.log('-'.repeat(30), 'Menu', '-'.repeat(30));

  const itemCode = menuItmes[0].getCode();

  zwiggy.addToCart(user1, itemCode);

  const order: Order = zwiggy.checkoutNow(
    user1,
    'Delivery',
    new UpiPaymentStrategy(1234556789)
  );
  zwiggy.payForOrder(user1, order);
};

main();
