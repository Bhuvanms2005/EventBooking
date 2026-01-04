const Event = require('../models/Event');

const getAllEvents = async (req, res) => {
  try {
    const { 
      search = '',
      city = '',
      category = '',
      startDate = '',
      endDate = '',
      page = 1, 
      limit = 6
    } = req.query;
    
    const filter = {};
    
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { venue: { $regex: search, $options: 'i' } }
      ];
    }
    
    if (city && city !== 'All') {
      filter.city = city;
    }
    
    if (category && category !== 'All') {
      filter.category = category;
    }
    
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }
    
    const skip = (page - 1) * limit;
    
    const events = await Event.find(filter)
      .sort({ date: 1 })
      .skip(skip)
      .limit(parseInt(limit));
    
    const totalEvents = await Event.countDocuments(filter);
    
    res.json({
      success: true,
      events,
      totalEvents,
      totalPages: Math.ceil(totalEvents / limit),
      currentPage: parseInt(page)
    });
  } catch (err) {
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch events' 
    });
  }
};

const getEventCategories = async (req, res) => {
  try {
    const categories = await Event.distinct('category');
    res.json({
      success: true,
      categories: categories
    });
  } catch (err) {
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch categories' 
    });
  }
};
const getEventById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const event = await Event.findById(id);
    
    if (!event) {
      return res.status(404).json({
        success: false,
        error: 'Event not found'
      });
    }
    
    res.json({
      success: true,
      event
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch event details'
    });
  }
};

const getRelatedEvents = async (req, res) => {
  try {
    const { id, city, category } = req.query;
    
    const filter = {
      _id: { $ne: id }
    };
    
    if (city) filter.city = city;
    if (category) filter.category = category;
    
    const events = await Event.find(filter)
      .limit(4)
      .sort({ date: 1 });
    
    res.json({
      success: true,
      events
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch related events'
    });
  }
};

module.exports = { 
  getAllEvents,
  getEventCategories,
  getEventById,
  getRelatedEvents
};
