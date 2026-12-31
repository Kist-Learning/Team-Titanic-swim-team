import express from 'express'
import fs from 'fs/promises'
import dotenv from 'dotenv'
import config from './config/config.js'

import ProductRoutes from './routes/product.routes.js'
import connectDB from './config/database.js'
import UserRoutes from './routes/user.routes.js'
import OrderRoutes from './routes/order.routes.js'
import AuthRoutes from './routes/auth.routes.js'
import logger from './middleware/logger.js'

dotenv.config()
const app = express();
// Use this instead of bodyparser
app.use(express.json());
app.use(logger);
connectDB();



app.use('/api',UserRoutes);

app.use('/api/order',OrderRoutes);

app.use('/api/products',ProductRoutes);

app.use('/api/auth',AuthRoutes);



app.listen(config.port, () => {
    console.log(`server running at this port ${config.port}`);
});