const BloodRequest = require('../models/BloodRequest');
const Donor = require('../models/Donor');
const Inventory = require('../models/Inventory');

async function getSummary(req, res, next) {
  try {
    const [donorCount, availableDonorCount, pendingRequestCount, criticalRequestCount, inventory] = await Promise.all([
      Donor.countDocuments(),
      Donor.countDocuments({ available: true }),
      BloodRequest.countDocuments({ status: 'pending' }),
      BloodRequest.countDocuments({ urgency: 'critical', status: { $ne: 'fulfilled' } }),
      Inventory.find().sort({ bloodGroup: 1 })
    ]);

    const totalUnits = inventory.reduce((total, item) => total + item.units, 0);
    const lowStock = inventory.filter((item) => item.units <= item.lowStockLimit);

    res.json({
      donorCount,
      availableDonorCount,
      pendingRequestCount,
      criticalRequestCount,
      totalUnits,
      lowStock,
      inventory
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { getSummary };
