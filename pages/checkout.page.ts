import { Page, expect } from '@playwright/test';

export class CheckoutPage {
  constructor(private page: Page) {}
  async fillInfo(first = 'Fauzan', last = 'Nur', zip = '54311') {
    if (first) await this.page.getByTestId('firstName').fill(first);
    await this.page.getByTestId('lastName').fill(last);
    await this.page.getByTestId('postalCode').fill(zip);
    await this.page.getByTestId('continue').click();
  }
  async finish() { await this.page.getByTestId('finish').click(); }
  async expectComplete() {
    await expect(this.page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
  }
  async expectError(text: string) {
    await expect(this.page.getByTestId('error')).toContainText(text);
  }
}
