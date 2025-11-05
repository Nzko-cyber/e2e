import { Page, Locator, expect } from '@playwright/test';

export class InstaBiBasePage {
  protected page: Page;

  private readonly analysisCreatePopover: Locator; 
  private readonly newAnalysisButton: Locator;
  private readonly popoverHeader: Locator;
  private readonly instabiTittule: Locator;


  constructor(page: Page) {
    this.page = page;
    this.analysisCreatePopover = this.page.getByTestId('analysis-create-popover');
    this.newAnalysisButton = this.page.getByTestId('popover-new-analysis-button');
    this.popoverHeader = this.page.getByTestId('popover-header');
    this.instabiTittule = this.page.getByText('InstaBi');
    
  }

  async openAnalysisPopover() {
    await this.page.goto('/');
    await this.analysisCreatePopover.click();
  }
  async checkingAnalysisPopover() {
    await expect(this.instabiTittule).toBeVisible();
    await expect(this.popoverHeader).toBeVisible();
    await expect(this.analysisCreatePopover).toBeEnabled();

  }
  async clickNewAnalysis() {

    await this.newAnalysisButton.click();
    
  }
  async captureIdFromDevTools() {
    const element =  this.page.locator('[data-testid^="control-id-"]').first();
    const capturedId = await element.getAttribute('data-testid');
    console.log('Created control ID:', capturedId);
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