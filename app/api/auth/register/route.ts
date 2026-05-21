import { NextRequest, NextResponse } from 'next/server';
import { authService } from '@/lib/services/AuthService';
import { registerSchema } from '@/lib/validators/authValidator';
import { logger } from '@/lib/utils/logger';
import { registerRateLimiter } from '@/middleware/rateLimitMiddleware';

export async function POST(request: NextRequest) {
  try {
    // Apply rate limiting
    const rateLimitResponse = await registerRateLimiter(request);
    if (rateLimitResponse) {
      return rateLimitResponse;
    }

    // Parse request body
    const body = await request.json();

    // Validate input
    const result = registerSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { 
          success: false,
          error: 'Validation failed',
          details: result.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { email, password } = result.data;

    // Register user
    const user = await authService.register(email, password);

    return NextResponse.json(
      {
        success: true,
        message: 'Registration successful',
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    logger.error('Registration endpoint error', error);

    if (error.name === 'ConflictError') {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { success: false, error: 'Registration failed' },
      { status: 500 }
    );
  }
}
