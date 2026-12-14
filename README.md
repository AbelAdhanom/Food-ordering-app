# 🍽️ Food Order Application

A modern, full-featured React food ordering application with real-time cart management and Firebase integration for order processing. Users can browse meals, manage their cart, and submit orders with delivery information.

![React](https://img.shields.io/badge/React-18.0.0-blue)
![Firebase](https://img.shields.io/badge/Firebase-Realtime%20Database-orange)
![CSS Modules](https://img.shields.io/badge/Styling-CSS%20Modules-green)

## 🌟 Features

### Core Functionality
- **Dynamic Meal Loading**: Meals are fetched from Firebase Realtime Database
- **Shopping Cart System**: Add, remove, and adjust quantities of items
- **Real-time Cart Updates**: Cart badge displays total items with smooth animations
- **Form Validation**: Client-side validation for checkout form
- **Order Submission**: Orders are stored in Firebase with user and item details
- **Loading & Error States**: User-friendly feedback during data operations
- **Responsive UI**: Modal-based cart interface with clean design

### User Experience
- Browse available meals with descriptions and prices
- Add items to cart with custom quantities
- View cart total in Ethiopian Birr (ETB)
- Adjust item quantities directly in the cart
- Submit orders with validated delivery information
- Receive confirmation after successful order placement

## 🏗️ Project Structure

```
Food_Order_AB/
├── public/
│   ├── index.html
│   └── ...
├── src/
│   ├── assets/
│   │   └── meal.jpg                    # Header background image
│   ├── components/
│   │   ├── Cart/
│   │   │   ├── Cart.js                 # Cart modal with order logic
│   │   │   ├── Cart.module.css
│   │   │   ├── CartIcon.js             # Cart icon SVG
│   │   │   ├── CartItem.js             # Individual cart item display
│   │   │   ├── Checkout.js             # Checkout form with validation
│   │   │   └── Checkout.module.css
│   │   ├── Layout/
│   │   │   ├── Header.js               # App header with branding
│   │   │   ├── HeaderCartButton.js     # Cart button with badge
│   │   │   └── *.module.css
│   │   ├── Meals/
│   │   │   ├── AvailableMeals.js       # Fetches & displays meals from Firebase
│   │   │   ├── MealItem/
│   │   │   │   └── MealItem.js         # Individual meal card
│   │   │   ├── MealItemForm.js         # Add to cart form
│   │   │   ├── Meals.js                # Meals section wrapper
│   │   │   ├── MealsSummary.js         # Hero section
│   │   │   └── *.module.css
│   │   └── UI/
│   │       ├── Card.js                 # Reusable card wrapper
│   │       ├── Input.js                # Reusable input component
│   │       ├── Modal.js                # Modal backdrop & overlay
│   │       └── *.module.css
│   ├── store/
│   │   ├── cart-context.js             # Cart context definition
│   │   └── CartProvider.js             # Cart state management with useReducer
│   ├── App.js                          # Main app component
│   ├── index.js                        # React app entry point
│   └── index.css                       # Global styles
├── package.json
└── README.md
```

## 🛠️ Technologies Used

- **React 18**: Modern React with hooks (useState, useEffect, useReducer, useContext, useRef)
- **React Context API**: Global state management for cart
- **Firebase Realtime Database**: Backend for meals and orders
- **CSS Modules**: Component-scoped styling
- **Fetch API**: Async HTTP requests for data operations
- **React Portals**: Modal rendering outside root DOM hierarchy

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Firebase account (for database setup)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/AbeAkanorom/Food_Order_AB.git
   cd Food_Order_AB
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Firebase**
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Realtime Database
   - Update the Firebase URL in:
     - `src/components/Meals/AvailableMeals.js` (line 14)
     - `src/components/Cart/Cart.js` (line 31)
   
   Replace with your Firebase URL:
   ```javascript
   'https://YOUR-PROJECT-ID.firebaseio.com/meals.json'
   'https://YOUR-PROJECT-ID.firebaseio.com/orders.json'
   ```

4. **Add sample meals to Firebase**
   
   In Firebase Realtime Database, create a `meals` node with this structure:
   ```json
   {
     "meals": {
       "m1": {
         "name": "Sushi",
         "description": "Finest fish and veggies",
         "price": 22.99
       },
       "m2": {
         "name": "Schnitzel",
         "description": "A german specialty!",
         "price": 16.50
       }
     }
   }
   ```

5. **Start the development server**
   ```bash
   npm start
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📋 How It Works

### 1. **Browsing Meals**
- Meals are fetched from Firebase when the app loads
- Each meal displays name, description, and price
- Loading state shows while data is being fetched
- Error handling if Firebase connection fails

### 2. **Adding to Cart**
- Users select quantity (1-5) using the meal form
- Clicking "Add" adds items to cart
- Cart badge updates with total item count
- Smooth bump animation plays on cart button

### 3. **Cart Management**
- Click cart button to open modal
- View all items with individual prices
- Increase/decrease quantities with +/- buttons
- Remove items completely by reducing quantity to 0
- See total amount in ETB

### 4. **Checkout Process**
- Click "Order" to proceed to checkout
- Fill in delivery information:
  - **Name**: Full name (required)
  - **Street**: Street address (required)
  - **Postal Code**: 4-digit code (validated)
  - **City**: City name (required)
- Real-time validation with error messages
- Form submission only proceeds when all fields are valid

### 5. **Order Submission**
- Order data sent to Firebase via POST request
- Loading state: "Sending order data..."
- Success message: "Successfully sent the order!"
- Cart is automatically cleared
- Order stored with structure:
  ```json
  {
    "user": {
      "name": "John Doe",
      "street": "123 Main St",
      "city": "Addis Ababa",
      "postalCode": "1000"
    },
    "orderdItems": [
      {
        "id": "m1",
        "name": "Sushi",
        "amount": 2,
        "price": 22.99
      }
    ]
  }
  ```

## 🎯 Key Features Explained

### State Management
- **React Context**: Global cart state accessible throughout the app
- **useReducer**: Complex cart logic with ADD, REMOVE, and CLEAR actions
- **Local State**: Component-specific states for modals, forms, and loading

### Cart Logic
- **Add Item**: If item exists, increase quantity; otherwise, add new item
- **Remove Item**: Decrease quantity by 1; remove completely if quantity becomes 0
- **Clear Cart**: Reset to empty state after order submission
- **Total Calculation**: Automatically updates based on item prices and quantities

### Validation
- **Empty Check**: Ensures all fields have values
- **Postal Code**: Validates exactly 4 characters
- **Real-time Feedback**: Invalid fields highlighted with red border and error message

### Firebase Integration
- **GET Request**: Fetches meals on app load
- **POST Request**: Submits orders with user and cart data
- **Error Handling**: Displays user-friendly messages on failures
- **Async Operations**: Non-blocking UI with proper loading states

## 🎨 Styling

- **CSS Modules**: Scoped styles prevent conflicts
- **Responsive Design**: Works on desktop and mobile
- **Animations**: Cart button bump effect, modal transitions
- **Color Scheme**: Dark theme with accent colors (burgundy/maroon)
- **Typography**: Clean, readable fonts

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🔒 Security Considerations

⚠️ **Important**: This is a demonstration project. For production use:
- Implement Firebase Security Rules
- Add authentication for order access
- Validate data on the backend
- Use environment variables for API keys
- Implement rate limiting
- Add HTTPS enforcement

## 🐛 Known Issues

- Postal code validation is set to 4 characters (adjust as needed)
- No authentication system (all orders are public)
- No order history or tracking
- Currency is hardcoded to ETB

## 🚀 Future Enhancements

- [ ] User authentication and profiles
- [ ] Order history and tracking
- [ ] Payment gateway integration
- [ ] Admin panel for managing meals
- [ ] Multiple currency support
- [ ] Email notifications
- [ ] Search and filter meals
- [ ] Favorites/wishlist feature
- [ ] Ratings and reviews
- [ ] Delivery time estimates

## 📝 Available Scripts

```bash
npm start       # Run development server (localhost:3000)
npm build       # Create production build
npm test        # Run test suite
npm eject       # Eject from Create React App (one-way operation)
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Abe Akanorom**
- GitHub: [@AbeAkanorom](https://github.com/AbeAkanorom)

## 🙏 Acknowledgments

- React documentation and community
- Firebase for backend services
- Create React App for project setup
- CSS Modules for styling approach

---

**Made with ❤️ and React**
