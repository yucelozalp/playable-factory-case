import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDatabase } from '../config/database';
import User from '../models/User';
import Category from '../models/Category';
import Product from '../models/Product';
import { USER_ROLES, PRODUCT_STATUS } from '../config/constants';

dotenv.config();

const categories = [
  {
    name: 'Electronics',
    slug: 'electronics',
    description: 'Latest electronic devices and gadgets',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400',
    isActive: true,
  },
  {
    name: 'Clothing',
    slug: 'clothing',
    description: 'Fashion and apparel for all',
    image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400',
    isActive: true,
  },
  {
    name: 'Home & Garden',
    slug: 'home-garden',
    description: 'Everything for your home and garden',
    image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400',
    isActive: true,
  },
  {
    name: 'Sports',
    slug: 'sports',
    description: 'Sports equipment and accessories',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400',
    isActive: true,
  },
  {
    name: 'Books',
    slug: 'books',
    description: 'Books for every reader',
    image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400',
    isActive: true,
  },
];

const products = [
  // Electronics
  {
    name: 'Wireless Headphones Pro',
    slug: 'wireless-headphones-pro',
    description: 'Premium wireless headphones with active noise cancellation and 30-hour battery life. Experience studio-quality sound with deep bass and crystal-clear highs.',
    price: 299.99,
    compareAtPrice: 399.99,
    stock: 50,
    sku: 'ELEC-HEAD-001',
    specifications: new Map([
      ['Battery Life', '30 hours'],
      ['Connectivity', 'Bluetooth 5.0'],
      ['Weight', '250g'],
      ['Color', 'Black'],
    ]),
    status: PRODUCT_STATUS.ACTIVE,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800',
    ],
    averageRating: 4.5,
    reviewCount: 12,
    orderCount: 45,
  },
  {
    name: 'Smart Watch Elite',
    slug: 'smart-watch-elite',
    description: 'Advanced fitness tracking, heart rate monitoring, and smart notifications. Stay connected and healthy with this sleek smartwatch.',
    price: 399.99,
    stock: 30,
    sku: 'ELEC-WATCH-001',
    specifications: new Map([
      ['Display', '1.4" AMOLED'],
      ['Battery', '7 days'],
      ['Water Resistance', '5ATM'],
      ['GPS', 'Yes'],
    ]),
    status: PRODUCT_STATUS.ACTIVE,
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800',
    ],
    averageRating: 4.8,
    reviewCount: 28,
    orderCount: 67,
  },
  {
    name: 'Laptop Pro 15"',
    slug: 'laptop-pro-15',
    description: 'Powerful laptop with Intel i7 processor, 16GB RAM, and 512GB SSD. Perfect for professionals and content creators.',
    price: 1299.99,
    compareAtPrice: 1499.99,
    stock: 15,
    sku: 'ELEC-LAP-001',
    specifications: new Map([
      ['Processor', 'Intel Core i7'],
      ['RAM', '16GB'],
      ['Storage', '512GB SSD'],
      ['Display', '15.6" Full HD'],
    ]),
    status: PRODUCT_STATUS.ACTIVE,
    images: [
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800',
    ],
    averageRating: 4.7,
    reviewCount: 15,
    orderCount: 32,
  },
  // Clothing
  {
    name: 'Classic Denim Jacket',
    slug: 'classic-denim-jacket',
    description: 'Timeless denim jacket perfect for any casual outfit. Made from premium cotton denim for durability and comfort.',
    price: 79.99,
    stock: 100,
    sku: 'CLO-JAC-001',
    specifications: new Map([
      ['Material', '100% Cotton'],
      ['Fit', 'Regular'],
      ['Care', 'Machine Washable'],
    ]),
    status: PRODUCT_STATUS.ACTIVE,
    images: [
      'https://images.unsplash.com/photo-1544441892-794166f1e3be?w=800',
    ],
    averageRating: 4.3,
    reviewCount: 24,
    orderCount: 89,
  },
  {
    name: 'Premium Cotton T-Shirt',
    slug: 'premium-cotton-tshirt',
    description: 'Soft, breathable cotton t-shirt in various colors. Essential wardrobe staple with a comfortable fit.',
    price: 29.99,
    stock: 200,
    sku: 'CLO-SHIRT-001',
    specifications: new Map([
      ['Material', '100% Premium Cotton'],
      ['Fit', 'Regular'],
      ['Available Colors', 'White, Black, Blue, Gray'],
    ]),
    status: PRODUCT_STATUS.ACTIVE,
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
    ],
    averageRating: 4.6,
    reviewCount: 45,
    orderCount: 156,
  },
  // Home & Garden
  {
    name: 'Modern Table Lamp',
    slug: 'modern-table-lamp',
    description: 'Elegant table lamp with adjustable brightness. Perfect for your desk or bedside table.',
    price: 49.99,
    stock: 75,
    sku: 'HOME-LAMP-001',
    specifications: new Map([
      ['Height', '45cm'],
      ['Power', '15W LED'],
      ['Dimmable', 'Yes'],
    ]),
    status: PRODUCT_STATUS.ACTIVE,
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800',
    ],
    averageRating: 4.4,
    reviewCount: 18,
    orderCount: 54,
  },
  {
    name: 'Decorative Plant Pot Set',
    slug: 'decorative-plant-pot-set',
    description: 'Set of 3 modern ceramic plant pots. Perfect for indoor plants and herbs.',
    price: 34.99,
    stock: 60,
    sku: 'HOME-POT-001',
    specifications: new Map([
      ['Material', 'Ceramic'],
      ['Sizes', 'Small, Medium, Large'],
      ['Drainage', 'Yes'],
    ]),
    status: PRODUCT_STATUS.ACTIVE,
    images: [
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800',
    ],
    averageRating: 4.7,
    reviewCount: 31,
    orderCount: 78,
  },
  // Sports
  {
    name: 'Yoga Mat Premium',
    slug: 'yoga-mat-premium',
    description: 'Non-slip yoga mat with extra cushioning. Eco-friendly and durable for all yoga practices.',
    price: 44.99,
    stock: 85,
    sku: 'SPORT-YOG-001',
    specifications: new Map([
      ['Thickness', '6mm'],
      ['Material', 'TPE Eco-friendly'],
      ['Size', '183cm x 61cm'],
    ]),
    status: PRODUCT_STATUS.ACTIVE,
    images: [
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800',
    ],
    averageRating: 4.6,
    reviewCount: 22,
    orderCount: 67,
  },
  {
    name: 'Resistance Bands Set',
    slug: 'resistance-bands-set',
    description: 'Complete set of 5 resistance bands with different resistance levels. Perfect for home workouts.',
    price: 24.99,
    stock: 120,
    sku: 'SPORT-BAND-001',
    specifications: new Map([
      ['Levels', '5 (X-Light to X-Heavy)'],
      ['Material', 'Natural Latex'],
      ['Includes', 'Carrying Bag'],
    ]),
    status: PRODUCT_STATUS.ACTIVE,
    images: [
      'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=800',
    ],
    averageRating: 4.8,
    reviewCount: 56,
    orderCount: 134,
  },
  // Books
  {
    name: 'The Art of Programming',
    slug: 'art-of-programming',
    description: 'Comprehensive guide to modern programming practices and design patterns.',
    price: 49.99,
    stock: 40,
    sku: 'BOOK-PROG-001',
    specifications: new Map([
      ['Pages', '450'],
      ['Publisher', 'Tech Books Publishing'],
      ['Language', 'English'],
      ['Format', 'Hardcover'],
    ]),
    status: PRODUCT_STATUS.ACTIVE,
    images: [
      'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800',
    ],
    averageRating: 4.9,
    reviewCount: 43,
    orderCount: 92,
  },
];

const users = [
  {
    email: 'admin@example.com',
    password: 'admin123',
    firstName: 'Admin',
    lastName: 'User',
    role: USER_ROLES.ADMIN,
    phone: '+1234567890',
    address: {
      street: '123 Admin Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA',
    },
  },
  {
    email: 'customer@example.com',
    password: 'customer123',
    firstName: 'John',
    lastName: 'Doe',
    role: USER_ROLES.CUSTOMER,
    phone: '+1234567891',
    address: {
      street: '456 Customer Avenue',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90001',
      country: 'USA',
    },
  },
];

const seedDatabase = async () => {
  try {
    await connectDatabase();

    console.log('Clearing existing data...');
    await Promise.all([
      User.deleteMany({}),
      Category.deleteMany({}),
      Product.deleteMany({}),
    ]);

    console.log('Creating users...');
    await User.create(users);

    console.log('Creating categories...');
    const createdCategories = await Category.create(categories);

    console.log('Creating products...');
    const productsWithCategories = products.map((product, index) => ({
      ...product,
      category: createdCategories[Math.floor(index / 2)]._id,
    }));
    await Product.create(productsWithCategories);

    console.log('Database seeded successfully!');
    console.log('\nDemo Credentials:');
    console.log('Admin: admin@example.com / admin123');
    console.log('Customer: customer@example.com / customer123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();

