import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import connectDB from './src/config/db.js';
import room from './src/routes/room.route.js';
import Revenue from './src/routes/revenue.route.js';
import user from './src/routes/user.route.js';
import auth from './src/routes/auth.route.js';
import dashboard from './src/routes/dashboard.route.js';
import payments from './src/routes/payments.route.js';
import expenses from './src/routes/expenses.route.js';
import bookingRoutes from './src/routes/booking.route.js';
import Customer from './src/routes/customer.route.js';
import publicRoutes from './src/routes/public.route.js';
import corsMiddleware from './src/middleware/cors.middleware.js';
import { errorHandler, asyncHandler } from './src/middleware/errorHandler.middleware.js';
import { requestLogger, errorLogger } from './src/middleware/logger.middleware.js';

const app = express();
app.use(corsMiddleware);
app.use(requestLogger);
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!');
});

const PORT = process.env.PORT || 2026;

const startServer = async () => {
  await connectDB();

  room(app);
  Revenue(app);
  user(app);
  auth(app);
  dashboard(app);
  payments(app);
  expenses(app);
  bookingRoutes(app);
  Customer(app);
  publicRoutes(app);

  app.use(errorLogger);
  app.use(errorHandler);

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer();
