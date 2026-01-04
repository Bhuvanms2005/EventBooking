const express = require('express');
const router = express.Router();
const { getUpcomingEvents, searchEvents } = require('../controllers/homeController');

router.get('/upcoming', getUpcomingEvents);
router.get('/search', searchEvents);

module.exports = router;