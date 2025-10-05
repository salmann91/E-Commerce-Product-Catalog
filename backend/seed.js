const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');
require('dotenv').config();

const sampleProducts = [
  {
    name: "Wireless Headphones",
    description: "High-quality wireless headphones with noise cancellation",
    price: 99.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    category: "Electronics",
    stock: 50
  },
  {
    name: "Smartphone",
    description: "Latest smartphone with advanced camera and fast processor",
    price: 699.99,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
    category: "Electronics",
    stock: 30
  },
  {
    name: "Running Shoes",
    description: "Comfortable running shoes for daily exercise",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    category: "Sports",
    stock: 100
  },
  {
    name: "Coffee Maker",
    description: "Automatic coffee maker with programmable timer",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400",
    category: "Home",
    stock: 25
  },
  {
    name: "Backpack",
    description: "Durable backpack perfect for travel and daily use",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
    category: "Fashion",
    stock: 75
  },
  {
    name: "Laptop",
    description: "High-performance laptop for work and gaming",
    price: 1299.99,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400",
    category: "Electronics",
    stock: 15
  }
];

const sampleUsers = [
  {
    name: "Admin User",
    email: "admin@ecommerce.com",
    password: "admin123",
    role: "admin"
  },
  {
    name: "John Doe",
    email: "john@example.com",
    password: "user123",
    role: "user"
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    // Clear existing data
    await Product.deleteMany({});
    await User.deleteMany({});
    console.log('Cleared existing data');
    
    // Seed products
    await Product.insertMany(sampleProducts);
    console.log('Sample products added successfully');
    
    // Seed users
    await User.insertMany(sampleUsers);
    console.log('Sample users added successfully');
    
    console.log('\n=== Sample Login Credentials ===');
    console.log('Admin: admin@ecommerce.com / admin123');
    console.log('User: john@example.com / user123');
    console.log('================================\n');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();