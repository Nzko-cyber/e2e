import { Page, Locator, expect } from '@playwright/test';

export class OntologyBasePage {
  protected page: Page;

  private readonly ontologyManagementLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.ontologyManagementLink = this.page.getByTestId('ontology-link');
  }

  async gotoOntologyPage() {
    await this.page.goto('/');
    await this.ontologyManagementLink.click();
  }

  async clickTab(tabName: string) {
    await this.page.getByRole('tab', { name: tabName }).click();
  }

  async clickButtonByText(text: string) {
    await this.page.getByRole('button', { name: text }).click();
  }

  async fillInputByLabel(label: string, value: string) {
    await this.page.getByLabel(label).fill(value);
  }

  async clickByText(text: string) {
    await this.page.getByText(text, { exact: true }).click();
  }

  async expectTextVisible(text: string) {
    await expect(this.page.getByText(text)).toBeVisible();
  }

  async waitForTestId(testId: string) {
    await this.page.waitForSelector(`[data-testid="${testId}"]`);
  }

  async getByTestId(testId: string): Promise<Locator> {
    return this.page.getByTestId(testId);
  }

  async waitAndClickTestId(testId: string) {
    await this.waitForTestId(testId);
    await this.page.getByTestId(testId).click();
  }

  async expectTestIdToContain(testId: string, expected: string) {
    await expect(this.page.getByTestId(testId)).toContainText(expected);
  }

  async delay(ms: number = 2000) {
    await this.page.waitForTimeout(ms);
  }
}
