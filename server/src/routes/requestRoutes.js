const express = require('express');
const { createRequest, deleteRequest, getRequests, updateRequest } = require('../controllers/requestController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);
router.route('/').get(getRequests).post(createRequest);
router.route('/:id').put(updateRequest).delete(deleteRequest);

module.exports = router;
