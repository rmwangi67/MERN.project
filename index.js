const express = require('express');
const mongoose = require('mongoose');
const routes = require('./routes/api');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// Parse JSON requests
app.use(express.json());

// CORS configuration
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://13.60.53.118:3000');
  res.header(
    'Access-Control-Allow-Headers',
    'Origin, X-Requested-With, Content-Type, Accept'
  );
  res.header(
    'Access-Control-Allow-Methods',
    'GET, POST, PUT, DELETE, OPTIONS'
  );

  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }

  next();
});

// Application health check
app.get('/health', (req, res) => {
  return res.status(200).json({
    status: 'UP',
    service: 'MERN Todo API'
  });
});

// Database readiness check
app.get('/ready', (req, res) => {
  const connected = mongoose.connection.readyState === 1;

  if (!connected) {
    return res.status(503).json({
      status: 'NOT_READY',
      database: 'DISCONNECTED'
    });
  }

  return res.status(200).json({
    status: 'READY',
    database: 'CONNECTED'
  });
});

// Reject API requests when database is unavailable
app.use('/api', (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      error: 'Database unavailable'
    });
  }

  next();
});

// Todo API routes
app.use('/api', routes);

// Home page
app.get('/', (req, res) => {
  return res.status(200).send('Welcome to Express');
});

// Central error handler
app.use((err, req, res, next) => {
  console.error('Application error:', err);

  if (res.headersSent) {
    return next(err);
  }

  return res.status(500).json({
    error: 'Internal server error'
  });
});

// Connect to MongoDB before starting the server
async function startServer() {
  try {
    if (!process.env.DB) {
      throw new Error('MongoDB connection string is missing');
    }

    await mongoose.connect(process.env.DB, {
      serverSelectionTimeoutMS: 10000
    });

    console.log('Database connected successfully');

    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });

  } catch (error) {
    console.error('Application startup failed:', error.message);
    process.exit(1);
  }
}

// Monitor database disconnections
mongoose.connection.on('disconnected', () => {
  console.error('MongoDB connection lost');
});

startServer();


























