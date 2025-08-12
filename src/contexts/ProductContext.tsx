import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
  stock: number;
  rating: number;
  reviews: number;
  barcode?: string;
  expiryDate?: string;
  discount?: number;
  offerPrice?: number;
}

interface ProductContextType {
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  updateProductStock: (id: string, newStock: number) => void;
  getEffectivePrice: (product: Product) => number;
  getAllCategories: () => string[];
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};

const initialProducts: Product[] = [
  // Electronics
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    price: 1199,
    category: 'Electronics',
    description: 'Latest iPhone with A17 Pro chip, titanium design, and advanced camera system.',
    image: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 25,
    rating: 4.8,
    reviews: 1250,
    barcode: 'ELE001'
  },
  {
    id: '2',
    name: 'MacBook Air M3',
    price: 1299,
    category: 'Electronics',
    description: 'Ultra-thin laptop with M3 chip, 13-inch Liquid Retina display, and all-day battery life.',
    image: 'https://images.pexels.com/photos/303383/pexels-photo-303383.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 15,
    rating: 4.9,
    reviews: 890,
    barcode: 'ELE002'
  },
  {
    id: '3',
    name: 'Samsung 65" QLED TV',
    price: 899,
    category: 'Electronics',
    description: '4K QLED Smart TV with HDR10+ and built-in streaming apps.',
    image: 'https://images.pexels.com/photos/1201996/pexels-photo-1201996.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 8,
    rating: 4.6,
    reviews: 456,
    barcode: 'ELE003'
  },
  {
    id: '4',
    name: 'Sony WH-1000XM5 Headphones',
    price: 399,
    category: 'Electronics',
    description: 'Industry-leading noise canceling wireless headphones with 30-hour battery life.',
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 32,
    rating: 4.7,
    reviews: 678,
    barcode: 'ELE004'
  },
  {
    id: '5',
    name: 'iPad Pro 12.9"',
    price: 1099,
    category: 'Electronics',
    description: 'Powerful tablet with M2 chip, Liquid Retina XDR display, and Apple Pencil support.',
    image: 'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 18,
    rating: 4.8,
    reviews: 543,
    barcode: 'ELE005'
  },
  {
    id: '6',
    name: 'Gaming Mechanical Keyboard',
    price: 149,
    category: 'Electronics',
    description: 'RGB backlit mechanical keyboard with Cherry MX switches for gaming.',
    image: 'https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 45,
    rating: 4.5,
    reviews: 234,
    barcode: 'ELE006'
  },

  // Clothing
  {
    id: '7',
    name: 'Premium Cotton T-Shirt',
    price: 29,
    category: 'Clothing',
    description: 'Soft, breathable cotton t-shirt in various colors and sizes.',
    image: 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 120,
    rating: 4.4,
    reviews: 789,
    barcode: 'CLO001'
  },
  {
    id: '8',
    name: 'Designer Slim Fit Jeans',
    price: 89,
    category: 'Clothing',
    description: 'Premium denim jeans with modern slim fit and comfortable stretch.',
    image: 'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 65,
    rating: 4.6,
    reviews: 432,
    barcode: 'CLO002'
  },
  {
    id: '9',
    name: 'Leather Jacket',
    price: 199,
    category: 'Clothing',
    description: 'Genuine leather jacket with classic design and premium craftsmanship.',
    image: 'https://images.pexels.com/photos/1124465/pexels-photo-1124465.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 28,
    rating: 4.7,
    reviews: 156,
    barcode: 'CLO003'
  },
  {
    id: '10',
    name: 'Running Sneakers',
    price: 129,
    category: 'Clothing',
    description: 'Lightweight running shoes with advanced cushioning and breathable mesh.',
    image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 85,
    rating: 4.5,
    reviews: 623,
    barcode: 'CLO004'
  },
  {
    id: '11',
    name: 'Wool Sweater',
    price: 79,
    category: 'Clothing',
    description: 'Cozy wool sweater perfect for cold weather, available in multiple colors.',
    image: 'https://images.pexels.com/photos/1030945/pexels-photo-1030945.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 42,
    rating: 4.3,
    reviews: 298,
    barcode: 'CLO005'
  },
  {
    id: '12',
    name: 'Business Suit',
    price: 299,
    category: 'Clothing',
    description: 'Professional business suit with tailored fit and premium fabric.',
    image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 22,
    rating: 4.8,
    reviews: 187,
    barcode: 'CLO006'
  },

  // Home
  {
    id: '13',
    name: 'Smart Thermostat',
    price: 249,
    category: 'Home',
    description: 'WiFi-enabled smart thermostat with energy-saving features and app control.',
    image: 'https://images.pexels.com/photos/1187079/pexels-photo-1187079.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 35,
    rating: 4.6,
    reviews: 445,
    barcode: 'HOM001'
  },
  {
    id: '14',
    name: 'LED Desk Lamp',
    price: 59,
    category: 'Home',
    description: 'Adjustable LED desk lamp with multiple brightness levels and USB charging port.',
    image: 'https://images.pexels.com/photos/1187079/pexels-photo-1187079.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 78,
    rating: 4.4,
    reviews: 321,
    barcode: 'HOM002'
  },
  {
    id: '15',
    name: 'Air Purifier',
    price: 199,
    category: 'Home',
    description: 'HEPA air purifier removes 99.97% of airborne particles and allergens.',
    image: 'https://images.pexels.com/photos/4239091/pexels-photo-4239091.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 26,
    rating: 4.7,
    reviews: 567,
    barcode: 'HOM003'
  },
  {
    id: '16',
    name: 'Robot Vacuum',
    price: 349,
    category: 'Home',
    description: 'Smart robot vacuum with mapping technology and app control.',
    image: 'https://images.pexels.com/photos/4239013/pexels-photo-4239013.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 19,
    rating: 4.5,
    reviews: 389,
    barcode: 'HOM004'
  },
  {
    id: '17',
    name: 'Kitchen Knife Set',
    price: 89,
    category: 'Home',
    description: 'Professional kitchen knife set with wooden block and sharpening steel.',
    image: 'https://images.pexels.com/photos/1126384/pexels-photo-1126384.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 54,
    rating: 4.6,
    reviews: 234,
    barcode: 'HOM005'
  },
  {
    id: '18',
    name: 'Decorative Throw Pillows',
    price: 39,
    category: 'Home',
    description: 'Set of 2 decorative throw pillows with premium fabric covers.',
    image: 'https://images.pexels.com/photos/1571458/pexels-photo-1571458.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 96,
    rating: 4.3,
    reviews: 178,
    barcode: 'HOM006'
  },

  // Garden
  {
    id: '19',
    name: 'Garden Plant Collection',
    price: 49,
    category: 'Garden',
    description: 'Assorted indoor plants perfect for home decoration and air purification.',
    image: 'https://images.pexels.com/photos/1084199/pexels-photo-1084199.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 67,
    rating: 4.5,
    reviews: 345,
    barcode: 'GAR001'
  },
  {
    id: '20',
    name: 'Garden Tool Set',
    price: 79,
    category: 'Garden',
    description: 'Complete garden tool set with shovel, rake, pruners, and carrying bag.',
    image: 'https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 43,
    rating: 4.4,
    reviews: 267,
    barcode: 'GAR002'
  },
  {
    id: '21',
    name: 'Outdoor Planters',
    price: 129,
    category: 'Garden',
    description: 'Set of 3 weather-resistant outdoor planters in different sizes.',
    image: 'https://images.pexels.com/photos/1005058/pexels-photo-1005058.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 31,
    rating: 4.6,
    reviews: 189,
    barcode: 'GAR003'
  },
  {
    id: '22',
    name: 'Garden Hose 50ft',
    price: 45,
    category: 'Garden',
    description: 'Durable 50-foot garden hose with spray nozzle and quick-connect fittings.',
    image: 'https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 58,
    rating: 4.3,
    reviews: 156,
    barcode: 'GAR004'
  },

  // Books
  {
    id: '23',
    name: 'JavaScript Complete Guide',
    price: 39,
    category: 'Books',
    description: 'Comprehensive guide to modern JavaScript programming with practical examples.',
    image: 'https://images.pexels.com/photos/159866/books-book-pages-read-literature-159866.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 89,
    rating: 4.7,
    reviews: 456,
    barcode: 'BOO001'
  },
  {
    id: '24',
    name: 'Design Thinking Handbook',
    price: 29,
    category: 'Books',
    description: 'Learn design thinking principles and methodologies for innovation.',
    image: 'https://images.pexels.com/photos/46274/pexels-photo-46274.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 76,
    rating: 4.5,
    reviews: 234,
    barcode: 'BOO002'
  },
  {
    id: '25',
    name: 'Business Strategy Essentials',
    price: 45,
    category: 'Books',
    description: 'Essential strategies for business growth and competitive advantage.',
    image: 'https://images.pexels.com/photos/1290141/pexels-photo-1290141.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 52,
    rating: 4.6,
    reviews: 189,
    barcode: 'BOO003'
  },
  {
    id: '26',
    name: 'Photography Masterclass',
    price: 35,
    category: 'Books',
    description: 'Master the art of photography with professional techniques and tips.',
    image: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 64,
    rating: 4.4,
    reviews: 298,
    barcode: 'BOO004'
  },

  // Furniture
  {
    id: '27',
    name: 'Modern Coffee Table',
    price: 299,
    category: 'Furniture',
    description: 'Sleek modern coffee table with glass top and wooden legs.',
    image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 15,
    rating: 4.6,
    reviews: 123,
    barcode: 'FUR001'
  },
  {
    id: '28',
    name: 'Ergonomic Office Chair',
    price: 249,
    category: 'Furniture',
    description: 'Comfortable ergonomic office chair with lumbar support and adjustable height.',
    image: 'https://images.pexels.com/photos/1957477/pexels-photo-1957477.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 28,
    rating: 4.7,
    reviews: 267,
    barcode: 'FUR002'
  },
  {
    id: '29',
    name: 'Dining Table Set',
    price: 599,
    category: 'Furniture',
    description: '6-person dining table set with matching chairs in oak finish.',
    image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 12,
    rating: 4.8,
    reviews: 89,
    barcode: 'FUR003'
  },
  {
    id: '30',
    name: '5-Tier Bookshelf',
    price: 149,
    category: 'Furniture',
    description: 'Spacious 5-tier bookshelf perfect for books, decor, and storage.',
    image: 'https://images.pexels.com/photos/1957477/pexels-photo-1957477.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 34,
    rating: 4.5,
    reviews: 156,
    barcode: 'FUR004'
  },

  // Jewellery
  {
    id: '31',
    name: 'Diamond Engagement Ring',
    price: 1299,
    category: 'Jewellery',
    description: '1-carat diamond engagement ring in 14k white gold setting.',
    image: 'https://images.pexels.com/photos/1232931/pexels-photo-1232931.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 8,
    rating: 4.9,
    reviews: 67,
    barcode: 'JEW001'
  },
  {
    id: '32',
    name: 'Gold Chain Necklace',
    price: 399,
    category: 'Jewellery',
    description: '18k gold chain necklace with elegant design and secure clasp.',
    image: 'https://images.pexels.com/photos/1232931/pexels-photo-1232931.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 23,
    rating: 4.7,
    reviews: 134,
    barcode: 'JEW002'
  },
  {
    id: '33',
    name: 'Silver Bracelet',
    price: 89,
    category: 'Jewellery',
    description: 'Sterling silver bracelet with intricate pattern and adjustable size.',
    image: 'https://images.pexels.com/photos/1232931/pexels-photo-1232931.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 45,
    rating: 4.5,
    reviews: 189,
    barcode: 'JEW003'
  },
  {
    id: '34',
    name: 'Pearl Earrings',
    price: 149,
    category: 'Jewellery',
    description: 'Elegant freshwater pearl earrings with sterling silver posts.',
    image: 'https://images.pexels.com/photos/1232931/pexels-photo-1232931.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 36,
    rating: 4.6,
    reviews: 98,
    barcode: 'JEW004'
  },

  // Food
  {
    id: '35',
    name: 'Organic Honey',
    price: 19,
    category: 'Food',
    description: 'Pure organic honey from local beekeepers, 16oz jar.',
    image: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 87,
    rating: 4.8,
    reviews: 234,
    barcode: 'FOO001',
    expiryDate: '2025-12-31'
  },
  {
    id: '36',
    name: 'Premium Coffee Beans',
    price: 24,
    category: 'Food',
    description: 'Single-origin arabica coffee beans, medium roast, 1lb bag.',
    image: 'https://images.pexels.com/photos/1695052/pexels-photo-1695052.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 156,
    rating: 4.7,
    reviews: 456,
    barcode: 'FOO002',
    expiryDate: '2025-06-30'
  },
  {
    id: '37',
    name: 'Extra Virgin Olive Oil',
    price: 29,
    category: 'Food',
    description: 'Cold-pressed extra virgin olive oil from Mediterranean olives, 500ml.',
    image: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 73,
    rating: 4.6,
    reviews: 189,
    barcode: 'FOO003',
    expiryDate: '2026-03-15'
  },
  {
    id: '38',
    name: 'Artisan Chocolate Box',
    price: 39,
    category: 'Food',
    description: 'Handcrafted chocolate collection with 12 unique flavors.',
    image: 'https://images.pexels.com/photos/918327/pexels-photo-918327.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 42,
    rating: 4.9,
    reviews: 167,
    barcode: 'FOO004',
    expiryDate: '2025-08-20'
  },

  // Stationery
  {
    id: '39',
    name: 'Premium Notebook Set',
    price: 25,
    category: 'Stationery',
    description: 'Set of 3 hardcover notebooks with dotted pages, perfect for journaling.',
    image: 'https://images.pexels.com/photos/159866/books-book-pages-read-literature-159866.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 89,
    rating: 4.5,
    reviews: 234,
    barcode: 'STA001'
  },
  {
    id: '40',
    name: 'Professional Pen Set',
    price: 49,
    category: 'Stationery',
    description: 'Luxury pen set with fountain pen, ballpoint, and pencil in gift box.',
    image: 'https://images.pexels.com/photos/159866/books-book-pages-read-literature-159866.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 34,
    rating: 4.7,
    reviews: 123,
    barcode: 'STA002'
  },
  {
    id: '41',
    name: 'Art Supply Kit',
    price: 79,
    category: 'Stationery',
    description: 'Complete art supply kit with pencils, markers, paints, and brushes.',
    image: 'https://images.pexels.com/photos/159866/books-book-pages-read-literature-159866.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 56,
    rating: 4.6,
    reviews: 189,
    barcode: 'STA003'
  },
  {
    id: '42',
    name: 'Desk Organizer',
    price: 35,
    category: 'Stationery',
    description: 'Bamboo desk organizer with multiple compartments for office supplies.',
    image: 'https://images.pexels.com/photos/159866/books-book-pages-read-literature-159866.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 67,
    rating: 4.4,
    reviews: 156,
    barcode: 'STA004'
  },

  // Sports
  {
    id: '43',
    name: 'Yoga Mat Premium',
    price: 59,
    category: 'Sports',
    description: 'Non-slip yoga mat with extra cushioning and carrying strap.',
    image: 'https://images.pexels.com/photos/3822864/pexels-photo-3822864.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 78,
    rating: 4.6,
    reviews: 345,
    barcode: 'SPO001'
  },
  {
    id: '44',
    name: 'Adjustable Dumbbell Set',
    price: 199,
    category: 'Sports',
    description: 'Adjustable dumbbell set with weight plates, 5-50 lbs per dumbbell.',
    image: 'https://images.pexels.com/photos/3822864/pexels-photo-3822864.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 23,
    rating: 4.7,
    reviews: 234,
    barcode: 'SPO002'
  },
  {
    id: '45',
    name: 'Professional Basketball',
    price: 29,
    category: 'Sports',
    description: 'Official size basketball with premium leather construction.',
    image: 'https://images.pexels.com/photos/3822864/pexels-photo-3822864.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 45,
    rating: 4.5,
    reviews: 167,
    barcode: 'SPO003'
  },
  {
    id: '46',
    name: 'Fitness Tracker Watch',
    price: 149,
    category: 'Sports',
    description: 'Smart fitness tracker with heart rate monitor and GPS.',
    image: 'https://images.pexels.com/photos/3822864/pexels-photo-3822864.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 67,
    rating: 4.4,
    reviews: 289,
    barcode: 'SPO004'
  },

  // Beauty
  {
    id: '47',
    name: 'Skincare Routine Set',
    price: 89,
    category: 'Beauty',
    description: 'Complete skincare set with cleanser, toner, serum, and moisturizer.',
    image: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 54,
    rating: 4.7,
    reviews: 456,
    barcode: 'BEA001'
  },
  {
    id: '48',
    name: 'Professional Hair Dryer',
    price: 129,
    category: 'Beauty',
    description: 'Ionic hair dryer with multiple heat settings and diffuser attachment.',
    image: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 32,
    rating: 4.5,
    reviews: 234,
    barcode: 'BEA002'
  },
  {
    id: '49',
    name: 'Makeup Brush Set',
    price: 45,
    category: 'Beauty',
    description: 'Professional makeup brush set with 12 brushes and carrying case.',
    image: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 78,
    rating: 4.6,
    reviews: 189,
    barcode: 'BEA003'
  },
  {
    id: '50',
    name: 'Electric Toothbrush',
    price: 79,
    category: 'Beauty',
    description: 'Rechargeable electric toothbrush with multiple cleaning modes.',
    image: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 43,
    rating: 4.4,
    reviews: 267,
    barcode: 'BEA004'
  },

  // Toys
  {
    id: '51',
    name: 'Board Game Collection',
    price: 49,
    category: 'Toys',
    description: 'Classic board game collection including Monopoly, Scrabble, and Chess.',
    image: 'https://images.pexels.com/photos/163064/play-stone-network-networked-interactive-163064.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 67,
    rating: 4.6,
    reviews: 234,
    barcode: 'TOY001'
  },
  {
    id: '52',
    name: 'LEGO Architecture Set',
    price: 89,
    category: 'Toys',
    description: 'LEGO Architecture set featuring famous landmarks, 1000+ pieces.',
    image: 'https://images.pexels.com/photos/163064/play-stone-network-networked-interactive-163064.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 34,
    rating: 4.8,
    reviews: 156,
    barcode: 'TOY002'
  },
  {
    id: '53',
    name: 'RC Drone with Camera',
    price: 199,
    category: 'Toys',
    description: 'Remote control drone with 4K camera and GPS return-to-home feature.',
    image: 'https://images.pexels.com/photos/163064/play-stone-network-networked-interactive-163064.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 23,
    rating: 4.5,
    reviews: 189,
    barcode: 'TOY003'
  },
  {
    id: '54',
    name: '1000-Piece Puzzle',
    price: 19,
    category: 'Toys',
    description: 'Beautiful landscape puzzle with 1000 pieces, perfect for family time.',
    image: 'https://images.pexels.com/photos/163064/play-stone-network-networked-interactive-163064.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 89,
    rating: 4.4,
    reviews: 123,
    barcode: 'TOY004'
  },

  // Automotive
  {
    id: '55',
    name: 'Car Phone Mount',
    price: 25,
    category: 'Automotive',
    description: 'Universal car phone mount with 360-degree rotation and secure grip.',
    image: 'https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 156,
    rating: 4.3,
    reviews: 456,
    barcode: 'AUT001'
  },
  {
    id: '56',
    name: 'Car Emergency Kit',
    price: 79,
    category: 'Automotive',
    description: 'Complete car emergency kit with jumper cables, tools, and first aid.',
    image: 'https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 43,
    rating: 4.6,
    reviews: 234,
    barcode: 'AUT002'
  },
  {
    id: '57',
    name: 'Dash Cam HD',
    price: 129,
    category: 'Automotive',
    description: 'HD dashboard camera with night vision and loop recording.',
    image: 'https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 67,
    rating: 4.5,
    reviews: 189,
    barcode: 'AUT003'
  },
  {
    id: '58',
    name: 'Car Seat Covers',
    price: 59,
    category: 'Automotive',
    description: 'Universal car seat covers with waterproof material and easy installation.',
    image: 'https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 78,
    rating: 4.4,
    reviews: 167,
    barcode: 'AUT004'
  },

  // Health
  {
    id: '59',
    name: 'Digital Blood Pressure Monitor',
    price: 49,
    category: 'Health',
    description: 'Automatic digital blood pressure monitor with large display and memory.',
    image: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 45,
    rating: 4.5,
    reviews: 234,
    barcode: 'HEA001'
  },
  {
    id: '60',
    name: 'Vitamin D3 Supplements',
    price: 19,
    category: 'Health',
    description: 'High-potency Vitamin D3 supplements, 90 capsules per bottle.',
    image: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 123,
    rating: 4.6,
    reviews: 345,
    barcode: 'HEA002',
    expiryDate: '2026-12-31'
  },
  {
    id: '61',
    name: 'Digital Thermometer',
    price: 15,
    category: 'Health',
    description: 'Fast and accurate digital thermometer with fever alarm.',
    image: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 89,
    rating: 4.4,
    reviews: 189,
    barcode: 'HEA003'
  },
  {
    id: '62',
    name: 'First Aid Kit',
    price: 35,
    category: 'Health',
    description: 'Comprehensive first aid kit with bandages, antiseptics, and medical supplies.',
    image: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 67,
    rating: 4.7,
    reviews: 156,
    barcode: 'HEA004'
  },

  // Music
  {
    id: '63',
    name: 'Acoustic Guitar',
    price: 199,
    category: 'Music',
    description: 'Full-size acoustic guitar with steel strings and carrying case.',
    image: 'https://images.pexels.com/photos/1407322/pexels-photo-1407322.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 23,
    rating: 4.6,
    reviews: 123,
    barcode: 'MUS001'
  },
  {
    id: '64',
    name: 'Digital Piano Keyboard',
    price: 299,
    category: 'Music',
    description: '88-key digital piano with weighted keys and multiple instrument sounds.',
    image: 'https://images.pexels.com/photos/1407322/pexels-photo-1407322.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 15,
    rating: 4.7,
    reviews: 89,
    barcode: 'MUS002'
  },
  {
    id: '65',
    name: 'Bluetooth Speaker',
    price: 79,
    category: 'Music',
    description: 'Portable Bluetooth speaker with 360-degree sound and waterproof design.',
    image: 'https://images.pexels.com/photos/1407322/pexels-photo-1407322.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 56,
    rating: 4.5,
    reviews: 234,
    barcode: 'MUS003'
  },
  {
    id: '66',
    name: 'Drum Set for Kids',
    price: 149,
    category: 'Music',
    description: 'Complete drum set designed for children with adjustable height.',
    image: 'https://images.pexels.com/photos/1407322/pexels-photo-1407322.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 34,
    rating: 4.4,
    reviews: 167,
    barcode: 'MUS004'
  },

  // Pet Supplies
  {
    id: '67',
    name: 'Premium Dog Food',
    price: 45,
    category: 'Pet Supplies',
    description: 'High-quality dry dog food with real chicken and vegetables, 15lb bag.',
    image: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 78,
    rating: 4.7,
    reviews: 345,
    barcode: 'PET001',
    expiryDate: '2025-09-30'
  },
  {
    id: '68',
    name: 'Cat Scratching Post',
    price: 39,
    category: 'Pet Supplies',
    description: 'Tall cat scratching post with sisal rope and hanging toys.',
    image: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 45,
    rating: 4.5,
    reviews: 189,
    barcode: 'PET002'
  },
  {
    id: '69',
    name: 'Pet Carrier Bag',
    price: 59,
    category: 'Pet Supplies',
    description: 'Comfortable pet carrier bag with mesh windows and shoulder strap.',
    image: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 32,
    rating: 4.6,
    reviews: 123,
    barcode: 'PET003'
  },
  {
    id: '70',
    name: 'Automatic Pet Feeder',
    price: 89,
    category: 'Pet Supplies',
    description: 'Programmable automatic pet feeder with portion control and timer.',
    image: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 23,
    rating: 4.4,
    reviews: 156,
    barcode: 'PET004'
  },

  // Office Supplies
  {
    id: '71',
    name: 'Standing Desk Converter',
    price: 199,
    category: 'Office Supplies',
    description: 'Adjustable standing desk converter with keyboard tray and monitor stand.',
    image: 'https://images.pexels.com/photos/159866/books-book-pages-read-literature-159866.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 34,
    rating: 4.6,
    reviews: 189,
    barcode: 'OFF001'
  },
  {
    id: '72',
    name: 'Wireless Mouse and Keyboard',
    price: 59,
    category: 'Office Supplies',
    description: 'Ergonomic wireless mouse and keyboard combo with long battery life.',
    image: 'https://images.pexels.com/photos/159866/books-book-pages-read-literature-159866.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 67,
    rating: 4.5,
    reviews: 234,
    barcode: 'OFF002'
  },
  {
    id: '73',
    name: 'Document Shredder',
    price: 89,
    category: 'Office Supplies',
    description: 'Cross-cut document shredder with 6-sheet capacity and safety features.',
    image: 'https://images.pexels.com/photos/159866/books-book-pages-read-literature-159866.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 23,
    rating: 4.4,
    reviews: 123,
    barcode: 'OFF003'
  },
  {
    id: '74',
    name: 'Office Chair Mat',
    price: 45,
    category: 'Office Supplies',
    description: 'Durable office chair mat for carpet protection and smooth rolling.',
    image: 'https://images.pexels.com/photos/159866/books-book-pages-read-literature-159866.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 56,
    rating: 4.3,
    reviews: 167,
    barcode: 'OFF004'
  },

  // Baby & Kids
  {
    id: '75',
    name: 'Baby Stroller',
    price: 249,
    category: 'Baby & Kids',
    description: 'Lightweight baby stroller with one-hand fold and adjustable canopy.',
    image: 'https://images.pexels.com/photos/1148998/pexels-photo-1148998.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 18,
    rating: 4.7,
    reviews: 156,
    barcode: 'BAB001'
  },
  {
    id: '76',
    name: 'Baby Monitor with Camera',
    price: 129,
    category: 'Baby & Kids',
    description: 'Digital baby monitor with HD camera, night vision, and smartphone app.',
    image: 'https://images.pexels.com/photos/1148998/pexels-photo-1148998.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 34,
    rating: 4.6,
    reviews: 234,
    barcode: 'BAB002'
  },
  {
    id: '77',
    name: 'Kids Educational Tablet',
    price: 99,
    category: 'Baby & Kids',
    description: 'Educational tablet for kids with learning apps and parental controls.',
    image: 'https://images.pexels.com/photos/1148998/pexels-photo-1148998.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 45,
    rating: 4.5,
    reviews: 189,
    barcode: 'BAB003'
  },
  {
    id: '78',
    name: 'Baby High Chair',
    price: 89,
    category: 'Baby & Kids',
    description: 'Adjustable baby high chair with safety harness and removable tray.',
    image: 'https://images.pexels.com/photos/1148998/pexels-photo-1148998.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 27,
    rating: 4.4,
    reviews: 123,
    barcode: 'BAB004'
  },

  // Travel
  {
    id: '79',
    name: 'Rolling Luggage Set',
    price: 199,
    category: 'Travel',
    description: '3-piece rolling luggage set with TSA locks and expandable compartments.',
    image: 'https://images.pexels.com/photos/1008155/pexels-photo-1008155.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 23,
    rating: 4.6,
    reviews: 167,
    barcode: 'TRA001'
  },
  {
    id: '80',
    name: 'Travel Pillow Memory Foam',
    price: 29,
    category: 'Travel',
    description: 'Ergonomic memory foam travel pillow with washable cover.',
    image: 'https://images.pexels.com/photos/1008155/pexels-photo-1008155.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 78,
    rating: 4.5,
    reviews: 234,
    barcode: 'TRA002'
  },
  {
    id: '81',
    name: 'Portable Charger Power Bank',
    price: 39,
    category: 'Travel',
    description: 'High-capacity portable charger with fast charging and multiple ports.',
    image: 'https://images.pexels.com/photos/1008155/pexels-photo-1008155.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 89,
    rating: 4.4,
    reviews: 345,
    barcode: 'TRA003'
  },
  {
    id: '82',
    name: 'Travel Organizer Cubes',
    price: 25,
    category: 'Travel',
    description: 'Set of 4 packing cubes for organized travel and space saving.',
    image: 'https://images.pexels.com/photos/1008155/pexels-photo-1008155.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 67,
    rating: 4.3,
    reviews: 189,
    barcode: 'TRA004'
  },

  // Outdoor
  {
    id: '83',
    name: 'Camping Tent 4-Person',
    price: 149,
    category: 'Outdoor',
    description: 'Waterproof 4-person camping tent with easy setup and ventilation.',
    image: 'https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 34,
    rating: 4.6,
    reviews: 156,
    barcode: 'OUT001'
  },
  {
    id: '84',
    name: 'Hiking Backpack 40L',
    price: 89,
    category: 'Outdoor',
    description: 'Durable hiking backpack with multiple compartments and hydration system.',
    image: 'https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 45,
    rating: 4.5,
    reviews: 234,
    barcode: 'OUT002'
  },
  {
    id: '85',
    name: 'Portable Camping Stove',
    price: 59,
    category: 'Outdoor',
    description: 'Compact camping stove with wind shield and carrying case.',
    image: 'https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 56,
    rating: 4.4,
    reviews: 189,
    barcode: 'OUT003'
  },
  {
    id: '86',
    name: 'LED Camping Lantern',
    price: 25,
    category: 'Outdoor',
    description: 'Rechargeable LED camping lantern with multiple brightness settings.',
    image: 'https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 78,
    rating: 4.3,
    reviews: 123,
    barcode: 'OUT004'
  },

  // Photography
  {
    id: '87',
    name: 'DSLR Camera Kit',
    price: 599,
    category: 'Photography',
    description: 'Professional DSLR camera with 18-55mm lens and camera bag.',
    image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 15,
    rating: 4.8,
    reviews: 89,
    barcode: 'PHO001'
  },
  {
    id: '88',
    name: 'Camera Tripod Professional',
    price: 79,
    category: 'Photography',
    description: 'Adjustable camera tripod with ball head and quick-release plate.',
    image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 43,
    rating: 4.6,
    reviews: 167,
    barcode: 'PHO002'
  },
  {
    id: '89',
    name: 'Camera Lens 50mm',
    price: 299,
    category: 'Photography',
    description: 'Prime 50mm lens with wide aperture for portrait photography.',
    image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 23,
    rating: 4.7,
    reviews: 123,
    barcode: 'PHO003'
  },
  {
    id: '90',
    name: 'Camera Flash External',
    price: 129,
    category: 'Photography',
    description: 'External camera flash with TTL metering and swivel head.',
    image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 34,
    rating: 4.5,
    reviews: 156,
    barcode: 'PHO004'
  },

  // Gaming
  {
    id: '91',
    name: 'Gaming Console',
    price: 499,
    category: 'Gaming',
    description: 'Latest generation gaming console with 4K gaming and wireless controller.',
    image: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 12,
    rating: 4.9,
    reviews: 234,
    barcode: 'GAM001'
  },
  {
    id: '92',
    name: 'Gaming Headset',
    price: 89,
    category: 'Gaming',
    description: 'Wireless gaming headset with surround sound and noise cancellation.',
    image: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 56,
    rating: 4.6,
    reviews: 345,
    barcode: 'GAM002'
  },
  {
    id: '93',
    name: 'Gaming Mouse RGB',
    price: 59,
    category: 'Gaming',
    description: 'High-precision gaming mouse with RGB lighting and programmable buttons.',
    image: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 78,
    rating: 4.5,
    reviews: 189,
    barcode: 'GAM003'
  },
  {
    id: '94',
    name: 'Gaming Chair Ergonomic',
    price: 199,
    category: 'Gaming',
    description: 'Ergonomic gaming chair with lumbar support and adjustable armrests.',
    image: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 23,
    rating: 4.4,
    reviews: 167,
    barcode: 'GAM004'
  },

  // Appliances
  {
    id: '95',
    name: 'Coffee Maker Programmable',
    price: 89,
    category: 'Appliances',
    description: 'Programmable coffee maker with thermal carafe and auto-brew timer.',
    image: 'https://images.pexels.com/photos/4226796/pexels-photo-4226796.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 45,
    rating: 4.5,
    reviews: 234,
    barcode: 'APP001'
  },
  {
    id: '96',
    name: 'Blender High-Speed',
    price: 129,
    category: 'Appliances',
    description: 'High-speed blender with multiple settings for smoothies and food prep.',
    image: 'https://images.pexels.com/photos/4226796/pexels-photo-4226796.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 34,
    rating: 4.6,
    reviews: 189,
    barcode: 'APP002'
  },
  {
    id: '97',
    name: 'Air Fryer Digital',
    price: 99,
    category: 'Appliances',
    description: 'Digital air fryer with preset cooking programs and easy cleanup.',
    image: 'https://images.pexels.com/photos/4226796/pexels-photo-4226796.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 56,
    rating: 4.7,
    reviews: 345,
    barcode: 'APP003'
  },
  {
    id: '98',
    name: 'Microwave Oven',
    price: 149,
    category: 'Appliances',
    description: 'Countertop microwave oven with sensor cooking and defrost functions.',
    image: 'https://images.pexels.com/photos/4226796/pexels-photo-4226796.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 28,
    rating: 4.4,
    reviews: 156,
    barcode: 'APP004'
  },

  // Crafts & Hobbies
  {
    id: '99',
    name: 'Sewing Machine',
    price: 199,
    category: 'Crafts & Hobbies',
    description: 'Computerized sewing machine with built-in stitches and automatic threading.',
    image: 'https://images.pexels.com/photos/3738673/pexels-photo-3738673.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 23,
    rating: 4.6,
    reviews: 123,
    barcode: 'CRA001'
  },
  {
    id: '100',
    name: 'Knitting Kit Complete',
    price: 45,
    category: 'Crafts & Hobbies',
    description: 'Complete knitting kit with needles, yarn, and pattern book.',
    image: 'https://images.pexels.com/photos/3738673/pexels-photo-3738673.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 67,
    rating: 4.5,
    reviews: 189,
    barcode: 'CRA002'
  },
  {
    id: '101',
    name: 'Painting Set Acrylic',
    price: 59,
    category: 'Crafts & Hobbies',
    description: 'Professional acrylic painting set with brushes, paints, and canvas.',
    image: 'https://images.pexels.com/photos/3738673/pexels-photo-3738673.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 45,
    rating: 4.4,
    reviews: 156,
    barcode: 'CRA003'
  },
  {
    id: '102',
    name: 'Scrapbooking Kit',
    price: 35,
    category: 'Crafts & Hobbies',
    description: 'Scrapbooking kit with papers, stickers, and decorative elements.',
    image: 'https://images.pexels.com/photos/3738673/pexels-photo-3738673.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 78,
    rating: 4.3,
    reviews: 134,
    barcode: 'CRA004'
  },

  // Tools & Hardware
  {
    id: '103',
    name: 'Cordless Drill Set',
    price: 89,
    category: 'Tools & Hardware',
    description: 'Cordless drill with battery, charger, and drill bit set.',
    image: 'https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 34,
    rating: 4.6,
    reviews: 234,
    barcode: 'TOO001'
  },
  {
    id: '104',
    name: 'Tool Box with Tools',
    price: 129,
    category: 'Tools & Hardware',
    description: 'Complete tool box with essential hand tools and organizers.',
    image: 'https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 23,
    rating: 4.5,
    reviews: 167,
    barcode: 'TOO002'
  },
  {
    id: '105',
    name: 'Socket Wrench Set',
    price: 59,
    category: 'Tools & Hardware',
    description: 'Professional socket wrench set with metric and standard sizes.',
    image: 'https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 45,
    rating: 4.4,
    reviews: 189,
    barcode: 'TOO003'
  },
  {
    id: '106',
    name: 'Level and Measuring Tools',
    price: 39,
    category: 'Tools & Hardware',
    description: 'Set of measuring tools including level, tape measure, and square.',
    image: 'https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 67,
    rating: 4.3,
    reviews: 123,
    barcode: 'TOO004'
  },

  // Watches & Accessories
  {
    id: '107',
    name: 'Smartwatch Fitness',
    price: 199,
    category: 'Watches & Accessories',
    description: 'Fitness smartwatch with heart rate monitor and GPS tracking.',
    image: 'https://images.pexels.com/photos/1232931/pexels-photo-1232931.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 45,
    rating: 4.6,
    reviews: 345,
    barcode: 'WAT001'
  },
  {
    id: '108',
    name: 'Classic Leather Watch',
    price: 149,
    category: 'Watches & Accessories',
    description: 'Classic analog watch with genuine leather strap and water resistance.',
    image: 'https://images.pexels.com/photos/1232931/pexels-photo-1232931.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 34,
    rating: 4.5,
    reviews: 189,
    barcode: 'WAT002'
  },
  {
    id: '109',
    name: 'Watch Band Collection',
    price: 29,
    category: 'Watches & Accessories',
    description: 'Set of 3 interchangeable watch bands in different colors and materials.',
    image: 'https://images.pexels.com/photos/1232931/pexels-photo-1232931.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 78,
    rating: 4.4,
    reviews: 156,
    barcode: 'WAT003'
  },
  {
    id: '110',
    name: 'Watch Winder Box',
    price: 89,
    category: 'Watches & Accessories',
    description: 'Automatic watch winder box for 4 watches with quiet motor.',
    image: 'https://images.pexels.com/photos/1232931/pexels-photo-1232931.jpeg?auto=compress&cs=tinysrgb&w=600',
    stock: 23,
    rating: 4.3,
    reviews: 89,
    barcode: 'WAT004'
  }
];

export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('products');
    return saved ? JSON.parse(saved) : initialProducts;
  });

  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...productData,
      id: Date.now().toString(),
    };
    setProducts(prev => [...prev, newProduct]);
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(prev =>
      prev.map(product =>
        product.id === id ? { ...product, ...updates } : product
      )
    );
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(product => product.id !== id));
  };

  const updateProductStock = (id: string, newStock: number) => {
    updateProduct(id, { stock: newStock });
  };

  const getEffectivePrice = (product: Product): number => {
    if (product.discount && product.discount > 0) {
      return product.price * (1 - product.discount / 100);
    }
    return product.offerPrice || product.price;
  };

  const getAllCategories = (): string[] => {
    return Array.from(new Set(products.map(p => p.category))).sort();
  };

  const value = {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    updateProductStock,
    getEffectivePrice,
    getAllCategories,
  };

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
};