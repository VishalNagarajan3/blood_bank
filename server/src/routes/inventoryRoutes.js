const express = require('express');
const { getInventory, saveInventory, updateInventory } = require('../controllers/inventoryController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);
router.route('/').get(getInventory).post(saveInventory);
router.route('/:id').put(updateInventory);

module.exports = router;
