import express from 'express';
import Order from '../models/Order.js';
import Payment from '../models/Payment.js';
import Cart from '../models/Cart.js';
import User from '../models/User.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Create order
router.post('/create', authenticateToken, async (req, res) => {
    try {
        const { products, totalAmount, paymentMethod, shippingAddress } = req.body;

        if (!products || !products.length) {
            return res.status(400).json({
                success: false,
                message: 'No products in order'
            });
        }

        if (!paymentMethod || !['upi', 'card', 'cod'].includes(paymentMethod)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid payment method'
            });
        }

        // Use user's address if not provided
        let address = shippingAddress;
        if (!address) {
            const user = await User.findById(req.user.id);
            address = user.address;
        }

        // Create order
        const order = new Order({
            userId: req.user.id,
            products,
            totalAmount,
            paymentMethod,
            shippingAddress: address,
            paymentStatus: paymentMethod === 'cod' ? 'pending' : 'completed'
        });

        await order.save();

        // Create payment record
        const payment = new Payment({
            orderId: order._id,
            paymentMethod,
            paymentStatus: paymentMethod === 'cod' ? 'pending' : 'completed',
            transactionId: paymentMethod !== 'cod' ? `TXN${Date.now()}${Math.random().toString(36).substr(2, 9).toUpperCase()}` : null,
            amount: totalAmount
        });

        await payment.save();

        // Clear user's cart
        await Cart.findOneAndUpdate(
            { userId: req.user.id },
            { products: [], updatedAt: Date.now() }
        );

        res.status(201).json({
            success: true,
            message: 'Order placed successfully',
            order,
            payment
        });
    } catch (error) {
        console.error('Create order error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error creating order'
        });
    }
});

// Get user orders
router.get('/my-orders', authenticateToken, async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.user.id })
            .populate('products.productId')
            .sort({ orderDate: -1 });

        res.json({
            success: true,
            count: orders.length,
            orders
        });
    } catch (error) {
        console.error('Get orders error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error fetching orders'
        });
    }
});

// Get single order
router.get('/:orderId', authenticateToken, async (req, res) => {
    try {
        const order = await Order.findById(req.params.orderId)
            .populate('products.productId')
            .populate('userId', 'name email phone');

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }

        // Check if order belongs to user
        if (order.userId._id.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: 'Access denied'
            });
        }

        const payment = await Payment.findOne({ orderId: order._id });

        res.json({
            success: true,
            order,
            payment
        });
    } catch (error) {
        console.error('Get order error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error fetching order'
        });
    }
});

// Update payment status (for simulation)
router.put('/payment/:orderId', authenticateToken, async (req, res) => {
    try {
        const { status } = req.body;

        if (!['pending', 'completed', 'failed'].includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid payment status'
            });
        }

        const order = await Order.findById(req.params.orderId);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }

        order.paymentStatus = status;
        await order.save();

        const payment = await Payment.findOne({ orderId: order._id });
        if (payment) {
            payment.paymentStatus = status;
            await payment.save();
        }

        res.json({
            success: true,
            message: 'Payment status updated',
            order,
            payment
        });
    } catch (error) {
        console.error('Update payment error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error updating payment'
        });
    }
});

export default router;
