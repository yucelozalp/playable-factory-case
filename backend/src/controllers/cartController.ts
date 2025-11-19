import { Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { AuthRequest } from '../middleware/auth';
import Cart from '../models/Cart';
import Product from '../models/Product';

export const getCart = asyncHandler(async (req: AuthRequest, res: Response) => {
  let cart = await Cart.findOne({ user: req.user!._id }).populate({
    path: 'items.product',
    select: 'name price images stock status',
  });

  if (!cart) {
    cart = await Cart.create({ user: req.user!._id, items: [] });
  }

  res.status(200).json({
    success: true,
    data: { cart },
  });
});

export const addToCart = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const { productId, quantity } = req.body;

    if (!productId || !quantity || quantity < 1) {
      res.status(400).json({
        success: false,
        message: 'Please provide valid product ID and quantity',
      });
      return;
    }

    const product = await Product.findById(productId);

    if (!product) {
      res.status(404).json({
        success: false,
        message: 'Product not found',
      });
      return;
    }

    if (product.stock < quantity) {
      res.status(400).json({
        success: false,
        message: 'Insufficient stock',
      });
      return;
    }

    let cart = await Cart.findOne({ user: req.user!._id });

    if (!cart) {
      cart = await Cart.create({
        user: req.user!._id,
        items: [{ product: productId, quantity }],
      });
    } else {
      const itemIndex = cart.items.findIndex(
        (item) => item.product.toString() === productId
      );

      if (itemIndex > -1) {
        cart.items[itemIndex].quantity += quantity;
      } else {
        cart.items.push({ product: productId, quantity });
      }

      await cart.save();
    }

    cart = await Cart.findById(cart._id).populate({
      path: 'items.product',
      select: 'name price images stock status',
    });

    res.status(200).json({
      success: true,
      data: { cart },
    });
  }
);

export const updateCartItem = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const { productId, quantity } = req.body;

    if (!productId || quantity < 0) {
      res.status(400).json({
        success: false,
        message: 'Please provide valid product ID and quantity',
      });
      return;
    }

    const cart = await Cart.findOne({ user: req.user!._id });

    if (!cart) {
      res.status(404).json({
        success: false,
        message: 'Cart not found',
      });
      return;
    }

    if (quantity === 0) {
      cart.items = cart.items.filter(
        (item) => item.product.toString() !== productId
      );
    } else {
      const product = await Product.findById(productId);

      if (!product || product.stock < quantity) {
        res.status(400).json({
          success: false,
          message: 'Insufficient stock',
        });
        return;
      }

      const itemIndex = cart.items.findIndex(
        (item) => item.product.toString() === productId
      );

      if (itemIndex > -1) {
        cart.items[itemIndex].quantity = quantity;
      } else {
        res.status(404).json({
          success: false,
          message: 'Item not found in cart',
        });
        return;
      }
    }

    await cart.save();

    const updatedCart = await Cart.findById(cart._id).populate({
      path: 'items.product',
      select: 'name price images stock status',
    });

    res.status(200).json({
      success: true,
      data: { cart: updatedCart },
    });
  }
);

export const removeFromCart = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const { productId } = req.params;

    const cart = await Cart.findOne({ user: req.user!._id });

    if (!cart) {
      res.status(404).json({
        success: false,
        message: 'Cart not found',
      });
      return;
    }

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId
    );

    await cart.save();

    const updatedCart = await Cart.findById(cart._id).populate({
      path: 'items.product',
      select: 'name price images stock status',
    });

    res.status(200).json({
      success: true,
      data: { cart: updatedCart },
    });
  }
);

export const clearCart = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const cart = await Cart.findOne({ user: req.user!._id });

    if (!cart) {
      res.status(404).json({
        success: false,
        message: 'Cart not found',
      });
      return;
    }

    cart.items = [];
    await cart.save();

    res.status(200).json({
      success: true,
      message: 'Cart cleared successfully',
    });
  }
);

