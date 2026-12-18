import { Page, expect } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}
  async remove(id: string) { await this.page.getByTestId(`remove-${id}`).click(); }
  async expectItemGone(name: string) {
    await expect(this.page.getByTestId('inventory-item-name').filter({ hasText: name })).toHaveCount(0);
  }
  async checkout() { await this.page.getByTestId('checkout').click(); }
}
