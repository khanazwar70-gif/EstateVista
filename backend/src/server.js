const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const corsMiddleware = require('./middleware/cors');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

// Create Express app
const app = express();

// Middleware
app.use(corsMiddleware);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Define routes
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to EstateVista API' });
});

// Import routes
const propertyRoutes = require('./routes/propertyRoutes');
const locationRoutes = require('./routes/locationRoutes');
const propertyTypeRoutes = require('./routes/propertyTypeRoutes');
const authRoutes = require('./routes/authRoutes');

// Mount routers
app.use('/api/properties', propertyRoutes);
app.use('/api/locations', locationRoutes);
app.use('/api/property-types', propertyTypeRoutes);
app.use('/api/auth', authRoutes);

// Set port and start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});