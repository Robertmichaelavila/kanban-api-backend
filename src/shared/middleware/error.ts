import { Request, Response, NextFunction } from 'express';
import { formatZodError } from '../utils/zod-error';
import { logger } from '@/shared/logger';
import { AppError } from '@/shared/errors/appError';
import { ZodError } from 'zod';

export function errorMiddleware(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) {
  logger.error(err);

  if (err instanceof ZodError) {
    return res.status(400).json({ errors: formatZodError(err) });
  }

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ error: err.message });
  }

  // Prisma errors (ex: P2002 unique constraint)
  if (err.code === 'P2002') {
    return res.status(409).json({ error: 'Duplicate entry' });
  }

  return res.status(500).json({
    error: err.message || 'Internal error'
  });
}