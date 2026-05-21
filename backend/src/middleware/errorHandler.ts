import { Request, Response, NextFunction } from 'express';
import { ApiError, formatResponse } from '../utils/errors.js';

export const errorHandler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error('[Error]', error);

  let statusCode = 500;
  let message = 'Internal server error';
  let errors: any[] | undefined;

  if (error instanceof ApiError) {
    statusCode = error.statusCode;
    message = error.message;
    errors = error.errors;
  } else if (error instanceof SyntaxError) {
    statusCode = 400;
    message = 'Invalid request body';
  }

  const response = formatResponse(statusCode, message, undefined, errors);
  res.status(statusCode).json(response);
};

export const asyncHandler = (
  fn: (req: Request, res: Response, next: NextFunction) => Promise<void>
) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
