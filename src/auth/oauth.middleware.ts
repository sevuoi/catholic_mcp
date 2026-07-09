/**
 * OAuth Authentication Middleware
 */

import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { OAUTH_CONFIG } from './oauth.config.js';

/**
 * Verify OAuth token middleware
 */
export function verifyToken(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({
      error: 'unauthorized',
      error_description: 'Missing or invalid authorization header',
    });
    return;
  }

  const token = authHeader.substring(7);

  try {
    const decoded = jwt.verify(token, OAUTH_CONFIG.jwtSecret);
    (req as any).user = decoded;
    next();
  } catch (error) {
    res.status(401).json({
      error: 'invalid_token',
      error_description: 'Token is invalid or expired',
    });
  }
}

/**
 * Optional token verification (allows unauthenticated access)
 */
export function optionalToken(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7);
    try {
      const decoded = jwt.verify(token, OAUTH_CONFIG.jwtSecret);
      (req as any).user = decoded;
    } catch (error) {
      // Invalid token, but continue anyway
    }
  }

  next();
}
