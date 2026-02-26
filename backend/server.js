import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import connectDB from './config/db.js';
import router from './routers/employee_routes.js';

// Load Environment Variables
dotenv.config({ path: './config/config.env' });

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// Database Connection
connectDB();

// Port
const port = process.env.PORT || 5000;

// Routes
app.use("/api/v1", router);

// Server Start
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/api/v1`);
});