const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes');

const path = require('path');

const app = express();

// Set static folder
app.use(express.static(path.join(__dirname, '../public')));

// Body parser
app.use(express.json());

// Set security headers
app.use(helmet());

// Enable CORS
app.use(cors());

// Mount routers
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);

// Basic route
// app.get('/', (req, res) => {
//     res.send('Product Catalog API is running...');
// });

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        error: 'Server Error'
    });
});

module.exports = app;
