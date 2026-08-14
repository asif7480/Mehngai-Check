import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name is too long'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string().min(1, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export const priceSubmissionSchema = z.object({
  product: z.string().min(1, 'Please select a product'),
  city: z.string().min(1, 'Please select a city'),
  area: z.string().min(1, 'Please select an area'),
  price: z.number({ invalid_type_error: 'Price must be a number' }).positive('Price must be greater than 0'),
  shopName: z.string().optional(),
});

export const priceCheckSchema = z.object({
  price: z.number({ invalid_type_error: 'Enter a valid price' }).positive('Price must be greater than 0'),
});

export const productSchema = z.object({
  name: z.string().min(2, 'Product name is required').max(100),
  brand: z.string().optional(),
  category: z.string().min(1, 'Category is required'),
  quantity: z.string().min(1, 'Quantity is required'),
  unit: z.string().min(1, 'Unit is required'),
});

export const categorySchema = z.object({
  name: z.string().min(2, 'Category name is required').max(50),
});
