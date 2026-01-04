const Booking = require('../models/Booking');
const Event = require('../models/Event');

const getPaymentDetails = async (req, res) => {
  try {
    const { bookingId } = req.params;
    
    const booking = await Booking.findById(bookingId)
      .populate('event', 'title date time venue city price image availableTickets category');
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        error: 'Booking not found'
      });
    }

    if (booking.paymentStatus === 'completed') {
      return res.status(400).json({
        success: false,
        error: 'Payment already completed'
      });
    }

    const paymentMethods = [
      { id: 'card', name: 'Card', icon: '💳', available: true },
      { id: 'upi', name: 'UPI', icon: '📱', available: true },
      { id: 'netbanking', name: 'Net Banking', icon: '🏦', available: true },
      { id: 'wallets', name: 'Wallets', icon: '👛', available: true },
      { id: 'emi', name: 'EMI', icon: '💰', available: true }
    ];

    const banks = [
      { id: 'hdfc', name: 'HDFC Bank' },
      { id: 'icici', name: 'ICICI Bank' },
      { id: 'sbi', name: 'State Bank of India' },
      { id: 'axis', name: 'Axis Bank' },
      { id: 'kotak', name: 'Kotak Mahindra Bank' }
    ];

    const wallets = [
      { id: 'paytm', name: 'Paytm' },
      { id: 'phonepe', name: 'PhonePe' },
      { id: 'googlepay', name: 'Google Pay' },
      { id: 'amazonpay', name: 'Amazon Pay' }
    ];

    res.json({
      success: true,
      booking,
      paymentMethods,
      banks,
      wallets
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch payment details'
    });
  }
};

const confirmPayment = async (req, res) => {
  try {
    const { bookingId, paymentMethod, paymentDetails } = req.body;
    
    const booking = await Booking.findById(bookingId);
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        error: 'Booking not found'
      });
    }

    if (booking.paymentStatus === 'completed') {
      return res.status(400).json({
        success: false,
        error: 'Payment already completed'
      });
    }

    booking.paymentMethod = paymentMethod;
    booking.paymentStatus = 'completed';
    booking.paymentDetails = paymentDetails;
    booking.paymentDate = new Date();
    
    await booking.save();

    const paymentConfirmation = {
      transactionId: booking.transactionId,
      bookingId: booking._id,
      amount: booking.totalAmount,
      status: 'success',
      timestamp: new Date()
    };

    res.json({
      success: true,
      paymentConfirmation,
      booking,
      message: 'Payment completed successfully'
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: 'Payment confirmation failed'
    });
  }
};

const validatePayment = async (req, res) => {
  try {
    const { cardNumber, expiryDate, cvv } = req.body;
    
    const cardRegex = /^\d{16}$/;
    const expiryRegex = /^(0[1-9]|1[0-2])\/?([0-9]{2})$/;
    const cvvRegex = /^\d{3,4}$/;
    
    if (!cardRegex.test(cardNumber.replace(/\s/g, ''))) {
      return res.status(400).json({
        success: false,
        error: 'Invalid card number'
      });
    }
    
    if (!expiryRegex.test(expiryDate)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid expiry date'
      });
    }
    
    if (!cvvRegex.test(cvv)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid CVV'
      });
    }
    
    res.json({
      success: true,
      message: 'Payment details are valid'
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: 'Payment validation failed'
    });
  }
};

module.exports = {
  getPaymentDetails,
  confirmPayment,
  validatePayment
};