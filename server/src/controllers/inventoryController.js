const Inventory = require('../models/Inventory');

async function getInventory(req, res, next) {
  try {
    const inventory = await Inventory.find().sort({ bloodGroup: 1 });
    res.json(inventory);
  } catch (error) {
    next(error);
  }
}

async function saveInventory(req, res, next) {
  try {
    const { bloodGroup, units, lowStockLimit } = req.body;

    if (!bloodGroup) {
      res.status(400);
      throw new Error('Blood group is required');
    }

    const inventory = await Inventory.findOneAndUpdate(
      { bloodGroup },
      { bloodGroup, units, lowStockLimit },
      { new: true, runValidators: true, setDefaultsOnInsert: true, upsert: true }
    );

    res.status(201).json(inventory);
  } catch (error) {
    next(error);
  }
}

async function updateInventory(req, res, next) {
  try {
    const inventory = await Inventory.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!inventory) {
      res.status(404);
      throw new Error('Inventory item not found');
    }

    res.json(inventory);
  } catch (error) {
    next(error);
  }
}

module.exports = { getInventory, saveInventory, updateInventory };
