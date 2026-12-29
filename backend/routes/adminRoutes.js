const express = require('express');
const router = express.Router();
const { verifyToken, verifyAdmin } = require('../middleware/authMiddleware');
const {
  getDashboardStats,
  getDietitians,
  getBookings,
  updateBookingStatus,
  getPayments,
  getPackages,
  createPackage,
  updatePackage,
  archivePackage,
  deletePackage,
  createWalkInPatient,
  getWalkInPatients,
} = require('../controllers/adminController');

router.use(verifyToken, verifyAdmin);

router.get('/dashboard-stats', getDashboardStats);
router.get('/dietitians', getDietitians);
router.get('/bookings', getBookings);
router.patch('/bookings/:id/status', updateBookingStatus);
router.get('/payments', getPayments);
router.get('/packages', getPackages);
router.post('/packages', createPackage);
router.put('/packages/:id', updatePackage);
router.patch('/packages/:id/archive', archivePackage);
router.delete('/packages/:id', deletePackage);
router.post('/walk-ins', createWalkInPatient);
router.get('/walk-ins', getWalkInPatients);

module.exports = router;