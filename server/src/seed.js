require('dotenv').config();

const BloodRequest = require('./models/BloodRequest');
const Donor = require('./models/Donor');
const Inventory = require('./models/Inventory');
const User = require('./models/User');
const connectDB = require('./config/db');

const inventory = [
  { bloodGroup: 'A+', units: 15, lowStockLimit: 5 },
  { bloodGroup: 'A-', units: 4, lowStockLimit: 5 },
  { bloodGroup: 'B+', units: 12, lowStockLimit: 5 },
  { bloodGroup: 'B-', units: 3, lowStockLimit: 5 },
  { bloodGroup: 'AB+', units: 8, lowStockLimit: 4 },
  { bloodGroup: 'AB-', units: 2, lowStockLimit: 4 },
  { bloodGroup: 'O+', units: 20, lowStockLimit: 8 },
  { bloodGroup: 'O-', units: 5, lowStockLimit: 6 }
];

const donors = [
  {
    name: 'Aarav Sharma',
    age: 29,
    bloodGroup: 'O+',
    phone: '9876543210',
    email: 'aarav@example.com',
    city: 'Delhi',
    available: true,
    notes: 'Available on weekends'
  },
  {
    name: 'Priya Nair',
    age: 34,
    bloodGroup: 'A-',
    phone: '9876501234',
    email: 'priya@example.com',
    city: 'Mumbai',
    available: true
  },
  {
    name: 'Rahul Verma',
    age: 41,
    bloodGroup: 'B+',
    phone: '9123456780',
    city: 'Pune',
    available: false,
    notes: 'Donated recently'
  }
];

const requests = [
  {
    patientName: 'Meera Joshi',
    hospital: 'City Care Hospital',
    bloodGroup: 'O-',
    units: 2,
    contactPhone: '9988776655',
    urgency: 'critical',
    status: 'pending'
  },
  {
    patientName: 'Kabir Khan',
    hospital: 'Metro Medical Center',
    bloodGroup: 'B+',
    units: 1,
    contactPhone: '9900112233',
    urgency: 'urgent',
    status: 'approved'
  }
];

async function seed() {
  await connectDB();

  await Promise.all([
    BloodRequest.deleteMany({}),
    Donor.deleteMany({}),
    Inventory.deleteMany({}),
    User.deleteMany({ email: 'admin@bloodbank.com' })
  ]);

  await User.create({
    name: 'Blood Bank Admin',
    email: 'admin@bloodbank.com',
    password: 'password123',
    role: 'admin'
  });

  await Inventory.insertMany(inventory);
  await Donor.insertMany(donors);
  await BloodRequest.insertMany(requests);

  console.log('Seed completed. Login: admin@bloodbank.com / password123');
  process.exit(0);
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
