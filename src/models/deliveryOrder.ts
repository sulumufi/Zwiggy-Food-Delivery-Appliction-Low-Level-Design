import { Order } from './order';

class DeliverOrder extends Order {
  public Useraddress: string = '';

  getType(): string {
    return 'Delivery';
  }

  getUserAddress = (): string => {
    return this.Useraddress;
  };

  setUserAdress = (address: string) => {
    this.Useraddress = address;
  };
}

export { DeliverOrder };
