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
    category: 'Education', // will fall back to Other if not in enum
    location: 'Dolakha, Nepal',
    deadlineDays: 50
  },
  {
    title: 'Maternal Health Camp in Dang',
    description: 'Fund a 3-day maternal health and nutrition camp for 300 women.',
    targetAmount: 18000,
    imageUrl: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528',
    category: 'Medical',
    location: 'Dang, Nepal',
    deadlineDays: 35
  },
  {
    title: 'Trail Restoration in Gorkha',
    description: 'Repair trekking trails and footbridges supporting local guides.',
    targetAmount: 12000,
    imageUrl: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e',
    category: 'Environment',
    location: 'Gorkha, Nepal',
    deadlineDays: 30
  },
  {
    title: 'Community Kitchen in Lalitpur',
    description: 'Expand hot meal service for 200 seniors and daily wage workers.',
    targetAmount: 14000,
    imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836',
    category: 'Food',
    location: 'Lalitpur, Nepal',
    deadlineDays: 40
  },
  {
    title: 'Solar Microgrids for Dhading',
    description: 'Install community-owned solar microgrids to power health posts and schools.',
    targetAmount: 26000,
    imageUrl: 'https://images.unsplash.com/photo-1472147370925-163e37c27d10',
    category: 'Environment',
    location: 'Dhading, Nepal',
    deadlineDays: 55
  },
  {
    title: 'Accessible Transport Vouchers',
    description: 'Provide wheelchair-accessible transport vouchers for patients traveling to Kathmandu hospitals.',
    targetAmount: 9000,
    imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d',
    category: 'Medical',
    location: 'Kathmandu, Nepal',
    deadlineDays: 28
  },
  {
    title: 'Girls STEM Lab in Pokhara',
    description: 'Equip a girls-only maker lab with laptops, 3D printers, and robotics kits.',
    targetAmount: 20000,
    imageUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1',
    category: 'Education',
    location: 'Pokhara, Nepal',
    deadlineDays: 48
  },
  {
    title: 'Flood-Resilient Seed Bank',
    description: 'Protect indigenous seeds and distribute climate-resilient varieties to Terai farmers.',
    targetAmount: 17000,
    imageUrl: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314',
    category: 'Agriculture', // falls back to Other
    location: 'Terai, Nepal',
    deadlineDays: 42
  },
  {
    title: 'Community Radio Emergency Alerts',
    description: 'Upgrade rural FM stations with solar backups and SMS alert integration.',
    targetAmount: 11000,
    imageUrl: 'https://images.unsplash.com/photo-1470229538611-16ba8c7ffbd7',
    category: 'Community', // falls back to Other
    location: 'Province 2, Nepal',
    deadlineDays: 32
  },
  {
    title: 'Maternal Telehealth for Karnali',
    description: 'Launch a nurse-led telehealth line with mobile data stipends for expectant mothers.',
    targetAmount: 19000,
    imageUrl: 'https://images.unsplash.com/photo-1519494080410-f9aa76cb4283',
    category: 'Medical',
    location: 'Karnali Province, Nepal',
    deadlineDays: 60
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
