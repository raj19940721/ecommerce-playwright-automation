
import { randomUUID } from 'crypto';

// Generate unique test email
export const generateTestEmail = (): string => {
  return `test_${randomUUID()}@example.com`;
};

// Generate unique username
export const generateTestUsername = (): string => {
  return `user_${randomUUID().slice(0, 8)}`;
};
