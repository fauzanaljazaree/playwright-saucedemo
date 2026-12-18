import { test } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';

test('valid login reaches inventory', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('standard_user');
  await new InventoryPage(page).expectLoaded();
});

test('wrong password shows error', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('standard_user', 'wrong_password');
  await login.expectError('Username and password do not match');
});

test('locked out user shows specific error', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('locked_out_user');
  await login.expectError('Sorry, this user has been locked out');
});
