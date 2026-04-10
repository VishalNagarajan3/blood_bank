const BloodRequest = require('../models/BloodRequest');

async function getRequests(req, res, next) {
  try {
    const requests = await BloodRequest.find().sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    next(error);
  }
}

async function createRequest(req, res, next) {
  try {
    const bloodRequest = await BloodRequest.create(req.body);
    res.status(201).json(bloodRequest);
  } catch (error) {
    next(error);
  }
}

async function updateRequest(req, res, next) {
  try {
    const bloodRequest = await BloodRequest.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!bloodRequest) {
      res.status(404);
      throw new Error('Blood request not found');
    }

    res.json(bloodRequest);
  } catch (error) {
    next(error);
  }
}

async function deleteRequest(req, res, next) {
  try {
    const bloodRequest = await BloodRequest.findByIdAndDelete(req.params.id);

    if (!bloodRequest) {
      res.status(404);
      throw new Error('Blood request not found');
    }

    res.json({ message: 'Blood request deleted' });
  } catch (error) {
    next(error);
  }
}

module.exports = { createRequest, deleteRequest, getRequests, updateRequest };
