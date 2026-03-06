import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Load environment variables
dotenv.config();

// Import routes
import adminRoutes from './routes/admin.js';
import uploadRoutes from './routes/upload.js';
import memoryRoutes from './routes/memories.js';
import statusRoutes from './routes/status.js';

// Import middleware
import errorHandler from './middleware/errorHandler.js';

// ES Module __dirname equivalent
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create Express app
const app = express();
const PORT = process.env.PORT || 3001;

// ========================================
// Middleware
// ========================================

// CORS configuration
const corsOptions = {
  origin: process.env.NODE_ENV === 'production'
    ? ['https://yourdomain.com', 'https://admin.yourdomain.com']
    : ['http://localhost:3000', 'http://localhost:5173', 'http://localhost:5174'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
};

app.use(cors(corsOptions));

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static files
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// ========================================
// Health Check
// ========================================
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
  });
});

// ========================================
// API Routes
// ========================================
const apiRouter = express.Router();

// Admin routes (auth, dashboard)
apiRouter.use('/admin', adminRoutes);

// Upload routes (file uploads to R2)
apiRouter.use('/upload', uploadRoutes);

// Memory routes (CRUD for memories)
apiRouter.use('/memories', memoryRoutes);

// Status routes (cabin status management)
apiRouter.use('/status', statusRoutes);

// Mount API routes
app.use('/api', apiRouter);

// ========================================
// Admin UI (Static files in production)
// ========================================
if (process.env.NODE_ENV === 'production') {
  const adminUiPath = path.join(__dirname, '../../admin-ui/dist');
  app.use('/admin', express.static(adminUiPath));
  app.get('/admin/*', (req, res) => {
    res.sendFile(path.join(adminUiPath, 'index.html'));
  });
}

// ========================================
// Error Handling
// ========================================
app.use(errorHandler);

// ========================================
// 404 Handler
// ========================================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Not Found',
    message: `Cannot ${req.method} ${req.path}`,
  });
});

// ========================================
// Start Server
// ========================================
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════╗
║                                                        ║
║   ☁️  Cloud Cabin Backend Server                      ║
║                                                        ║
╠════════════════════════════════════════════════════════╣
║   Port: ${PORT}                                      ║
║   Environment: ${process.env.NODE_ENV || 'development'}                      ║
║                                                        ║
║   API Endpoints:                                       ║
║   • http://localhost:${PORT}/api/admin              ║
║   • http://localhost:${PORT}/api/upload             ║
║   • http://localhost:${PORT}/api/memories           ║
║   • http://localhost:${PORT}/api/status             ║
║                                                        ║
║   Health Check:                                        ║
║   • http://localhost:${PORT}/health                 ║
║                                                        ║
╚════════════════════════════════════════════════════════╝
  `);
});

export default app;