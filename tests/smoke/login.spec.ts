import users from '../../src/data/json/users.json';
import { expect, test } from '../../src/fixtures/test-fixtures';

test('TC: Rejects invalid credentials', async ({ loginPage }) => {
  await loginPage.open();
  await loginPage.login(users.invalidUser);

  await expect(loginPage.errorMessage).toHaveText('Invalid username or password!');
});
