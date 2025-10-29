import { Request, Response, NextFunction } from 'express';
import { ApiResponse, ApiError } from '@amazon-marketplace/shared-types';

export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error('Error:', error);

  let statusCode = 500;
  let errorResponse: ApiError = {
    code: 'INTERNAL_ERROR',
    message: 'An unexpected error occurred'
  };

  // Handle specific error types
  if (error.name === 'ValidationError') {
    statusCode = 400;
    errorResponse = {
      code: 'VALIDATION_ERROR',
      message: error.message
    };
  } else if (error.name === 'UnauthorizedError') {
    statusCode = 401;
    errorResponse = {
      code: 'UNAUTHORIZED',
      message: 'Invalid or expired token'
    };
  } else if (error.name === 'ForbiddenError') {
    statusCode = 403;
    errorResponse = {
      code: 'FORBIDDEN',
      message: 'Access denied'
    };
  } else if (error.name === 'NotFoundError') {
    statusCode = 404;
    errorResponse = {
      code: 'NOT_FOUND',
      message: 'Resource not found'
    };
  } else if (error.name === 'ConflictError') {
    statusCode = 409;
    errorResponse = {
      code: 'CONFLICT',
      message: error.message
    };
  }

  const response: ApiResponse = {
    success: false,
    error: errorResponse,
    timestamp: new Date().toISOString()
  };

  res.status(statusCode).json(response);
};

export const logger = (req: Request, res: Response, next: NextFunction): void => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.path} - ${res.statusCode} - ${duration}ms`);
  });
  
  next();
};

export const asyncHandler = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
