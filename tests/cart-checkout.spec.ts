import { test } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';

test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('standard_user');
});

test('removing a product from cart updates badge and list', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.add('sauce-labs-backpack');
  await inventory.add('sauce-labs-bike-light');
  await inventory.openCart();
  const cart = new CartPage(page);
  await cart.remove('sauce-labs-backpack');
  await cart.expectItemGone('Sauce Labs Backpack');
  await inventory.expectCartBadge('1');
});

test('complete checkout shows thank you', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.add('sauce-labs-backpack');
  await inventory.openCart();
  await new CartPage(page).checkout();
  const checkout = new CheckoutPage(page);
  await checkout.fillInfo();
  await checkout.finish();
  await checkout.expectComplete();
});

test('checkout without first name shows validation error', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.add('sauce-labs-backpack');
  await inventory.openCart();
  await new CartPage(page).checkout();
  const checkout = new CheckoutPage(page);
  await checkout.fillInfo('');
  await checkout.expectError('First Name is required');
});
