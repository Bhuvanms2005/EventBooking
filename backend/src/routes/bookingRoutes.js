const express = require('express');
const router = express.Router();
const {
  createBooking,
  processPayment,
  getBookingSummary,
  getBookingConfirmation,
  downloadTicket
} = require('../controllers/bookingController');

router.post('/', createBooking);
router.post('/payment', processPayment);
router.get('/summary/:eventId', getBookingSummary);
router.get('/confirmation/:bookingId', getBookingConfirmation);
router.get('/download/:bookingId', downloadTicket);

module.exports = router;