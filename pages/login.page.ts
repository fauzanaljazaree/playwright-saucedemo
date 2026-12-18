import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}
  async goto() { await this.page.goto('/'); }
  async login(username: string, password = 'secret_sauce') {
    await this.page.getByTestId('username').fill(username);
    await this.page.getByTestId('password').fill(password);
    await this.page.getByTestId('login-button').click();
  }
  async expectError(text: string) {
    await expect(this.page.getByTestId('error')).toContainText(text);
  }
}
