import express from 'express';
import Product from '../models/Product.js';
import { authenticateToken, isAdmin } from '../middleware/auth.js';

const router = express.Router();

// Get all products
router.get('/', async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        res.json({
            success: true,
            count: products.length,
            products
        });
    } catch (error) {
        console.error('Get products error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error fetching products'
        });
    }
});

// Get products by category
router.get('/category/:category', async (req, res) => {
    try {
        const { category } = req.params;
        const validCategories = ['gold', 'rosegold', 'silver', 'traditional'];

        if (!validCategories.includes(category.toLowerCase())) {
            return res.status(400).json({
                success: false,
                message: 'Invalid category'
            });
        }

        const products = await Product.find({
            category: category.toLowerCase()
        }).sort({ createdAt: -1 });

        res.json({
            success: true,
            category,
            count: products.length,
            products
        });
    } catch (error) {
        console.error('Get products by category error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error fetching products'
        });
    }
});

// Get single product by ID
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        res.json({
            success: true,
            product
        });
    } catch (error) {
        console.error('Get product error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error fetching product'
        });
    }
});

// Add new product (Admin only)
router.post('/', authenticateToken, isAdmin, async (req, res) => {
    try {
        const { name, category, price, image, description, stock } = req.body;

        if (!name || !category || !price || !image || !description) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }

        const product = new Product({
            name,
            category: category.toLowerCase(),
            price,
            image,
            description,
            stock: stock || 100
        });

        await product.save();

        res.status(201).json({
            success: true,
            message: 'Product added successfully',
            product
        });
    } catch (error) {
        console.error('Add product error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error adding product'
        });
    }
});

export default router;
