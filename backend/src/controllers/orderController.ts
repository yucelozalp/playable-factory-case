import { Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { AuthRequest } from '../middleware/auth';
import Order from '../models/Order';
import Cart from '../models/Cart';
import Product from '../models/Product';
import { ORDER_STATUS, PAYMENT_STATUS } from '../config/constants';

const generateOrderNumber = (): string => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `ORD-${timestamp}-${random}`;
};

export const createOrder = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const { shippingAddress, paymentMethod } = req.body;

    const cart = await Cart.findOne({ user: req.user!._id }).populate(
      'items.product'
    );

    if (!cart || cart.items.length === 0) {
      res.status(400).json({
        success: false,
        message: 'Cart is empty',
      });
      return;
    }

   
    let subtotal = 0;
    const orderItems = [];

    for (const item of cart.items) {
      const product: any = item.product;

      if (!product || product.stock < item.quantity) {
        res.status(400).json({
          success: false,
          message: `Insufficient stock for ${product?.name || 'product'}`,
        });
        return;
      }

      subtotal += product.price * item.quantity;
      orderItems.push({
        product: product._id,
        name: product.name,
        quantity: item.quantity,
        price: product.price,
        image: product.images[0] || '',
      });
    }

    const tax = subtotal * 0.20;
    const shippingCost = subtotal > 100 ? 0 : 10; 
    const total = subtotal + tax + shippingCost;

    const order = await Order.create({
      orderNumber: generateOrderNumber(),
      user: req.user!._id,
      items: orderItems,
      shippingAddress,
      paymentMethod: paymentMethod || 'card',
      paymentStatus: PAYMENT_STATUS.COMPLETED, 
      orderStatus: ORDER_STATUS.PENDING,
      subtotal,
      tax,
      shippingCost,
      total,
    });


    for (const item of cart.items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity, orderCount: 1 },
      });
    }

    
    cart.items = [];
    await cart.save();

    res.status(201).json({
      success: true,
      data: { order },
    });
  }
);

export const getOrders = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    const filter: any = { user: req.user!._id };

    const [orders, total] = await Promise.all([
      Order.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Order.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      data: {
        orders,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      },
    });
  }
);

export const getOrder = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    
    const query: any = { _id: req.params.id };
    
    if (req.user!.role !== 'admin') {
      query.user = req.user!._id;
    }
    
    const order = await Order.findOne(query).populate('items.product', 'name slug');

    if (!order) {
      res.status(404).json({
        success: false,
        message: 'Order not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: { order },
    });
  }
);


export const getAllOrders = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const skip = (page - 1) * limit;

    const filter: any = {};

    if (req.query.status) {
      filter.orderStatus = req.query.status;
    }

    const [orders, total] = await Promise.all([
      Order.find(filter)
        .populate('user', 'firstName lastName email')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Order.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      data: {
        orders,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      },
    });
  }
);


export const updateOrderStatus = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const { orderStatus } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { orderStatus },
      { new: true, runValidators: true }
    );

    if (!order) {
      res.status(404).json({
        success: false,
        message: 'Order not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: { order },
    });
  }
);

