import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;

  readonly homeTitle: Locator;
  readonly searchBox: Locator;
  readonly aiAssistantHeader: Locator;
  readonly listHeaderFileName: Locator;
  readonly recentFilesButton: Locator;
  readonly recentProjectsButton: Locator;
  readonly aiAssistantCard: Locator;
  readonly aiGetStartedButton: Locator;
  readonly aiDialogCancelButton: Locator;
  readonly appIcon0: Locator;
  readonly appIcon1: Locator;
  readonly elasticSearchInput: Locator;
  readonly elasticSearchTabs: Locator[];
  readonly elasticSearchResult: Locator;
  readonly seeAllButton: Locator;
  readonly clearButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.homeTitle = page.getByTestId('home-title');
    this.searchBox = page.getByRole('textbox', { name: 'Search for anything...' });
    this.aiAssistantHeader = page.getByTestId('ai-assistant-header');
    this.listHeaderFileName = page.getByTestId('list-header-file-name');
    this.recentFilesButton = page.getByTestId('recent-files-button');
    this.recentProjectsButton = page.getByTestId('recent-projects-button');
    this.aiAssistantCard = page.getByTestId('ai-assistant-insta-card');
    this.aiGetStartedButton = page.getByTestId('ai-assistant-get-started');
    this.aiDialogCancelButton = page.getByTestId('dialog-footer-cancel-button');
    this.appIcon0 = page.getByTestId('app-icon-0');
    this.appIcon1 = page.getByTestId('app-icon-1');
    this.elasticSearchInput = page.getByRole('textbox', { name: 'Search...' });
    this.elasticSearchResult = page.locator('div').filter({ hasText: /^dont_delete_this_test_data$/ });
    this.seeAllButton = page.getByRole('button', { name: 'See All' }).nth(1);
    this.clearButton = page.locator('button').filter({ hasText: 'Clear' });
  }

  async goto() {
    await this.page.goto('/');
  }

  async verifyHomePageElements() {
    await expect(this.homeTitle).toBeVisible({ timeout: 8000 });
    await expect(this.searchBox).toBeVisible();
    await expect(this.aiAssistantHeader).toBeVisible();
    await expect(this.listHeaderFileName).toBeVisible();
  }

  async interactWithRecentButtons() {
    await this.recentFilesButton.click();
    await expect(this.recentFilesButton).toBeVisible();
    await expect(this.recentProjectsButton).toBeVisible();
  }

  async useAIAssistant() {
    await this.aiAssistantCard.hover();
    await this.aiGetStartedButton.click();
    await expect(this.page.getByText('Start by creating a new analysis')).toBeVisible();
    await this.aiDialogCancelButton.click();
  }

  async navigateToApp(index: number, expectedUrl: string) {
    const appIcon = this.page.getByTestId(`app-icon-${index}`);
    const [newPage] = await Promise.all([
      this.page.waitForEvent('popup'),
      appIcon.click()
    ]);
    await newPage.waitForLoadState();
    await expect(newPage).toHaveURL(expectedUrl);
    await newPage.close();
  }

  async testElasticSearch(searchTerms: string[], tabToVerify: string, resultText: string) {
    await this.searchBox.click();
    for (const tab of ['All', 'Apps', 'ObjectTypes', 'Datasets', 'Files']) {
      await expect(this.page.getByRole('tab', { name: tab })).toBeVisible();
    }
    for (const term of searchTerms) {
      await this.elasticSearchInput.fill(term);
      await this.page.waitForTimeout(3000);
    }
    await this.seeAllButton.click();
    await expect(this.page.getByRole('tab', { name: tabToVerify })).toBeVisible();
    await this.page.getByText(resultText).click();
  }

  async verifySecondSearch(term: string, expectedRegexText: string) {
    await this.elasticSearchInput.fill(term);
    await this.page.waitForTimeout(2000);
    await this.page.getByRole('tab', { name: 'ObjectTypes' }).click();
    // await expect(
    //   this.page.locator('div').filter({ hasText: new RegExp(expectedRegexText) }).first()
    // ).toBeVisible({ timeout: 8000 });
  }

  async clearSearchAndCheckProject(projectText: string) {
    await this.clearButton.click();
    await this.page.getByLabel('Clear').click();
    await this.recentProjectsButton.click();
    await this.page.waitForTimeout(1500);
    // await expect(this.page.getByText(projectText)).toBeVisible();
  }
}