import mongoose, { Schema, Document, Types } from 'mongoose';
import { PRODUCT_STATUS } from '../config/constants';

export interface IProduct extends Document {
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  category: Types.ObjectId;
  images: string[];
  stock: number;
  sku: string;
  specifications: Map<string, string>;
  status: typeof PRODUCT_STATUS[keyof typeof PRODUCT_STATUS];
  averageRating: number;
  reviewCount: number;
  orderCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const productSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    description: {
      type: String,
      required: [true, 'Product description is required'],
    },
    price: {
      type: Number,
      required: [true, 'Product price is required'],
      min: [0, 'Price cannot be negative'],
    },
    compareAtPrice: {
      type: Number,
      min: [0, 'Compare at price cannot be negative'],
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Product category is required'],
    },
    images: {
      type: [String],
      default: [],
    },
    stock: {
      type: Number,
      required: [true, 'Stock quantity is required'],
      min: [0, 'Stock cannot be negative'],
      default: 0,
    },
    sku: {
      type: String,
      required: [true, 'SKU is required'],
      unique: true,
      uppercase: true,
    },
    specifications: {
      type: Map,
      of: String,
      default: new Map(),
    },
    status: {
      type: String,
      enum: Object.values(PRODUCT_STATUS),
      default: PRODUCT_STATUS.ACTIVE,
    },
    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    reviewCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    orderCount: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);


productSchema.index({ category: 1, status: 1 });
productSchema.index({ name: 'text', description: 'text' });
productSchema.index({ averageRating: -1 });
productSchema.index({ orderCount: -1 });
productSchema.index({ price: 1 });

productSchema.pre('save', function (next) {
  if (this.stock === 0 && this.status === PRODUCT_STATUS.ACTIVE) {
    this.status = PRODUCT_STATUS.OUT_OF_STOCK;
  } else if (this.stock > 0 && this.status === PRODUCT_STATUS.OUT_OF_STOCK) {
    this.status = PRODUCT_STATUS.ACTIVE;
  }
  next();
});

export default mongoose.model<IProduct>('Product', productSchema);

