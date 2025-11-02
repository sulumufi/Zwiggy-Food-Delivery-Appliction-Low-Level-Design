import { MenuItem } from './menuItem';
import { Restaurant } from './restaurant';

class Cart {
  private restaurant: Restaurant | null = null;
  private menutItems: MenuItem[] = [];

  addItem = (item: MenuItem): void => {
    if (this.restaurant == null) {
      console.log('Please set a restaurant to add item');
      return;
    }
    this.menutItems.push(item);
  };

  getTotalCost = (): number => {
    let sum = 0;
    for (const item of this.menutItems) {
      sum = sum + item.getPrice();
    }
    return sum;
  };

  isEmpty = (): boolean => {
    if (this.menutItems.length == 0) {
      return true;
    }
    return false;
  };

  getRestaurant = (): Restaurant | null => {
    return this.restaurant;
  };

  setRestaurant = (restaurant: Restaurant): void => {
    this.restaurant = restaurant;
  };

  clear = (): void => {
    this.menutItems = [];
    this.restaurant = null;
  };

  getItems = (): MenuItem[] => {
    return this.menutItems;
  };
}

export { Cart };
