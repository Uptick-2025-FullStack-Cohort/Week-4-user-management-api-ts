import express, { Request, Response } from 'express';
import cors from 'cors';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

// Import database connection and routes
import connectDB from './config/database';
import userRoutes from './routes/userRoutes';

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, '../public')));

// Debug route to check if server is responding
app.get('/debug', (req: Request, res: Response) => {
  res.json({ message: 'Server is responding' });
});

// Root route
app.get('/', (req: Request, res: Response) => {
  res.json({
    message: 'Welcome to the CRUD API with MongoDB and TypeScript',
    endpoints: {
      users: '/api/users',
    },
  });
});

// Routes - Make sure this is after the middleware and before starting the server
app.use('/api/users', userRoutes);

// Connect to database and start server
const startServer = async () => {
  try {
    // Connect to MongoDB
    await connectDB();

    // Start the server
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
      console.log(`Access the web interface at http://localhost:${PORT}`);
      console.log(`API endpoints available at http://localhost:${PORT}/api/users`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1); // Exit with failure
  }
};

startServer();
