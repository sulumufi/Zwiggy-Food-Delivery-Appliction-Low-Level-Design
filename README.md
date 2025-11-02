# Zomato Food Delivery - Design Pattern Implementation

A TypeScript implementation of a food delivery system (inspired by Zomato/Swiggy) demonstrating various software design patterns and object-oriented programming principles.

## Overview

This project implements a simplified food delivery platform with core functionalities including:
- Restaurant search by location
- Menu browsing
- Cart management
- Order placement (immediate and scheduled)
- Multiple payment methods
- Notification system

## Design Patterns Used

### 1. **Singleton Pattern**
- `RestaurantManager` - Ensures single instance for managing all restaurants

### 2. **Factory Pattern**
- `OrderFactory` - Abstract factory for creating orders
- `NowOrderFactory` - Creates immediate orders
- `ScheduledOrderFactory` - Creates scheduled orders

### 3. **Strategy Pattern**
- `PaymentStrategy` - Interface for payment methods
- `UpiPaymentStrategy` - UPI payment implementation
- `CreditCardStrategy` - Credit card payment implementation

## Project Structure

```
├── index.ts                    # Main entry point
├── zwiggy.ts                   # Main application class
├── src/
│   ├── factories/
│   │   ├── orderFactory.ts
│   │   ├── nowOrderFactory.ts
│   │   └── scheduledOrderFactory.ts
│   ├── managers/
│   │   ├── restaurantManager.ts
│   │   └── orderManager.ts
│   ├── models/
│   │   ├── user.ts
│   │   ├── restaurant.ts
│   │   ├── menuItem.ts
│   │   ├── cart.ts
│   │   ├── order.ts
│   │   ├── deliveryOrder.ts
│   │   └── pickupOrder.ts
│   ├── services/
│   │   └── notificationService.ts
│   └── strategies/
│       ├── paymentStrategy.ts
│       ├── upiPaymentStrategy.ts
│       └── creditCardStrategy.ts
```

## Features

- **User Management**: Create and manage user profiles with location
- **Restaurant Discovery**: Search restaurants by location
- **Menu Browsing**: View restaurant menus and item details
- **Shopping Cart**: Add/remove items, calculate total cost
- **Order Types**: Support for delivery and pickup orders
- **Flexible Ordering**: Immediate or scheduled order placement
- **Multiple Payment Methods**: UPI and Credit Card support
- **Notifications**: Order confirmation notifications

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd zomato-food-delivery-design

# Install dependencies
npm install
```

### Running the Application

```bash
# Run with ts-node
npx ts-node index.ts

# Or compile and run
tsc
node index.js
```

## Usage Example

```typescript
import { Zwiggy } from './zwiggy';
import { User } from './src/models/user';
import { UpiPaymentStrategy } from './src/strategies/upiPaymentStrategy';

// Initialize the application
const zwiggy = new Zwiggy();

// Create a user
const user = new User(100, 'John Doe', 'Hyderabad');

// Search for restaurants
const restaurantManager = RestaurantManager.getInstance();
const restaurants = restaurantManager.searchByLocation('Hyderabad');

// Select a restaurant
const restaurant = restaurants[0];
zwiggy.selectRestaurant(user, restaurant);

// Add items to cart
const menuItems = restaurant.getMenuitems();
zwiggy.addToCart(user, menuItems[0].getCode());

// Checkout and pay
const paymentMethod = new UpiPaymentStrategy(1234567890);
const order = zwiggy.checkoutNow(user, 'Delivery', paymentMethod);
zwiggy.payForOrder(user, order);
```

## Key Classes

### Zwiggy
Main application class that orchestrates the food ordering workflow.

### User
Represents a customer with profile information and shopping cart.

### Restaurant
Manages restaurant details and menu items.

### Cart
Handles item management and cost calculation.

### Order
Abstract class for different order types (delivery/pickup, now/scheduled).

## Development

### Code Formatting

```bash
# Format code with Prettier
npx prettier --write .
```

## Future Enhancements

- Add order tracking functionality
- Implement rating and review system
- Add coupon/discount management
- Integrate real payment gateways
- Add order history
- Implement delivery partner assignment
- Add search filters (cuisine, rating, price range)

## License

ISC

## Author

Sulaiman
