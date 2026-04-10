require('dotenv').config();

const cors = require('cors');
const express = require('express');
const morgan = require('morgan');

const PORT = process.env.PORT || 5000;
const app = express();

let donors = [
  {
    _id: 'donor-1',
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
    _id: 'donor-2',
    name: 'Priya Nair',
    age: 34,
    bloodGroup: 'A-',
    phone: '9876501234',
    email: 'priya@example.com',
    city: 'Mumbai',
    available: true
  }
];

let requests = [
  {
    _id: 'request-1',
    patientName: 'Meera Joshi',
    hospital: 'City Care Hospital',
    bloodGroup: 'O-',
    units: 2,
    contactPhone: '9988776655',
    urgency: 'critical',
    status: 'pending'
  }
];

let inventory = [
  { _id: 'stock-1', bloodGroup: 'A+', units: 15, lowStockLimit: 5 },
  { _id: 'stock-2', bloodGroup: 'A-', units: 4, lowStockLimit: 5 },
  { _id: 'stock-3', bloodGroup: 'B+', units: 12, lowStockLimit: 5 },
  { _id: 'stock-4', bloodGroup: 'B-', units: 3, lowStockLimit: 5 },
  { _id: 'stock-5', bloodGroup: 'AB+', units: 8, lowStockLimit: 4 },
  { _id: 'stock-6', bloodGroup: 'AB-', units: 2, lowStockLimit: 4 },
  { _id: 'stock-7', bloodGroup: 'O+', units: 20, lowStockLimit: 8 },
  { _id: 'stock-8', bloodGroup: 'O-', units: 5, lowStockLimit: 6 }
];

const demoUser = {
  id: 'demo-admin',
  name: 'Blood Bank Admin',
  email: 'admin@bloodbank.com',
  role: 'admin'
};

function createId(prefix) {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

function sendAuth(res) {
  res.json({ token: 'demo-token', user: demoUser });
}

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());
app.use(morgan('dev'));

app.get('/api/health', (req, res) => {
  res.json({ message: 'Demo API is healthy' });
});

app.post('/api/auth/register', (req, res) => {
  res.status(201);
  sendAuth(res);
});

app.post('/api/auth/login', (req, res) => {
  sendAuth(res);
});

app.get('/api/auth/me', (req, res) => {
  res.json({ user: demoUser });
});

app.get('/api/dashboard/summary', (req, res) => {
  const lowStock = inventory.filter((item) => item.units <= item.lowStockLimit);

  res.json({
    donorCount: donors.length,
    availableDonorCount: donors.filter((donor) => donor.available).length,
    pendingRequestCount: requests.filter((request) => request.status === 'pending').length,
    criticalRequestCount: requests.filter((request) => request.urgency === 'critical' && request.status !== 'fulfilled').length,
    totalUnits: inventory.reduce((total, item) => total + item.units, 0),
    lowStock,
    inventory
  });
});

app.get('/api/donors', (req, res) => {
  res.json(donors);
});

app.post('/api/donors', (req, res) => {
  const donor = { _id: createId('donor'), available: true, ...req.body };
  donors = [donor, ...donors];
  res.status(201).json(donor);
});

app.get('/api/requests', (req, res) => {
  res.json(requests);
});

app.post('/api/requests', (req, res) => {
  const bloodRequest = { _id: createId('request'), status: 'pending', ...req.body };
  requests = [bloodRequest, ...requests];
  res.status(201).json(bloodRequest);
});

app.put('/api/requests/:id', (req, res) => {
  requests = requests.map((request) => (
    request._id === req.params.id ? { ...request, ...req.body } : request
  ));
  res.json(requests.find((request) => request._id === req.params.id));
});

app.get('/api/inventory', (req, res) => {
  res.json(inventory);
});

app.post('/api/inventory', (req, res) => {
  const existing = inventory.find((item) => item.bloodGroup === req.body.bloodGroup);
  if (existing) {
    Object.assign(existing, req.body);
    return res.status(201).json(existing);
  }

  const item = { _id: createId('stock'), ...req.body };
  inventory = [...inventory, item];
  res.status(201).json(item);
});

app.listen(PORT, () => {
  console.log(`Demo blood bank API running on port ${PORT}`);
  console.log('Demo login: admin@bloodbank.com / password123');
});
