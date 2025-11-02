import { Restaurant } from '../models/restaurant';

class RestaurantManager {
  private restaurants: Restaurant[] = [];
  private static instance: RestaurantManager;

  private constructor() {}

  public static getInstance = (): RestaurantManager => {
    if (this.instance == null) {
      this.instance = new RestaurantManager();
    }
    return this.instance;
  };

  public addRestaurant = (restaurant: Restaurant): void => {
    this.restaurants.push(restaurant);
  };

  public searchByLocation = (location: string): Restaurant[] => {
    console.log('Serching..');
    const searchResultRestaurant: Restaurant[] = [];
    for (const restaurant of this.restaurants) {
      console.log(restaurant.getLocation(), location);
      if (restaurant.getLocation() == location) {
        searchResultRestaurant.push(restaurant);
      }
    }
    return searchResultRestaurant;
  };
}

export { RestaurantManager };
