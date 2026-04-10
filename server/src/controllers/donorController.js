const Donor = require('../models/Donor');

async function getDonors(req, res, next) {
  try {
    const { bloodGroup, city, available } = req.query;
    const filter = {};

    if (bloodGroup) filter.bloodGroup = bloodGroup;
    if (city) filter.city = new RegExp(city, 'i');
    if (available === 'true' || available === 'false') filter.available = available === 'true';

    const donors = await Donor.find(filter).sort({ createdAt: -1 });
    res.json(donors);
  } catch (error) {
    next(error);
  }
}

async function createDonor(req, res, next) {
  try {
    const donor = await Donor.create(req.body);
    res.status(201).json(donor);
  } catch (error) {
    next(error);
  }
}

async function updateDonor(req, res, next) {
  try {
    const donor = await Donor.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!donor) {
      res.status(404);
      throw new Error('Donor not found');
    }

    res.json(donor);
  } catch (error) {
    next(error);
  }
}

async function deleteDonor(req, res, next) {
  try {
    const donor = await Donor.findByIdAndDelete(req.params.id);

    if (!donor) {
      res.status(404);
      throw new Error('Donor not found');
    }

    res.json({ message: 'Donor deleted' });
  } catch (error) {
    next(error);
  }
}

module.exports = { createDonor, deleteDonor, getDonors, updateDonor };
