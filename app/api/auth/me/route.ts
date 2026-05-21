import { NextRequest, NextResponse } from 'next/server';
import { authService } from '@/lib/services/AuthService';
import { logger } from '@/lib/utils/logger';

export async function GET(request: NextRequest) {
  try {
    // Extract token from cookie
    const token = request.cookies.get('auth_token')?.value;

    if (!token) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    // Validate token and get user
    const user = await authService.validateToken(token);

    return NextResponse.json(
      {
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    logger.error('Get current user error', error);
    return NextResponse.json(
      { error: 'Invalid or expired token' },
      { status: 401 }
    );
  }
}
