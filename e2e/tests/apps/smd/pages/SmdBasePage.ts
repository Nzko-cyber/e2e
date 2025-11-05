import { Page, Locator, expect } from '@playwright/test';

export class SmdBasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateToHome() {
    await this.page.goto('/');
    await expect(this.page.getByText('Welcome back')).toBeVisible({ timeout: 10000 });
  }

  async openSemanticModelDesigner() {
    await this.page.locator('a').filter({ hasText: 'Semantic Model Designer' }).click();
  }

  async clickTestId(id: string) {
    await this.page.getByTestId(id).click();
  }

  async waitForTestId(id: string) {
  }

  async expectTestIdToBeVisible(id: string) {
    await expect(this.page.getByTestId(id)).toBeVisible();
  }

  async fillTestId(id: string, value: string) {
    const input = this.page.getByTestId(id);
    await input.click();
    await input.fill(value);
    await expect(input).toHaveValue(value);
  }

  async getCardCountByName(name: string): Promise<number> {
    return await this.page.getByTestId(`card_${name}`).count();
  }
}
