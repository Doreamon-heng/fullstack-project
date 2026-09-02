import { verifyToken } from '../middleware/auth.middleware.js';
import {
  createAdminBooking,
  getAllBookings,
  getBookingById,
  updateBooking,
  deleteBooking,
} from '../controllers/booking.controller.js';

const bookingRoutes = (app) => {
  app.get('/api/bookings', verifyToken, getAllBookings);
  app.get('/api/bookings/:id', verifyToken, getBookingById);
  app.post('/api/bookings', verifyToken, createAdminBooking);
  app.put('/api/bookings/:id', verifyToken, updateBooking);
  app.delete('/api/bookings/:id', verifyToken, deleteBooking);
};

export default bookingRoutes;
