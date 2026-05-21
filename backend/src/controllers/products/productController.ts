import { Request, Response } from 'express';
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  CreateProductInput,
  UpdateProductInput,
} from '../services/productService.js';
import { formatResponse } from '../utils/errors.js';
import { asyncHandler } from '../middleware/errorHandler.js';

export const createProductController = asyncHandler(async (req: Request, res: Response) => {
  const input: CreateProductInput = req.body;
  const result = await createProduct(input);

  const response = formatResponse(201, 'Product created successfully', result);
  res.status(201).json(response);
});

export const getProductsController = asyncHandler(async (req: Request, res: Response) => {
  const filters = {
    categoryId: req.query.categoryId as string,
    brandId: req.query.brandId as string,
    search: req.query.search as string,
    skip: req.query.skip ? parseInt(req.query.skip as string) : 0,
    take: req.query.take ? parseInt(req.query.take as string) : 20,
  };

  const result = await getProducts(filters);

  const response = formatResponse(200, 'Products retrieved successfully', result);
  res.status(200).json(response);
});

export const getProductByIdController = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await getProductById(id);

  const response = formatResponse(200, 'Product retrieved successfully', result);
  res.status(200).json(response);
});

export const updateProductController = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const input: UpdateProductInput = req.body;
  const result = await updateProduct(id, input);

  const response = formatResponse(200, 'Product updated successfully', result);
  res.status(200).json(response);
});

export const deleteProductController = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await deleteProduct(id);

  const response = formatResponse(200, result.message, result);
  res.status(200).json(response);
});
