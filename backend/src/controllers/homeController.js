const Event = require('../models/Event');

const getUpcomingEvents = async (req, res) => {
  try {
    const events = await Event.find({
      date: { $gte: new Date() }
    })
    .sort({ date: 1 })
    .limit(6);
    
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

const searchEvents = async (req, res) => {
  try {
    const { city, date } = req.query;
    let query = {};
    
    if (city) query.city = new RegExp(city, 'i');
    if (date) query.date = { $gte: new Date(date) };
    
    const events = await Event.find(query).sort({ date: 1 });
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { getUpcomingEvents, searchEvents };