import { Order } from './order';

class PickUpOrder extends Order {
  private restaurantAddress: string = '';

  getType(): string {
    return 'Pickup';
  }

  getRestaurantAddress = (): string => {
    return this.restaurantAddress;
  };

  setRestaurantAddress = (address: string) => {
    this.restaurantAddress = address;
  };
}

export { PickUpOrder };
