import bcrypt from 'bcrypt';

const SALT_ROUNDS = 10;

export const passwordUtil = {
  /**
   * Hash a plain-text password using bcrypt
   * @param plainPassword - The plain-text password to hash
   * @returns Hashed password
   */
  async hash(plainPassword: string): Promise<string> {
    return await bcrypt.hash(plainPassword, SALT_ROUNDS);
  },

  /**
   * Verify a plain-text password against a hashed password
   * @param plainPassword - The plain-text password to verify
   * @param hashedPassword - The hashed password to compare against
   * @returns True if passwords match, false otherwise
   */
  async verify(plainPassword: string, hashedPassword: string): Promise<boolean> {
    return await bcrypt.compare(plainPassword, hashedPassword);
  },
};
