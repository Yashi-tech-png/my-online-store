const express = require('express');
const app = express();
const PORT = 3000;

// Our store products
const products = [
    { id: 1, name: "Awesome T-Shirt", price: 25, description: "Comfortable cotton t-shirt" },
    { id: 2, name: "Cool Coffee Mug", price: 15, description: "Perfect for your morning coffee" },
    { id: 3, name: "Stylish Notebook", price: 12, description: "Write down your ideas" }
];

// This lets our frontend talk to our backend
app.use(express.json());

// Route to get all products
app.get('/products', (req, res) => {
    res.json(products);
});

// Simple welcome message
app.get('/', (req, res) => {
    res.send('🛍️ Welcome to our Online Store Backend!');
});

// Start the server
app.listen(PORT, () => {
    console.log(`🎉 Store server running at: http://localhost:${PORT}`);
    console.log(`📦 Products available at: http://localhost:3000/products`);
    console.log(`🏠 Home page at: http://localhost:3000/`);
});