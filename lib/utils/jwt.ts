import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-key-change-in-production';
const JWT_EXPIRATION = '7d'; // 7 days

export interface TokenPayload {
  userId: string;
  email: string;
  role: string;
}

export const jwtUtil = {
  /**
   * Sign a JWT token with user payload
   */
  sign(payload: TokenPayload): string {
    return jwt.sign(payload, JWT_SECRET, {
      expiresIn: JWT_EXPIRATION,
      algorithm: 'HS256',
    });
  },

  /**
   * Verify and decode a JWT token
   * @throws Error if token is invalid or expired
   */
  verify(token: string): TokenPayload {
    try {
      const decoded = jwt.verify(token, JWT_SECRET, {
        algorithms: ['HS256'],
      }) as TokenPayload;
      return decoded;
    } catch (error) {
      if (error instanceof jwt.TokenExpiredError) {
        throw new Error('Token expired');
      }
      if (error instanceof jwt.JsonWebTokenError) {
        throw new Error('Invalid token');
      }
      throw new Error('Token verification failed');
    }
  },

  /**
   * Decode a JWT token without verification (for debugging)
   */
  decode(token: string): TokenPayload | null {
    try {
      const decoded = jwt.decode(token) as TokenPayload;
      return decoded;
    } catch {
      return null;
    }
  },
};
