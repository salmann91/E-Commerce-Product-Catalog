# E-Commerce MERN Stack Application

A complete full-stack e-commerce application with React frontend, Node.js/Express backend, and MongoDB database.

## Features

### Core Features
- User Authentication (Register/Login with JWT)
- Role-based Access Control (Admin/User)
- Product CRUD Operations (Admin only)
- Shopping Cart Management
- Order Management System
- Search and Filter Products
- Responsive Design

### Advanced Features
- Redux State Management
- Form Validation with React Hook Form
- API Communication with Axios Interceptors
- JWT Token Auto-refresh
- Protected Routes
- Real-time Cart Updates
- Checkout Process
- Admin Dashboard Features

## Tech Stack

**Frontend:**
- React 18
- Redux Toolkit
- React Router v6
- React Hook Form
- Axios
- CSS3 with CSS Variables

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for Password Hashing
- Express Validator
- CORS enabled

**DevOps & Tools:**
- Docker & Docker Compose
- GitHub Actions CI/CD
- Nginx (Production)
- Environment Configuration

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)

### Manual Setup

#### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with required environment variables

4. Start MongoDB service (local or MongoDB Atlas)

5. Seed the database with sample data:
```bash
node seed.js
```

6. Start the backend server:
```bash
npm run dev
```

The backend will run on http://localhost:5000

#### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with API URL

4. Start the React development server:
```bash
npm start
```

The frontend will run on http://localhost:3000

### Testing

**Backend Tests:**
```bash
cd backend
npm test
```

**Frontend Tests:**
```bash
cd frontend
npm test
```

**Run All Tests:**
```bash
npm run test:all
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile

### Products
- `GET /api/products` - Get all products (with search/filter)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create new product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)
- `GET /api/products/categories/list` - Get all categories

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/my-orders` - Get user's orders
- `GET /api/orders` - Get all orders (Admin only)
- `PUT /api/orders/:id/status` - Update order status (Admin only)

### Health Check
- `GET /api/health` - API health status

## Project Structure

```
ecommerce-catalog/
├── backend/
│   ├── models/
│   │   └── Product.js
│   ├── routes/
│   │   └── products.js
│   ├── .env
│   ├── package.json
│   ├── seed.js
│   └── server.js
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   └── Header.js
    │   ├── pages/
    │   │   ├── Cart.js
    │   │   ├── ProductDetail.js
    │   │   └── ProductList.js
    │   ├── App.js
    │   ├── index.css
    │   └── index.js
    └── package.json
```

## Sample Login Credentials

After running the seed script, you can use these credentials:

**Admin Account:**
- Email: admin@ecommerce.com
- Password: admin123

**User Account:**
- Email: john@example.com
- Password: user123

## Docker Setup (Recommended)

1. Clone the repository:
```bash
git clone <repository-url>
cd ecommerce-catalog
```

2. Run with Docker Compose:
```bash
docker-compose up --build
```

3. Access the application:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- MongoDB: localhost:27017

## Environment Variables

Create `.env` files in both frontend and backend directories:

**Backend (.env):**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce-catalog
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
NODE_ENV=development
```

**Frontend (.env):**
```
REACT_APP_API_URL=http://localhost:5000/api
```

## CI/CD Pipeline

The project includes GitHub Actions workflow for:
- Automated testing
- Code coverage reporting
- Build verification
- Deployment automation

## Security Features

- JWT token-based authentication
- Password hashing with bcryptjs
- Protected API routes
- Role-based access control
- Input validation and sanitization
- CORS configuration

## Future Enhancements

- Payment gateway integration (Stripe/PayPal)
- Email notifications
- Product reviews and ratings
- Wishlist functionality
- Advanced analytics dashboard
- Image upload with cloud storage
- Real-time notifications
- Multi-language support
- SEO optimization