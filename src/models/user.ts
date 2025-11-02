import { Cart } from './cart';

class User {
  private cart: Cart;

  constructor(
    private userId: number,
    private name: string,
    private address: string
  ) {
    this.cart = new Cart();
  }

  getName = (): string => {
    return this.name;
  };

  setName = (name: string): void => {
    this.name = name;
  };

  getAddress = () => {
    return this.address;
  };

  setAddress = (address: string) => {
    this.address = address;
  };

  getCart = (): Cart => {
    return this.cart;
  };
}

export { User };
