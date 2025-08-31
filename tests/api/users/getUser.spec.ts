import { test, expect } from '@playwright/test';
import { getUser } from '../../../api/client/userClient';

test('Validate get user response schema', async () => {
  const user = await getUser(2);
  expect(user.data.first_name).toBe('Janet');
});
