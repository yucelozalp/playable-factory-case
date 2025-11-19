import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import Category from '../models/Category';
import Product from '../models/Product';
import { AuthRequest } from '../middleware/auth';

export const getCategories = asyncHandler(
  async (req: Request, res: Response) => {
    const filter: any = {};

    if (!req.query.includeInactive) {
      filter.isActive = true;
    }

    const categories = await Category.find(filter).sort({ name: 1 }).lean();


    const categoriesWithCount = await Promise.all(
      categories.map(async (category) => {
        const productCount = await Product.countDocuments({ category: category._id });
        return {
          ...category,
          productCount,
        };
      })
    );

    res.status(200).json({
      success: true,
      data: { categories: categoriesWithCount },
    });
  }
);

export const getCategory = asyncHandler(async (req: Request, res: Response) => {
  const category = await Category.findOne({
    $or: [{ _id: req.params.id }, { slug: req.params.id }],
  }).lean();

  if (!category) {
    res.status(404).json({
      success: false,
      message: 'Category not found',
    });
    return;
  }


  const productCount = await Product.countDocuments({ category: category._id });

  res.status(200).json({
    success: true,
    data: { 
      category: {
        ...category,
        productCount,
      }
    },
  });
});

export const createCategory = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const category = await Category.create(req.body);

    res.status(201).json({
      success: true,
      data: { category },
    });
  }
);

export const updateCategory = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!category) {
      res.status(404).json({
        success: false,
        message: 'Category not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: { category },
    });
  }
);

export const deleteCategory = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const category = await Category.findByIdAndDelete(req.params.id);

    if (!category) {
      res.status(404).json({
        success: false,
        message: 'Category not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Category deleted successfully',
    });
  }
);

