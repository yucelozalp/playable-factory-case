import { Response } from 'express';
import mongoose from 'mongoose';
import { asyncHandler } from '../utils/asyncHandler';
import { AuthRequest } from '../middleware/auth';
import Review from '../models/Review';
import Product from '../models/Product';

export const getProductReviews = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const { productId } = req.params;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    
    const query = mongoose.Types.ObjectId.isValid(productId)
      ? { $or: [{ _id: productId }, { slug: productId }] }
      : { slug: productId };

   
    const product = await Product.findOne(query);

    if (!product) {
      res.status(404).json({
        success: false,
        message: 'Product not found',
      });
      return;
    }

    const [reviews, total] = await Promise.all([
      Review.find({ product: product._id })
        .populate('user', 'firstName lastName')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Review.countDocuments({ product: product._id }),
    ]);

    res.status(200).json({
      success: true,
      data: {
        reviews,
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

export const createReview = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const { productId, rating, comment } = req.body;

    const product = await Product.findById(productId);

    if (!product) {
      res.status(404).json({
        success: false,
        message: 'Product not found',
      });
      return;
    }

    const existingReview = await Review.findOne({
      product: productId,
      user: req.user!._id,
    });

    if (existingReview) {
      res.status(400).json({
        success: false,
        message: 'You have already reviewed this product',
      });
      return;
    }

    const review = await Review.create({
      product: productId,
      user: req.user!._id,
      rating,
      comment,
    });

    
    const reviews = await Review.find({ product: productId });
    const averageRating =
      reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

    await Product.findByIdAndUpdate(productId, {
      averageRating: Math.round(averageRating * 10) / 10,
      reviewCount: reviews.length,
    });

    const populatedReview = await Review.findById(review._id).populate(
      'user',
      'firstName lastName'
    );

    res.status(201).json({
      success: true,
      data: { review: populatedReview },
    });
  }
);

export const updateReview = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const { rating, comment } = req.body;

    const review = await Review.findOne({
      _id: req.params.id,
      user: req.user!._id,
    });

    if (!review) {
      res.status(404).json({
        success: false,
        message: 'Review not found',
      });
      return;
    }

    review.rating = rating || review.rating;
    review.comment = comment || review.comment;
    await review.save();

    
    const reviews = await Review.find({ product: review.product });
    const averageRating =
      reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

    await Product.findByIdAndUpdate(review.product, {
      averageRating: Math.round(averageRating * 10) / 10,
    });

    res.status(200).json({
      success: true,
      data: { review },
    });
  }
);

export const deleteReview = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const review = await Review.findOne({
      _id: req.params.id,
      user: req.user!._id,
    });

    if (!review) {
      res.status(404).json({
        success: false,
        message: 'Review not found',
      });
      return;
    }

    const productId = review.product;
    await review.deleteOne();

   
    const reviews = await Review.find({ product: productId });
    const averageRating =
      reviews.length > 0
        ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        : 0;

    await Product.findByIdAndUpdate(productId, {
      averageRating: Math.round(averageRating * 10) / 10,
      reviewCount: reviews.length,
    });

    res.status(200).json({
      success: true,
      message: 'Review deleted successfully',
    });
  }
);

