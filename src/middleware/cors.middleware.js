import cors from 'cors';

const corsOptions = {
  origin: (origin, callback) => {
    const allowedHosts = [
      'http://localhost:5173',
      'http://localhost:3000',
      process.env.CORS_ORIGIN,
    ].filter(Boolean);

    if (!origin || allowedHosts.includes(origin)) {
      callback(null, true);
      return;
    }

    callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
  optionsSuccessStatus: 200,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

const corsMiddleware = cors(corsOptions);

export default corsMiddleware;
