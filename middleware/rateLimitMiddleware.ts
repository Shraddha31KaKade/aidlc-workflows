import { NextRequest, NextResponse } from 'next/server';
import { logger } from '@/lib/utils/logger';

interface RateLimitRecord {
  count: number;
  resetTime: number;
}

// In-memory rate limit store (simple implementation for demo)
// In production, use Redis or similar distributed cache
const rateLimitStore = new Map<string, RateLimitRecord>();

// Cleanup old entries every 5 minutes
setInterval(() => {
  const now = Date.now();
  for (const [key, record] of rateLimitStore.entries()) {
    if (now > record.resetTime) {
      rateLimitStore.delete(key);
    }
  }
}, 5 * 60 * 1000);

/**
 * Rate limiting middleware
 * @param maxAttempts - Maximum number of attempts allowed
 * @param windowMs - Time window in milliseconds
 */
export function createRateLimiter(maxAttempts: number, windowMs: number) {
  return async (request: NextRequest): Promise<NextResponse | null> => {
    try {
      // Get client IP
      const ip = request.headers.get('x-forwarded-for') || 
                 request.headers.get('x-real-ip') || 
                 'unknown';

      const key = `${ip}:${request.nextUrl.pathname}`;
      const now = Date.now();

      const record = rateLimitStore.get(key);

      if (!record || now > record.resetTime) {
        // New window - reset counter
        rateLimitStore.set(key, {
          count: 1,
          resetTime: now + windowMs,
        });
        return null; // Continue
      }

      if (record.count >= maxAttempts) {
        // Rate limit exceeded
        logger.warn('Rate limit exceeded', { ip, path: request.nextUrl.pathname });
        return NextResponse.json(
          { 
            error: 'Too many attempts. Please try again later.',
            retryAfter: Math.ceil((record.resetTime - now) / 1000),
          },
          { status: 429 }
        );
      }

      // Increment counter
      record.count++;
      return null; // Continue
    } catch (error) {
      logger.error('Rate limit middleware error', error);
      return null; // Continue on error (fail open)
    }
  };
}

// Pre-configured rate limiters
export const loginRateLimiter = createRateLimiter(10, 15 * 60 * 1000); // 10 attempts per 15 minutes
export const registerRateLimiter = createRateLimiter(5, 15 * 60 * 1000); // 5 attempts per 15 minutes
