import { NextRequest, NextResponse } from 'next/server';
import { logger } from '@/lib/utils/logger';

/**
 * Admin middleware - verifies user has ADMIN role
 * Must be used after authMiddleware
 */
export async function adminMiddleware(request: NextRequest): Promise<NextResponse | null> {
  try {
    // Get user role from headers (set by authMiddleware)
    const userRole = request.headers.get('x-user-role');

    if (!userRole) {
      logger.warn('Admin check failed: No user role found');
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    if (userRole !== 'ADMIN') {
      const userId = request.headers.get('x-user-id');
      logger.warn('Admin access denied', { userId, role: userRole });
      return NextResponse.json(
        { error: 'Admin access required' },
        { status: 403 }
      );
    }

    return null; // Continue to next middleware/handler
  } catch (error) {
    logger.error('Admin middleware error', error);
    return NextResponse.json(
      { error: 'Authorization failed' },
      { status: 500 }
    );
  }
}
