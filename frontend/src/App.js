import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import EventsPage from './pages/EventsPage';
import EventDetailsPage from './pages/EventDetailsPage';
import BookTicketPage from './pages/BookTicketPage';
import CompletePaymentPage from './pages/CompletePaymentPage';
import BookingConfirmedPage from './pages/BookingConfirmedPage';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/event/:id" element={<EventDetailsPage />} />
        <Route path="/booking/:id" element={<BookTicketPage />} />
        <Route path="/payment/:bookingId" element={<CompletePaymentPage />} />
        <Route path="/confirmed/:bookingId" element={<BookingConfirmedPage />} />
      </Routes>
    </Router>
  );
}

export default App;