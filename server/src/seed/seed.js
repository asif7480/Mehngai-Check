const mongoose = require('mongoose');
const { connectDB } = require('../config/db');
const { env } = require('../config/env');
const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');
const Location = require('../models/Location');
const PriceSubmission = require('../models/PriceSubmission');

// ─── Seed Data ───────────────────────────────────────────────

const categoriesData = [
  { name: 'Grocery' },
  { name: 'Dairy' },
  { name: 'Meat' },
  { name: 'Fruits' },
  { name: 'Vegetables' },
  { name: 'Household' },
];

const productsData = [
  { name: 'Sugar', brand: 'Various', category: 'Grocery', quantity: '1', unit: 'kg' },
  { name: 'Flour (Atta)', brand: 'Various', category: 'Grocery', quantity: '1', unit: 'kg' },
  { name: 'Basmati Rice', brand: 'Guard', category: 'Grocery', quantity: '1', unit: 'kg' },
  { name: 'Cooking Oil', brand: 'Dalda', category: 'Grocery', quantity: '1', unit: 'litre' },
  { name: 'Tea', brand: 'Tapal Danedar', category: 'Grocery', quantity: '200', unit: 'g' },
  { name: 'Lentils (Daal Chana)', brand: 'Various', category: 'Grocery', quantity: '1', unit: 'kg' },
  { name: 'Milk', brand: 'Olpers', category: 'Dairy', quantity: '1', unit: 'litre' },
  { name: 'Eggs', brand: 'Farm Fresh', category: 'Dairy', quantity: '12', unit: 'pcs' },
  { name: 'Yogurt (Dahi)', brand: 'Nurpur', category: 'Dairy', quantity: '1', unit: 'kg' },
  { name: 'Chicken', brand: 'Fresh', category: 'Meat', quantity: '1', unit: 'kg' },
  { name: 'Beef', brand: 'Fresh', category: 'Meat', quantity: '1', unit: 'kg' },
  { name: 'Potatoes', brand: 'Local', category: 'Vegetables', quantity: '1', unit: 'kg' },
  { name: 'Onions', brand: 'Local', category: 'Vegetables', quantity: '1', unit: 'kg' },
  { name: 'Tomatoes', brand: 'Local', category: 'Vegetables', quantity: '1', unit: 'kg' },
  { name: 'Bananas', brand: 'Local', category: 'Fruits', quantity: '1', unit: 'dozen' },
  { name: 'Apples', brand: 'Imported', category: 'Fruits', quantity: '1', unit: 'kg' },
  { name: 'Dish Soap', brand: 'Lemon Max', category: 'Household', quantity: '475', unit: 'ml' },
];

const locationsData = [
  { city: 'Karachi', area: 'Gulshan-e-Iqbal' },
  { city: 'Karachi', area: 'North Nazimabad' },
  { city: 'Karachi', area: 'Clifton' },
  { city: 'Karachi', area: 'DHA' },
  { city: 'Karachi', area: 'Nazimabad' },
  { city: 'Lahore', area: 'Gulberg' },
  { city: 'Lahore', area: 'Johar Town' },
  { city: 'Lahore', area: 'Model Town' },
  { city: 'Islamabad', area: 'F-6' },
  { city: 'Islamabad', area: 'F-7' },
  { city: 'Islamabad', area: 'G-11' },
];

// Realistic price ranges for each product (PKR)
const priceRanges = {
  'Sugar': { min: 150, max: 210 },
  'Flour (Atta)': { min: 95, max: 140 },
  'Basmati Rice': { min: 250, max: 350 },
  'Cooking Oil': { min: 480, max: 580 },
  'Tea': { min: 280, max: 370 },
  'Lentils (Daal Chana)': { min: 280, max: 380 },
  'Milk': { min: 210, max: 280 },
  'Eggs': { min: 280, max: 380 },
  'Yogurt (Dahi)': { min: 180, max: 260 },
  'Chicken': { min: 550, max: 700 },
  'Beef': { min: 1200, max: 1600 },
  'Potatoes': { min: 80, max: 150 },
  'Onions': { min: 120, max: 200 },
  'Tomatoes': { min: 100, max: 200 },
  'Bananas': { min: 120, max: 200 },
  'Apples': { min: 300, max: 500 },
  'Dish Soap': { min: 180, max: 250 },
};

// Generate a random price within range
const randomPrice = (min, max) => {
  return Math.round((Math.random() * (max - min) + min) * 100) / 100;
};

// Generate random past date (within last 30 days)
const randomDate = () => {
  const now = new Date();
  const daysAgo = Math.floor(Math.random() * 30);
  return new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);
};

const shopNames = [
  'ABC Grocery',
  'Al-Madina Store',
  'Utility Store',
  'Metro Cash & Carry',
  'Imtiaz Super Market',
  'Chase Up',
  'Naheed Super Market',
  'Al-Fatah Store',
  'Sana General Store',
  'Bismillah Mart',
  'Green Grocers',
  'City Mart',
  '',
  '',
  '',
];

// ─── Seed Function ───────────────────────────────────────────

const seed = async () => {
  try {
    await connectDB();
    console.log('\n🌱 Starting MehngaiCheck seed...\n');

    // Check if already seeded
    const existingAdmin = await User.findOne({ email: env.ADMIN_EMAIL });
    if (existingAdmin) {
      console.log('⚠️  Database already has seed data. Clearing and re-seeding...');
      await Promise.all([
        User.deleteMany({}),
        Category.deleteMany({}),
        Product.deleteMany({}),
        Location.deleteMany({}),
        PriceSubmission.deleteMany({}),
      ]);
    }

    // 1. Create admin user
    console.log('👤 Creating admin user...');
    const admin = await User.create({
      name: 'Admin',
      email: env.ADMIN_EMAIL,
      password: env.ADMIN_PASSWORD,
      role: 'admin',
    });
    console.log(`   ✅ Admin created: ${admin.email}`);

    // 2. Create demo users
    console.log('👥 Creating demo users...');
    const demoUserData = [
      { name: 'Ahmed Khan', email: 'ahmed@demo.pk', password: 'Demo@123', role: 'user' },
      { name: 'Fatima Zahra', email: 'fatima@demo.pk', password: 'Demo@123', role: 'user' },
      { name: 'Ali Hassan', email: 'ali@demo.pk', password: 'Demo@123', role: 'user' },
      { name: 'Ayesha Siddiqui', email: 'ayesha@demo.pk', password: 'Demo@123', role: 'user' },
      { name: 'Usman Malik', email: 'usman@demo.pk', password: 'Demo@123', role: 'user' },
    ];
    const demoUsers = [];
    for (const userData of demoUserData) {
      const user = await User.create(userData);
      demoUsers.push(user);
    }
    console.log(`   ✅ ${demoUsers.length} demo users created`);

    // 3. Create categories
    console.log('📂 Creating categories...');
    const categories = {};
    for (const cat of categoriesData) {
      const created = await Category.create(cat);
      categories[cat.name] = created._id;
    }
    console.log(`   ✅ ${Object.keys(categories).length} categories created`);

    // 4. Create products
    console.log('📦 Creating products...');
    const products = [];
    for (const prod of productsData) {
      const created = await Product.create({
        name: prod.name,
        brand: prod.brand,
        category: categories[prod.category],
        quantity: prod.quantity,
        unit: prod.unit,
      });
      products.push(created);
    }
    console.log(`   ✅ ${products.length} products created`);

    // 5. Create locations
    console.log('📍 Creating locations...');
    const locations = await Location.insertMany(locationsData);
    console.log(`   ✅ ${locations.length} locations created`);

    // 6. Create price submissions
    console.log('💰 Creating demo price submissions...');
    const allUsers = [admin, ...demoUsers];
    const priceSubmissions = [];

    // For each product, create 6-10 approved prices in Karachi's Gulshan-e-Iqbal
    // This ensures the comparison engine has enough data to demonstrate
    for (const product of products) {
      const range = priceRanges[product.name];
      if (!range) continue;

      // Primary area: lots of data
      const primarySubmissions = 6 + Math.floor(Math.random() * 5); // 6-10
      for (let i = 0; i < primarySubmissions; i++) {
        priceSubmissions.push({
          product: product._id,
          city: 'Karachi',
          area: 'Gulshan-e-Iqbal',
          price: randomPrice(range.min, range.max),
          shopName: shopNames[Math.floor(Math.random() * shopNames.length)],
          submittedBy: allUsers[Math.floor(Math.random() * allUsers.length)]._id,
          submittedAt: randomDate(),
          status: 'approved',
          reviewedBy: admin._id,
          reviewedAt: randomDate(),
          isSeedData: true,
        });
      }

      // Secondary areas: moderate data (some with < 5 for insufficient data demo)
      const secondaryAreas = [
        { city: 'Karachi', area: 'North Nazimabad', count: 5 + Math.floor(Math.random() * 4) },
        { city: 'Karachi', area: 'DHA', count: 6 + Math.floor(Math.random() * 3) },
        { city: 'Lahore', area: 'Gulberg', count: 5 + Math.floor(Math.random() * 4) },
        { city: 'Islamabad', area: 'F-7', count: 5 + Math.floor(Math.random() * 3) },
      ];

      for (const sa of secondaryAreas) {
        for (let i = 0; i < sa.count; i++) {
          priceSubmissions.push({
            product: product._id,
            city: sa.city,
            area: sa.area,
            price: randomPrice(range.min, range.max),
            shopName: shopNames[Math.floor(Math.random() * shopNames.length)],
            submittedBy: allUsers[Math.floor(Math.random() * allUsers.length)]._id,
            submittedAt: randomDate(),
            status: 'approved',
            reviewedBy: admin._id,
            reviewedAt: randomDate(),
            isSeedData: true,
          });
        }
      }

      // Sparse area: only 2-3 submissions (for insufficient data demo)
      const sparseCount = 2 + Math.floor(Math.random() * 2);
      for (let i = 0; i < sparseCount; i++) {
        priceSubmissions.push({
          product: product._id,
          city: 'Karachi',
          area: 'Clifton',
          price: randomPrice(range.min, range.max),
          shopName: shopNames[Math.floor(Math.random() * shopNames.length)],
          submittedBy: allUsers[Math.floor(Math.random() * allUsers.length)]._id,
          submittedAt: randomDate(),
          status: 'approved',
          reviewedBy: admin._id,
          reviewedAt: randomDate(),
          isSeedData: true,
        });
      }
    }

    // Add some pending submissions for admin workflow demo
    const pendingProducts = products.slice(0, 5);
    for (const product of pendingProducts) {
      const range = priceRanges[product.name];
      if (!range) continue;

      priceSubmissions.push({
        product: product._id,
        city: 'Karachi',
        area: 'Gulshan-e-Iqbal',
        price: randomPrice(range.min, range.max),
        shopName: 'New Shop',
        submittedBy: demoUsers[0]._id,
        submittedAt: new Date(),
        status: 'pending',
        isSeedData: true,
      });
    }

    await PriceSubmission.insertMany(priceSubmissions);
    console.log(`   ✅ ${priceSubmissions.length} price submissions created`);

    // Summary
    console.log('\n' + '═'.repeat(50));
    console.log('🎉 Seed completed successfully!');
    console.log('═'.repeat(50));
    console.log(`\n   Admin Login:`);
    console.log(`   Email:    ${env.ADMIN_EMAIL}`);
    console.log(`   Password: ${env.ADMIN_PASSWORD}`);
    console.log(`\n   Data Summary:`);
    console.log(`   Categories:    ${Object.keys(categories).length}`);
    console.log(`   Products:      ${products.length}`);
    console.log(`   Locations:     ${locations.length}`);
    console.log(`   Users:         ${allUsers.length}`);
    console.log(`   Submissions:   ${priceSubmissions.length}`);
    console.log(`   (Pending:      ${pendingProducts.length})`);
    console.log('\n   ⚠️  All price data is demo/seed data and does not reflect real-world prices.\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

seed();
