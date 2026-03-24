import 'dotenv/config';
import express from 'express';
import connectDB from './config/db.js';
import productRoutes from './routes/productRoutes.js';

const app = express();

// connect to database
connectDB();

// middleware
app.use(express.json());

// routes
app.use('/api/products', productRoutes);


const PORT = process.env.PORT || 5000; //
app.listen(PORT, () => { // listens on the specified port
    console.log(`Server running on port ${PORT}`); // logs the port number
});