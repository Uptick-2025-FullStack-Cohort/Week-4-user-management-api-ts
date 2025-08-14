"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const path_1 = __importDefault(require("path"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
// Import database connection and routes
const database_1 = __importDefault(require("./config/database"));
const userRoutes_1 = __importDefault(require("./routes/userRoutes"));
// Initialize Express app
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
// Middleware
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Serve static files from the public directory
app.use(express_1.default.static(path_1.default.join(__dirname, '../public')));
// Debug route to check if server is responding
app.get('/debug', (req, res) => {
    res.json({ message: 'Server is responding' });
});
// Root route
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to the CRUD API with MongoDB and TypeScript',
        endpoints: {
            users: '/api/users',
        },
    });
});
// Routes - Make sure this is after the middleware and before starting the server
app.use('/api/users', userRoutes_1.default);
// Connect to database and start server
const startServer = async () => {
    try {
        // Connect to MongoDB
        await (0, database_1.default)();
        // Start the server
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
            console.log(`Access the web interface at http://localhost:${PORT}`);
            console.log(`API endpoints available at http://localhost:${PORT}/api/users`);
        });
    }
    catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1); // Exit with failure
    }
};
startServer();
