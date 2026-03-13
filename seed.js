import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';
import User from './models/User.js';

dotenv.config();

const products = [
  {
    title: 'Apple iPhone 15 Pro Max',
    description: 'The most powerful iPhone ever with titanium design, A17 Pro chip, and 48MP camera system. Features ProMotion OLED display and all-day battery life.',
    price: 1199.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=300&fit=crop',
    stock: 50,
    rating: 4.9,
    numReviews: 2847,
  },
  {
    title: 'Sony WH-1000XM5 Headphones',
    description: 'Industry-leading noise canceling with two processors and eight microphones. 30-hour battery life with quick charge. Crystal clear hands-free calling.',
    price: 349.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
    stock: 120,
    rating: 4.8,
    numReviews: 1523,
  },
  {
    title: 'MacBook Air M3',
    description: 'Supercharged by M3 chip. Up to 18 hours battery, 15.3-inch Liquid Retina display, 1080p FaceTime HD camera, and MagSafe charging.',
    price: 1299.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop',
    stock: 30,
    rating: 4.9,
    numReviews: 876,
  },
  {
    title: 'Nike Air Max 270',
    description: 'The Nike Air Max 270 delivers a bold look inspired by iconic Air Max silhouettes. Features the largest heel Air unit yet for a super-soft ride.',
    price: 150.00,
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop',
    stock: 200,
    rating: 4.6,
    numReviews: 3211,
  },
  {
    title: 'Levi\'s 501 Original Jeans',
    description: 'The original straight fit jeans since 1873. Made with 100% cotton denim, button fly, and five pockets. A wardrobe essential for every generation.',
    price: 59.99,
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=300&fit=crop',
    stock: 350,
    rating: 4.5,
    numReviews: 5672,
  },
  {
    title: 'The Psychology of Money',
    description: 'Timeless lessons on wealth, greed, and happiness by Morgan Housel. 19 short stories exploring the strange ways people think about money.',
    price: 16.99,
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=400&h=300&fit=crop',
    stock: 500,
    rating: 4.8,
    numReviews: 12045,
  },
  {
    title: 'Atomic Habits',
    description: 'An Easy & Proven Way to Build Good Habits & Break Bad Ones by James Clear. The #1 New York Times bestseller about tiny changes that deliver remarkable results.',
    price: 14.99,
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=300&fit=crop',
    stock: 450,
    rating: 4.9,
    numReviews: 28765,
  },
  {
    title: 'Dyson V15 Detect Vacuum',
    description: 'Laser reveals invisible dust. Acoustic piezo sensor counts and sizes particles. Intelligent optimization automatically adapts suction power.',
    price: 749.99,
    category: 'Home & Garden',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
    stock: 75,
    rating: 4.7,
    numReviews: 934,
  },
  {
    title: 'Instant Pot Duo 7-in-1',
    description: 'Pressure cooker, slow cooker, rice cooker, steamer, sauté, yogurt maker, and warmer. 6-quart capacity, 13 one-touch programs.',
    price: 89.99,
    category: 'Home & Garden',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
    stock: 180,
    rating: 4.7,
    numReviews: 42387,
  },
  {
    title: 'Bowflex SelectTech 552 Dumbbells',
    description: 'Adjustable dumbbells replace 15 sets of weights. Select from 5 to 52.5 lbs in 2.5 lb increments. Space-saving design for home gyms.',
    price: 429.99,
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=300&fit=crop',
    stock: 90,
    rating: 4.8,
    numReviews: 7823,
  },
  {
    title: 'Peloton Bike+',
    description: 'The ultimate home cycling experience with auto-follow resistance, 24" rotating HD touchscreen, and access to thousands of live and on-demand classes.',
    price: 2495.00,
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1626265774643-f1943311a86b?w=400&h=300&fit=crop',
    stock: 25,
    rating: 4.6,
    numReviews: 3456,
  },
  {
    title: 'Charlotte Tilbury Magic Cream',
    description: 'Award-winning moisturizer with powerful anti-aging ingredients. Hyaluronic acid, peptides, and antioxidants for a youthful, glowing complexion.',
    price: 100.00,
    category: 'Beauty',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=300&fit=crop',
    stock: 300,
    rating: 4.7,
    numReviews: 8921,
  },
  {
    title: 'LEGO Technic Bugatti Chiron',
    description: 'Build an iconic supercar with 3599 pieces. Features W16 engine with moving pistons, gearbox, and 8-speed automatic transmission. Display model.',
    price: 449.99,
    category: 'Toys',
    image: 'https://images.unsplash.com/photo-1558618047-f9a2a33f41c0?w=400&h=300&fit=crop',
    stock: 60,
    rating: 4.9,
    numReviews: 2341,
  },
  {
    title: 'Samsung 65" QLED 4K Smart TV',
    description: 'Quantum dot technology for 100% color volume, Quantum HDR, 120Hz refresh rate, Gaming Hub, and Tizen OS with voice control.',
    price: 1497.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829e1?w=400&h=300&fit=crop',
    stock: 40,
    rating: 4.6,
    numReviews: 4521,
  },
  {
    title: 'Patagonia Nano Puff Jacket',
    description: 'Packable, ultralight insulated jacket with 60g PrimaLoft Gold Eco insulation. Wind and water resistant. Stuffs into its own pocket.',
    price: 279.00,
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=400&h=300&fit=crop',
    stock: 150,
    rating: 4.8,
    numReviews: 1876,
  },
  {
    title: 'Weber Spirit II E-310 Gas Grill',
    description: 'Three burner, 529 sq in cooking area, GS4 grilling system, iGrill compatible, porcelain-enameled cast-iron cooking grates.',
    price: 549.99,
    category: 'Home & Garden',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop',
    stock: 35,
    rating: 4.7,
    numReviews: 3267,
  },
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    await Product.deleteMany({});
    await User.deleteMany({});

    const createdProducts = await Product.insertMany(products);
    console.log(`✅ Seeded ${createdProducts.length} products`);

    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@shopwave.com',
      password: 'admin123',
      role: 'admin',
    });

    const regularUser = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'user123',
      role: 'user',
    });

    console.log('✅ Created admin user: admin@shopwave.com / admin123');
    console.log('✅ Created regular user: john@example.com / user123');
    console.log('🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error.message);
    process.exit(1);
  }
};

seedData();
