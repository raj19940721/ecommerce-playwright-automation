
import { test, expect } from '@playwright/test';

import {
  generateTestEmail,
  generateTestUsername,
} from '../utils/helpers';

test.describe('Utility Function Tests', () => {

  test('Generate unique test email', async () => {
    const email = generateTestEmail();

    expect(email).toContain('@example.com');
  });

  test('Generate unique username', async () => {
    const username = generateTestUsername();

    expect(username).toMatch(/^user_[a-f0-9-]{8}$/);
  });

});
