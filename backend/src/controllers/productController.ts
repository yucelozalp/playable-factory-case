import { Request, Response } from 'express';
import mongoose from 'mongoose';
import { asyncHandler } from '../utils/asyncHandler';
import Product from '../models/Product';
import Category from '../models/Category';
import { PRODUCT_STATUS, SORT_OPTIONS, PAGINATION } from '../config/constants';
import { AuthRequest } from '../middleware/auth';

export const getProducts = asyncHandler(async (req: Request, res: Response) => {
  const page = parseInt(req.query.page as string) || PAGINATION.DEFAULT_PAGE;
  const limit = Math.min(
    parseInt(req.query.limit as string) || PAGINATION.DEFAULT_LIMIT,
    PAGINATION.MAX_LIMIT
  );
  const skip = (page - 1) * limit;


  const filter: any = {};

 
  if (req.query.category) {
    const categoryParam = req.query.category as string;
    

    const categoryQuery = mongoose.Types.ObjectId.isValid(categoryParam)
      ? { $or: [{ _id: categoryParam }, { slug: categoryParam }] }
      : { slug: categoryParam };
    
    const category = await Category.findOne(categoryQuery);
    if (category) {
      filter.category = category._id;
    }
  }

 
  if (req.query.minPrice || req.query.maxPrice) {
    filter.price = {};
    if (req.query.minPrice) {
      filter.price.$gte = parseFloat(req.query.minPrice as string);
    }
    if (req.query.maxPrice) {
      filter.price.$lte = parseFloat(req.query.maxPrice as string);
    }
  }


  if (req.query.minRating) {
    filter.averageRating = { $gte: parseFloat(req.query.minRating as string) };
  }


  if (req.query.search) {
    filter.$text = { $search: req.query.search as string };
  }


  if (!req.query.includeInactive) {
    filter.status = PRODUCT_STATUS.ACTIVE;
    filter.stock = { $gt: 0 };
  }


  let sort: any = {};
  const sortBy = req.query.sort as string;

  switch (sortBy) {
    case SORT_OPTIONS.PRICE_ASC:
      sort.price = 1;
      break;
    case SORT_OPTIONS.PRICE_DESC:
      sort.price = -1;
      break;
    case SORT_OPTIONS.RATING_DESC:
      sort.averageRating = -1;
      break;
    case SORT_OPTIONS.NEWEST:
      sort.createdAt = -1;
      break;
    case SORT_OPTIONS.POPULAR:
      sort.orderCount = -1;
      break;
    default:
      sort.createdAt = -1;
  }

  const [products, total] = await Promise.all([
    Product.find(filter)
      .populate('category', 'name slug')
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .lean(),
    Product.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    data: {
      products,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    },
  });
});

export const getProduct = asyncHandler(async (req: Request, res: Response) => {
  const param = req.params.id;
  

  const query = mongoose.Types.ObjectId.isValid(param)
    ? { $or: [{ _id: param }, { slug: param }] }
    : { slug: param };

  const product = await Product.findOne(query).populate('category', 'name slug');

  if (!product) {
    res.status(404).json({
      success: false,
      message: 'Product not found',
    });
    return;
  }

  res.status(200).json({
    success: true,
    data: { product },
  });
});

export const createProduct = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const product = await Product.create(req.body);

    res.status(201).json({
      success: true,
      data: { product },
    });
  }
);

export const updateProduct = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      res.status(404).json({
        success: false,
        message: 'Product not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: { product },
    });
  }
);

export const deleteProduct = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      res.status(404).json({
        success: false,
        message: 'Product not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
    });
  }
);

export const bulkUpdateProducts = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const { productIds, updates } = req.body;

    if (!productIds || !Array.isArray(productIds) || productIds.length === 0) {
      res.status(400).json({
        success: false,
        message: 'Please provide product IDs',
      });
      return;
    }

    await Product.updateMany({ _id: { $in: productIds } }, updates);

    res.status(200).json({
      success: true,
      message: `${productIds.length} products updated successfully`,
    });
  }
);

export const getFeaturedProducts = asyncHandler(
  async (req: Request, res: Response) => {
    const type = req.query.type as string;
    let filter: any = { status: PRODUCT_STATUS.ACTIVE, stock: { $gt: 0 } };
    let sort: any = {};
    const limit = parseInt(req.query.limit as string) || 10;

    switch (type) {
      case 'most-ordered':
        sort.orderCount = -1;
        break;
      case 'top-rated':
        filter.averageRating = { $gte: 4 };
        sort.averageRating = -1;
        break;
      case 'newest':
        sort.createdAt = -1;
        break;
      default:
        sort.orderCount = -1;
    }

    const products = await Product.find(filter)
      .populate('category', 'name slug')
      .sort(sort)
      .limit(limit)
      .lean();

    res.status(200).json({
      success: true,
      data: { products },
    });
  }
);

