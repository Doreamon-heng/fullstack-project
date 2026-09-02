import { createBooking, getPublicRooms } from '../controllers/booking.controller.js';

const publicRoutes = (app) => {
  app.get('/public/rooms', getPublicRooms);
  app.post('/public/bookings', createBooking);
};

export default publicRoutes;
