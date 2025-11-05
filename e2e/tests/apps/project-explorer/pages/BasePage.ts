import { Page, Locator, expect } from '@playwright/test';
import envCache from '@support/datas/env-cache.json';
export class BasePage {
  protected page: Page;
  private readonly title: Locator;
  private readonly saveAsTittule: Locator;
  private readonly resourceNameInput: Locator;
  private readonly resourceNameClearButton: Locator;
  private readonly allProjectsText: Locator;
  private readonly dataCatalogText: Locator;
  private readonly recentFilesText: Locator;
  private readonly projectName: Locator;
  private readonly folderNavLinkRoot: Locator;
  private readonly folderNavLinkAnalysis: Locator;
  private readonly folderNavLinkSm: Locator;
  private readonly folderNavLinkDatasets: Locator;
  private readonly saveButton: Locator;
  private readonly selectButton: Locator;
  private readonly resourceItemLink: Locator;
  private projectName2: Locator;  


  constructor(page: Page) {
    this.page = page;
    this.saveAsTittule = this.page.getByTestId('resource-name-label');
    this.resourceNameInput = this.page.getByTestId('resource-name-input');
    this.resourceNameClearButton = this.page.getByTestId('resource-name-clear-button');
    this.allProjectsText = this.page.getByText('All Projects');
    this.dataCatalogText = this.page.getByText('Data Catalog');
    this.recentFilesText = this.page.getByText('Recent Files');
    this.projectName2 = this.page.locator('a').filter({ hasText: envCache.mainEnv.projectId });
    this.saveButton = this.page.getByTestId('dialog-footer-save-button') 
    this.resourceItemLink = this.page.getByTestId(`resource-item-link-${envCache.mainEnv.semanticModelId}`);
    this.selectButton= this.page.getByTestId('dialog-footer-select-button')
    this.projectName = this.page.getByTestId(`project-link-${envCache.mainEnv.projectId}`);
    this.folderNavLinkDatasets = this.page.getByTestId(`folder-nav-link-${envCache.mainEnv.folderStructure.datasetsFolderId}`);
    this.folderNavLinkSm = this.page.getByTestId(`folder-nav-link-${envCache.mainEnv.folderStructure.semanticModelsFolderId}`);
    this.folderNavLinkAnalysis = this.page.getByTestId(`folder-nav-link-${envCache.mainEnv.folderStructure.analysisFolderId}`);
    this.folderNavLinkRoot = this.page.getByTestId(`folder-nav-link-${envCache.mainEnv.folderStructure.rootFolderId}`);
  }

  async goto(url: string): Promise<void> {
    await this.page.goto(url);
  }

  async savingResource(name: string): Promise<void> {
    await this.allProjectsText.click();
    await this.projectName.click();
    await this.folderNavLinkRoot.click();
    await this.folderNavLinkAnalysis.click();
    await this.resourceNameInput.fill(name);
    await this.resourceNameClearButton.click();
    await this.resourceNameInput.fill(name);
    await this.page.waitForTimeout(2000)
    await this.saveButton.click({timeout: 10000,force: true});
    await this.page.waitForTimeout(12000);
  }
  async savingSmdResource(name: string): Promise<void> {
    await this.allProjectsText.click();
    await this.projectName.click();
    await this.folderNavLinkRoot.click();
    await this.folderNavLinkSm.click();
    await this.resourceNameInput.fill(name);
    await this.resourceNameClearButton.click();
    await this.resourceNameInput.fill(name);
    await this.saveButton.click({timeout: 10000});
  }

  async selectSemanticModel():Promise<void>{
    await this.folderNavLinkRoot.click();
    await this.folderNavLinkSm.click();
    await this.resourceItemLink.click();
    await this.selectButton.click();
  
  }

  // The Analysis has been successfully created!
  async waitForVisible(selector: string | Locator, timeout: number = 10000): Promise<void> {
    if (typeof selector === 'string') {
      await this.page.waitForSelector(selector, { timeout });
    } else {
      await expect(selector).toBeVisible({ timeout });
    }
  }

  async click(selector: string | Locator): Promise<void> {
    if (typeof selector === 'string') {
      await this.page.locator(selector).click();
    } else {
      await selector.click();
    }
  }

  async fill(selector: string | Locator, value: string): Promise<void> {
    if (typeof selector === 'string') {
      await this.page.locator(selector).fill(value);
    } else {
      await selector.fill(value);
    }
  }

  async pressEnter(selector: string | Locator): Promise<void> {
    if (typeof selector === 'string') {
      await this.page.locator(selector).press('Enter');
    } else {
      await selector.press('Enter');
    }
  }

  async expectVisible(selector: string | Locator): Promise<void> {
    if (typeof selector === 'string') {
      await expect(this.page.locator(selector)).toBeVisible();
    } else {
      await expect(selector).toBeVisible();
    }
  }
}
