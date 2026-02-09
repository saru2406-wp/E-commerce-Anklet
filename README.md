# Anklet E-Commerce Website

A professional full-stack e-commerce website for anklet accessories with animated signup, JWT authentication, product categories, shopping cart, and payment flow.

## Features

### Frontend (React + Vite)
- ✨ **Animated Signup Page** - Girl character walks in, opens accessory box, reveals signup form (Framer Motion)
- 🔐 **JWT Authentication** - Secure login/signup with token-based auth
- 🏪 **Product Categories** - Gold, Rose Gold, Silver, Traditional anklets
- 🛒 **Shopping Cart** - Add/remove items, quantity controls, total calculation
- 💳 **Payment Flow** - UPI, Card, Cash on Delivery options
- 📱 **Responsive Design** - Works on mobile, tablet, and desktop
- 🎨 **Professional UI** - Rose Gold theme with smooth animations

### Backend (Node.js + Express + MongoDB)
- 🔒 **Secure Authentication** - Password hashing with bcrypt, JWT tokens
- 📦 **Product Management** - CRUD operations for products
- 🛍️ **Cart Management** - Add, update, remove cart items
- 📋 **Order Processing** - Create orders, track payment status
- 💾 **MongoDB Database** - User, Product, Cart, Order, Payment collections

## Tech Stack

**Frontend:**
- React 18
- Vite
- React Router DOM
- Axios
- Framer Motion
- React Toastify

**Backend:**
- Node.js
- Express
- MongoDB + Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- CORS

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Open `.env` file
   - Update `MONGODB_URI` with your MongoDB connection string
   - Default: `mongodb://localhost:27017/anklet-ecommerce`

4. Seed the database with sample products:
```bash
npm run seed
```

5. Start the backend server:
```bash
npm start
```

Server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## Usage

1. **Signup**: Visit `http://localhost:3000/signup` and create an account
   - Watch the animated girl character walk in and open the accessory box
   - Fill in your details and create an account

2. **Login**: Use your credentials to login
   - JWT token will be stored in localStorage

3. **Browse Products**: 
   - Click on any category (Gold, Rose Gold, Silver, Traditional)
   - View products in that category

4. **Add to Cart**:
   - Click "Add to Cart" on any product
   - Or click "Buy Now" for immediate checkout

5. **Checkout**:
   - Review your cart
   - Proceed to payment
   - Choose payment method (UPI, Card, or COD)
   - Complete your order

6. **Order Confirmation**:
   - View order details
   - Print receipt if needed

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/category/:category` - Get products by category
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Add new product (Admin only)

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update` - Update item quantity
- `DELETE /api/cart/remove/:productId` - Remove item from cart
- `DELETE /api/cart/clear` - Clear cart

### Orders
- `POST /api/orders/create` - Create new order
- `GET /api/orders/my-orders` - Get user orders
- `GET /api/orders/:orderId` - Get single order
- `PUT /api/orders/payment/:orderId` - Update payment status

## Database Collections

1. **users** - User accounts with hashed passwords
2. **products** - Product catalog with categories
3. **cart** - Shopping cart items per user
4. **orders** - Order history and details
5. **payments** - Payment transactions

## Color Palette

- **Rose Gold**: #B76E79
- **Soft Gold**: #D4AF37
- **Ivory White**: #FAF9F6
- **Charcoal Black**: #333333

## Project Structure

```
E-Commerce/
├── backend/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── middleware/      # Auth middleware
│   ├── seed/            # Database seed scripts
│   ├── server.js        # Express server
│   └── package.json
│
└── frontend/
    ├── public/          # Static assets
    ├── src/
    │   ├── components/  # React components
    │   ├── pages/       # Page components
    │   ├── utils/       # Utilities (API)
    │   ├── App.jsx      # Main app component
    │   ├── main.jsx     # Entry point
    │   └── index.css    # Global styles
    └── package.json
```

## Notes

- The payment flow is a UI mockup. For production, integrate real payment gateways (Razorpay, Stripe, etc.)
- Product images use Unsplash placeholder images
- Default admin credentials can be added by modifying the seed script
- All passwords are hashed using bcrypt
- JWT tokens expire in 7 days

## Future Enhancements

- Real payment gateway integration
- Admin dashboard for product management
- Order tracking system
- Email notifications
- Product reviews and ratings
- Wishlist functionality
- Product search and filters

## License

MIT

---

Built with ❤️ for anklet lovers
