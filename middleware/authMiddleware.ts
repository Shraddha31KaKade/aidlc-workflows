import { NextRequest, NextResponse } from 'next/server';
import { authService } from '@/lib/services/AuthService';
import { logger } from '@/lib/utils/logger';

export interface AuthenticatedRequest extends NextRequest {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

/**
 * Authentication middleware - validates JWT token from cookie
 * Attaches user to request if valid
 */
export async function authMiddleware(request: NextRequest): Promise<NextResponse | null> {
  try {
    // Extract token from cookie
    const token = request.cookies.get('auth_token')?.value;

    if (!token) {
      logger.warn('Authentication failed: No token provided');
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    // Validate token and get user
    const user = await authService.validateToken(token);

    // Attach user to request (for API routes)
    // Note: In Next.js App Router, we'll pass user through headers
    const response = NextResponse.next();
    response.headers.set('x-user-id', user.id);
    response.headers.set('x-user-email', user.email);
    response.headers.set('x-user-role', user.role);

    return null; // Continue to next middleware/handler
  } catch (error) {
    logger.warn('Authentication failed', error);
    return NextResponse.json(
      { error: 'Invalid or expired token' },
      { status: 401 }
    );
  }
}
