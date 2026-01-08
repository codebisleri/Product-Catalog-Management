const fs = require('fs');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load env vars
dotenv.config();

// Load models
const Product = require('./src/models/Product');
const User = require('./src/models/User');

// Connect to DB
mongoose.connect(process.env.MONGODB_URI);

// Read JSON files
const products = [
    {
        name: "iPhone 13",
        description: "Latest Apple smartphone with A15 Bionic chip",
        price: 799,
        category: "Electronics",
        stock: 50
    },
    {
        name: "Sennheiser HD 660S",
        description: "Open-back dynamic headphones for audiophiles",
        price: 499,
        category: "Electronics",
        stock: 20
    },
    {
        name: "Nike Air Max 270",
        description: "Comfortable and stylish running shoes",
        price: 150,
        category: "Footwear",
        stock: 100
    },
    {
        name: "Samsung Galaxy S21",
        description: "Powerful Android flagship with 108MP camera",
        price: 699,
        category: "Electronics",
        stock: 30
    },
    {
        name: "Adidas Ultraboost",
        description: "Responsive running shoes with Boost cushioning",
        price: 180,
        category: "Footwear",
        stock: 80
    },
    {
        name: "Logitech MX Master 3",
        description: "Advanced wireless mouse for productivity",
        price: 99,
        category: "Accessories",
        stock: 150
    },
    {
        name: "Dell XPS 13",
        description: "Compact and powerful laptop with InfinityEdge display",
        price: 1200,
        category: "Electronics",
        stock: 15
    },
    {
        name: "Sony WH-1000XM4",
        description: "Industry-leading noise cancelling wireless headphones",
        price: 348,
        category: "Electronics",
        stock: 45
    },
    {
        name: "Levi's 501 Original Fit Jeans",
        description: "Classic straight leg denim jeans",
        price: 60,
        category: "Apparel",
        stock: 200
    },
    {
        name: "Kindle Paperwhite",
        description: "Waterproof e-reader with high-resolution display",
        price: 139,
        category: "Electronics",
        stock: 60
    },
    {
        name: "Patagonia Torrentshell 3L Jacket",
        description: "Waterproof and breathable rain jacket",
        price: 149,
        category: "Apparel",
        stock: 40
    }
];

// Import into DB
const importData = async () => {
    try {
        await Product.create(products);
        console.log('Data Imported...');
        process.exit();
    } catch (err) {
        console.error(err);
    }
};

// Delete data
const deleteData = async () => {
    try {
        await Product.deleteMany();
        await User.deleteMany();
        console.log('Data Destroyed...');
        process.exit();
    } catch (err) {
        console.error(err);
    }
};

if (process.argv[2] === '-i') {
    importData();
} else if (process.argv[2] === '-d') {
    deleteData();
}
