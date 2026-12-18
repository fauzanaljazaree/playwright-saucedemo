import { Page, expect } from '@playwright/test';

export class InventoryPage {
  constructor(private page: Page) {}
  async expectLoaded() { await expect(this.page).toHaveURL(/inventory\.html/); }
  async sortBy(value: string) { await this.page.getByTestId('product-sort-container').selectOption(value); }
  async prices(): Promise<number[]> {
    const texts = await this.page.getByTestId('inventory-item-price').allTextContents();
    return texts.map(t => Number(t.replace('$', '')));
  }
  async names(): Promise<string[]> { return this.page.getByTestId('inventory-item-name').allTextContents(); }
  async add(id: string) { await this.page.getByTestId(`add-to-cart-${id}`).click(); }
  async expectCartBadge(count: string) {
    await expect(this.page.getByTestId('shopping-cart-badge')).toHaveText(count);
  }
  async openCart() { await this.page.getByTestId('shopping-cart-link').click(); }
}
