import { prisma } from '@/lib/utils/prisma';
import { passwordUtil } from '@/lib/utils/password';
import { jwtUtil, TokenPayload } from '@/lib/utils/jwt';
import { logger } from '@/lib/utils/logger';
import { User, Role } from '@prisma/client';

export class AuthenticationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AuthenticationError';
  }
}

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

export class ConflictError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ConflictError';
  }
}

export class AuthService {
  /**
   * Register a new user
   */
  async register(email: string, password: string): Promise<Omit<User, 'password'>> {
    try {
      // Check if user already exists
      const existingUser = await prisma.user.findUnique({
        where: { email },
      });

      if (existingUser) {
        throw new ConflictError('Email already registered');
      }

      // Hash password
      const hashedPassword = await passwordUtil.hash(password);

      // Create user
      const user = await prisma.user.create({
        data: {
          email,
          password: hashedPassword,
          role: Role.CUSTOMER,
        },
      });

      logger.info('User registered successfully', { userId: user.id, email: user.email });

      // Return user without password
      const { password: _, ...userWithoutPassword } = user;
      return userWithoutPassword;
    } catch (error) {
      if (error instanceof ConflictError) {
        throw error;
      }
      logger.error('Registration failed', error);
      throw new Error('Registration failed');
    }
  }

  /**
   * Authenticate user and generate JWT token
   */
  async login(email: string, password: string): Promise<{ user: Omit<User, 'password'>; token: string }> {
    try {
      // Find user by email
      const user = await prisma.user.findUnique({
        where: { email },
      });

      if (!user) {
        throw new AuthenticationError('Invalid email or password');
      }

      // Verify password
      const isValidPassword = await passwordUtil.verify(password, user.password);

      if (!isValidPassword) {
        throw new AuthenticationError('Invalid email or password');
      }

      // Generate JWT token
      const tokenPayload: TokenPayload = {
        userId: user.id,
        email: user.email,
        role: user.role,
      };

      const token = jwtUtil.sign(tokenPayload);

      logger.info('User logged in successfully', { userId: user.id, email: user.email });

      // Return user without password
      const { password: _, ...userWithoutPassword } = user;
      return { user: userWithoutPassword, token };
    } catch (error) {
      if (error instanceof AuthenticationError) {
        throw error;
      }
      logger.error('Login failed', error);
      throw new Error('Login failed');
    }
  }

  /**
   * Validate JWT token and return user
   */
  async validateToken(token: string): Promise<Omit<User, 'password'>> {
    try {
      // Verify token
      const payload = jwtUtil.verify(token);

      // Get user from database
      const user = await prisma.user.findUnique({
        where: { id: payload.userId },
      });

      if (!user) {
        throw new AuthenticationError('User not found');
      }

      // Return user without password
      const { password: _, ...userWithoutPassword } = user;
      return userWithoutPassword;
    } catch (error) {
      if (error instanceof AuthenticationError) {
        throw error;
      }
      logger.error('Token validation failed', error);
      throw new AuthenticationError('Invalid or expired token');
    }
  }

  /**
   * Get user by ID
   */
  async getUserById(userId: string): Promise<Omit<User, 'password'> | null> {
    try {
      const user = await prisma.user.findUnique({
        where: { id: userId },
      });

      if (!user) {
        return null;
      }

      // Return user without password
      const { password: _, ...userWithoutPassword } = user;
      return userWithoutPassword;
    } catch (error) {
      logger.error('Failed to get user by ID', error);
      return null;
    }
  }

  /**
   * Check if user has admin role
   */
  async checkAdminRole(userId: string): Promise<boolean> {
    try {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { role: true },
      });

      return user?.role === Role.ADMIN;
    } catch (error) {
      logger.error('Failed to check admin role', error);
      return false;
    }
  }
}

export const authService = new AuthService();
