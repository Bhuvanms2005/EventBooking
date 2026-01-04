const express = require('express');
const router = express.Router();
const {
  getPaymentDetails,
  confirmPayment,
  validatePayment
} = require('../controllers/paymentController');

router.get('/:bookingId', getPaymentDetails);
router.post('/confirm', confirmPayment);
router.post('/validate', validatePayment);

module.exports = router;