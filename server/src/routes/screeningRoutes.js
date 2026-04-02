const express = require('express');
const router = express.Router();
const {
    getAllScreenings,
    getScreeningById,
    createScreening,
    updateScreening,
    deleteScreening,
    toggleScreeningActive,
} = require('../controllers/screeningController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/', getAllScreenings);
router.get('/:id', getScreeningById);
router.post('/', protect, adminOnly, createScreening);
router.put('/:id', protect, adminOnly, updateScreening);
router.delete('/:id', protect, adminOnly, deleteScreening);
router.patch('/:id/toggle', protect, adminOnly, toggleScreeningActive);

module.exports = router;