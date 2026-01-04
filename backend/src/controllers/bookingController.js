const Booking = require('../models/Booking');
const Event = require('../models/Event');

const createBooking = async (req, res) => {
  try {
    const {
      eventId,
      userName,
      userEmail,
      userPhone,
      tickets,
      paymentMethod
    } = req.body;

    const event = await Event.findById(eventId);
    
    if (!event) {
      return res.status(404).json({
        success: false,
        error: 'Event not found'
      });
    }

    if (event.availableTickets < tickets) {
      return res.status(400).json({
        success: false,
        error: 'Not enough tickets available'
      });
    }

    const serviceFee = 99;
    const totalAmount = (event.price * tickets) + serviceFee;

    const booking = new Booking({
      event: eventId,
      userName,
      userEmail,
      userPhone,
      tickets,
      totalAmount,
      serviceFee,
      paymentMethod,
      paymentStatus: 'pending',
      transactionId: `TXN${Date.now()}${Math.floor(Math.random() * 1000)}`
    });

    await booking.save();

    event.availableTickets -= tickets;
    await event.save();

    res.status(201).json({
      success: true,
      booking,
      message: 'Booking created successfully. Proceed to payment.'
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: 'Failed to create booking'
    });
  }
};

const processPayment = async (req, res) => {
  try {
    const { bookingId, paymentDetails } = req.body;

    const booking = await Booking.findById(bookingId);
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        error: 'Booking not found'
      });
    }

    booking.paymentStatus = 'completed';
    booking.paymentDetails = paymentDetails;
    
    await booking.save();

    res.json({
      success: true,
      booking,
      message: 'Payment completed successfully'
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: 'Payment processing failed'
    });
  }
};

const getBookingSummary = async (req, res) => {
  try {
    const { eventId } = req.params;
    
    const event = await Event.findById(eventId);
    
    if (!event) {
      return res.status(404).json({
        success: false,
        error: 'Event not found'
      });
    }

    const serviceFee = 99;
    
    res.json({
      success: true,
      event,
      serviceFee
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: 'Failed to get booking summary'
    });
  }
};
const getBookingConfirmation = async (req, res) => {
  try {
    const { bookingId } = req.params;
    
    const booking = await Booking.findById(bookingId)
      .populate('event', 'title date time venue city price image category');
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        error: 'Booking not found'
      });
    }

    if (booking.paymentStatus !== 'completed') {
      return res.status(400).json({
        success: false,
        error: 'Payment not completed'
      });
    }

    const ticketId = `TICKET${booking.transactionId.slice(-8)}`;
    const seatNumbers = generateSeatNumbers(booking.tickets);
    const qrCodeData = generateQRCodeData(booking);
    
    const confirmationData = {
      success: true,
      booking,
      ticketId,
      seatNumbers,
      qrCodeData,
      confirmationMessage: `Your ${booking.event.category.toLowerCase()} tickets have been confirmed!`,
      supportEmail: 'support@eventticketbooking.com',
      contactNumber: '+91 9876543210'
    };

    res.json(confirmationData);
  } catch (err) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch booking confirmation'
    });
  }
};

const downloadTicket = async (req, res) => {
  try {
    const { bookingId } = req.params;
    
    const booking = await Booking.findById(bookingId)
      .populate('event', 'title date time venue city price image');
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        error: 'Booking not found'
      });
    }

    const ticketData = {
      bookingId: booking._id,
      transactionId: booking.transactionId,
      event: booking.event,
      userName: booking.userName,
      userEmail: booking.userEmail,
      tickets: booking.tickets,
      totalAmount: booking.totalAmount,
      bookingDate: booking.bookingDate,
      qrCode: generateQRCodeData(booking)
    };

    res.json({
      success: true,
      ticketData,
      downloadUrl: `/api/bookings/${bookingId}/ticket.pdf`,
      message: 'Ticket download initiated'
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: 'Failed to download ticket'
    });
  }
};

// Helper functions
const generateSeatNumbers = (ticketCount) => {
  const seats = [];
  const baseSeat = Math.floor(Math.random() * 100) + 1;
  const sections = ['A', 'B', 'C', 'D', 'E'];
  
  for (let i = 0; i < ticketCount; i++) {
    const section = sections[Math.floor(Math.random() * sections.length)];
    const seatNumber = baseSeat + i;
    seats.push(`${section}${seatNumber}`);
  }
  
  return seats;
};

const generateQRCodeData = (booking) => {
  const data = {
    bookingId: booking._id.toString(),
    transactionId: booking.transactionId,
    eventId: booking.event._id.toString(),
    userId: booking.user?._id?.toString() || 'guest',
    timestamp: new Date().toISOString()
  };
  
  return JSON.stringify(data);
};

module.exports = {
  createBooking,
  processPayment,
  getBookingSummary,
  getBookingConfirmation,
  downloadTicket
};
