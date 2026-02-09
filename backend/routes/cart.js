import express from 'express';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Get user cart
router.get('/', authenticateToken, async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.user.id })
            .populate('products.productId');

        if (!cart) {
            return res.json({
                success: true,
                cart: { products: [] },
                total: 0
            });
        }

        // Calculate total
        const total = cart.products.reduce((sum, item) => {
            return sum + (item.productId.price * item.quantity);
        }, 0);

        res.json({
            success: true,
            cart,
            total
        });
    } catch (error) {
        console.error('Get cart error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error fetching cart'
        });
    }
});

// Add to cart
router.post('/add', authenticateToken, async (req, res) => {
    try {
        const { productId, quantity = 1 } = req.body;

        if (!productId) {
            return res.status(400).json({
                success: false,
                message: 'Product ID is required'
            });
        }

        // Check if product exists
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        // Find or create cart
        let cart = await Cart.findOne({ userId: req.user.id });

        if (!cart) {
            cart = new Cart({
                userId: req.user.id,
                products: [{ productId, quantity }]
            });
        } else {
            // Check if product already in cart
            const existingProductIndex = cart.products.findIndex(
                p => p.productId.toString() === productId
            );

            if (existingProductIndex > -1) {
                // Update quantity
                cart.products[existingProductIndex].quantity += quantity;
            } else {
                // Add new product
                cart.products.push({ productId, quantity });
            }
        }

        cart.updatedAt = Date.now();
        await cart.save();

        const populatedCart = await Cart.findById(cart._id)
            .populate('products.productId');

        res.json({
            success: true,
            message: 'Product added to cart',
            cart: populatedCart
        });
    } catch (error) {
        console.error('Add to cart error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error adding to cart'
        });
    }
});

// Update cart item quantity
router.put('/update', authenticateToken, async (req, res) => {
    try {
        const { productId, quantity } = req.body;

        if (!productId || quantity === undefined) {
            return res.status(400).json({
                success: false,
                message: 'Product ID and quantity are required'
            });
        }

        if (quantity < 0) {
            return res.status(400).json({
                success: false,
                message: 'Quantity cannot be negative'
            });
        }

        const cart = await Cart.findOne({ userId: req.user.id });

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: 'Cart not found'
            });
        }

        if (quantity === 0) {
            // Remove item if quantity is 0
            cart.products = cart.products.filter(
                p => p.productId.toString() !== productId
            );
        } else {
            const productIndex = cart.products.findIndex(
                p => p.productId.toString() === productId
            );

            if (productIndex === -1) {
                return res.status(404).json({
                    success: false,
                    message: 'Product not found in cart'
                });
            }

            cart.products[productIndex].quantity = quantity;
        }

        cart.updatedAt = Date.now();
        await cart.save();

        const populatedCart = await Cart.findById(cart._id)
            .populate('products.productId');

        res.json({
            success: true,
            message: 'Cart updated successfully',
            cart: populatedCart
        });
    } catch (error) {
        console.error('Update cart error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error updating cart'
        });
    }
});

// Remove item from cart
router.delete('/remove/:productId', authenticateToken, async (req, res) => {
    try {
        const { productId } = req.params;

        const cart = await Cart.findOne({ userId: req.user.id });

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: 'Cart not found'
            });
        }

        cart.products = cart.products.filter(
            p => p.productId.toString() !== productId
        );

        cart.updatedAt = Date.now();
        await cart.save();

        const populatedCart = await Cart.findById(cart._id)
            .populate('products.productId');

        res.json({
            success: true,
            message: 'Product removed from cart',
            cart: populatedCart
        });
    } catch (error) {
        console.error('Remove from cart error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error removing from cart'
        });
    }
});

// Clear cart
router.delete('/clear', authenticateToken, async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.user.id });

        if (!cart) {
            return res.json({
                success: true,
                message: 'Cart already empty'
            });
        }

        cart.products = [];
        cart.updatedAt = Date.now();
        await cart.save();

        res.json({
            success: true,
            message: 'Cart cleared successfully',
            cart
        });
    } catch (error) {
        console.error('Clear cart error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error clearing cart'
        });
    }
});

export default router;
