import { MenuItem } from './menuItem';

class Restaurant {
  private static nextRestaurantId: number = 1;
  private restaurantId: number;
  private menuItems: MenuItem[] = [];

  constructor(
    private name: string,
    private location: string
  ) {
    this.restaurantId = Restaurant.nextRestaurantId;
    Restaurant.nextRestaurantId = Restaurant.nextRestaurantId + 1;
  }

  public getRestaurantId = (): number => {
    return this.restaurantId;
  };

  public getRestaurantName = (): string => {
    return this.name;
  };

  public setName = (name: string): void => {
    this.name = name;
  };

  public setLocation = (location: string): void => {
    this.location = location;
  };

  public getLocation = (): string => {
    return this.location;
  };

  public addMenuItem = (menuItem: MenuItem): void => {
    this.menuItems.push(menuItem);
  };

  public getMenuitems = (): MenuItem[] => {
    return this.menuItems;
  };
}

export { Restaurant };
