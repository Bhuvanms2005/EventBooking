const express = require('express');
const router = express.Router();
const { 
  getAllEvents,
  getEventCategories,
  getEventById,
  getRelatedEvents
} = require('../controllers/eventController');

router.get('/list', getAllEvents);
router.get('/categories', getEventCategories);
router.get('/:id', getEventById);
router.get('/related', getRelatedEvents);

module.exports = router;