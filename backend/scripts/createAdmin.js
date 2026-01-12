// Utility script to ensure a local admin user exists with known credentials.
// Usage: node scripts/createAdmin.js
const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');
const User = require('../models/User');

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@wefund.test';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123!';

const seedAdmin = async () => {
  await connectDB();
  const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);

  const existing = await User.findOne({ email: ADMIN_EMAIL });
  if (existing) {
    existing.password = hashedPassword;
    existing.role = 'admin';
    await existing.save();
    console.log(`Updated existing admin user: ${ADMIN_EMAIL}`);
  } else {
    await User.create({
      name: 'Admin',
      email: ADMIN_EMAIL,
      password: hashedPassword,
      role: 'admin'
    });
    console.log(`Created admin user: ${ADMIN_EMAIL}`);
  }
  process.exit(0);
};

seedAdmin().catch((err) => {
  console.error('Failed to seed admin user', err);
  process.exit(1);
});
