/* eslint-disable no-console */
// Seed Nepal-based campaigns for local browsing.
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const Campaign = require('../models/Campaign');
const User = require('../models/User');

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/wefund_local';

const seedUser = {
  name: 'weFund Seed Admin',
  email: 'seed-admin@wefund.local',
  password: 'password123',
  role: 'admin'
};

const seedCampaigns = [
  {
    title: 'Clean Water for Jumla',
    description: 'Install gravity-fed taps and filtration for 120 households in Jumla.',
    targetAmount: 15000,
    imageUrl: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d',
    category: 'Social',
    location: 'Jumla, Nepal',
    deadlineDays: 45
  },
  {
    title: 'Rebuild School Roof in Dolakha',
    description: 'Replace tin roofing and classroom desks damaged by monsoon leaks.',
    targetAmount: 22000,
    imageUrl: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef',
    category: 'Education' // will fall back to Other if not in enum
  },
  {
    title: 'Maternal Health Camp in Dang',
    description: 'Fund a 3-day maternal health and nutrition camp for 300 women.',
    targetAmount: 18000,
    imageUrl: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528',
    category: 'Medical'
  },
  {
    title: 'Trail Restoration in Gorkha',
    description: 'Repair trekking trails and footbridges supporting local guides.',
    targetAmount: 12000,
    imageUrl: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e',
    category: 'Environment'
  },
  {
    title: 'Community Kitchen in Lalitpur',
    description: 'Expand hot meal service for 200 seniors and daily wage workers.',
    targetAmount: 14000,
    imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836',
    category: 'Food'
  }
];

const normalizeCategory = (cat) => {
  const allowed = ['Startup', 'Social', 'Medical', 'Food', 'Environment', 'Other'];
  return allowed.includes(cat) ? cat : 'Other';
};

const run = async () => {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to Mongo:', MONGO_URI);

  // Ensure seed admin exists
  let user = await User.findOne({ email: seedUser.email });
  if (!user) {
    const hashedPassword = await bcrypt.hash(seedUser.password, 10);
    user = await User.create({ ...seedUser, password: hashedPassword });
    console.log('Created seed admin:', seedUser.email);
  } else {
    console.log('Seed admin exists:', seedUser.email);
  }

  const now = Date.now();
  for (const camp of seedCampaigns) {
    const deadline = camp.deadlineDays ? new Date(now + camp.deadlineDays * 24 * 60 * 60 * 1000) : new Date(now + 30 * 24 * 60 * 60 * 1000);
    const payload = {
      title: camp.title,
      description: camp.description,
      targetAmount: camp.targetAmount,
      deadline,
      imageUrl: camp.imageUrl,
      category: normalizeCategory(camp.category),
      creator: user._id
    };

    const existing = await Campaign.findOne({ title: camp.title });
    if (existing) {
      await Campaign.updateOne({ _id: existing._id }, payload);
      console.log('Updated campaign:', camp.title);
    } else {
      await Campaign.create(payload);
      console.log('Created campaign:', camp.title);
    }
  }

  await mongoose.disconnect();
  console.log('Seeding complete.');
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
