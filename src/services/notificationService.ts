import { Order } from '../models/order';

class NotificationService {
  public static notify = (order: Order) => {
    console.log('_'.repeat(80));
    console.log('Notification: New', order.getType(), 'placed!');
    console.log('Order Id:', order.getOrderId());
    console.log('customer : ', order.getUser()?.getName());
    console.log('schedule', order.getSchedule());
    console.log('itemsOrdered', JSON.stringify(order.getItems()));
    console.log('total :', order.getTotal());
    console.log('Payment Done');
    console.log('_'.repeat(80));
  };
}

export { NotificationService };
