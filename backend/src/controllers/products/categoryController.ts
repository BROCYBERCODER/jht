import { Request, Response } from 'express';
import {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
  CreateCategoryInput,
  UpdateCategoryInput,
} from '../services/categoryService.js';
import { formatResponse } from '../utils/errors.js';
import { asyncHandler } from '../middleware/errorHandler.js';

export const createCategoryController = asyncHandler(async (req: Request, res: Response) => {
  const input: CreateCategoryInput = req.body;
  const result = await createCategory(input);

  const response = formatResponse(201, 'Category created successfully', result);
  res.status(201).json(response);
});

export const getCategoriesController = asyncHandler(async (req: Request, res: Response) => {
  const parentOnly = req.query.parentOnly === 'true';
  const result = await getCategories(parentOnly);

  const response = formatResponse(200, 'Categories retrieved successfully', result);
  res.status(200).json(response);
});

export const getCategoryByIdController = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await getCategoryById(id);

  const response = formatResponse(200, 'Category retrieved successfully', result);
  res.status(200).json(response);
});

export const updateCategoryController = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const input: UpdateCategoryInput = req.body;
  const result = await updateCategory(id, input);

  const response = formatResponse(200, 'Category updated successfully', result);
  res.status(200).json(response);
});

export const deleteCategoryController = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await deleteCategory(id);

  const response = formatResponse(200, result.message, result);
  res.status(200).json(response);
});
