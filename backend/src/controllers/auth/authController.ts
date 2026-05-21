import { Request, Response } from 'express';
import { register, login, getCurrentUser, RegisterInput, LoginInput } from '../services/authService.js';
import { formatResponse } from '../utils/errors.js';
import { asyncHandler } from '../middleware/errorHandler.js';

export const registerController = asyncHandler(async (req: Request, res: Response) => {
  const input: RegisterInput = req.body;
  const result = await register(input);
  
  const response = formatResponse(201, 'User registered successfully', result);
  res.status(201).json(response);
});

export const loginController = asyncHandler(async (req: Request, res: Response) => {
  const input: LoginInput = req.body;
  const result = await login(input);
  
  const response = formatResponse(200, 'Login successful', result);
  res.status(200).json(response);
});

export const meController = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) {
    throw new Error('User not authenticated');
  }

  const result = await getCurrentUser(req.user.id);
  
  const response = formatResponse(200, 'User retrieved successfully', result);
  res.status(200).json(response);
});

export const logoutController = asyncHandler(async (req: Request, res: Response) => {
  // Logout is typically handled on the client side by removing the token
  // This is just a confirmation endpoint
  const response = formatResponse(200, 'Logged out successfully');
  res.status(200).json(response);
});
