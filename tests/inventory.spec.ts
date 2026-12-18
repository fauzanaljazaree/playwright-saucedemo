import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';

test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('standard_user');
});

test('sort price low to high', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.sortBy('lohi');
  const prices = await inventory.prices();
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

test('sort name Z to A', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.sortBy('za');
  const names = await inventory.names();
  expect(names).toEqual([...names].sort().reverse());
});

test('adding two products sets cart badge to 2', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.add('sauce-labs-backpack');
  await inventory.add('sauce-labs-bike-light');
  await inventory.expectCartBadge('2');
});
