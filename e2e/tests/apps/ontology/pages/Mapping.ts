import { Page, Locator, expect } from '@playwright/test';
import { OntologyBasePage } from './BasePage';
import envCache from '@support/datas/env-cache.json';
import { env } from 'process';

export class ObjectMappingPage extends OntologyBasePage {
  readonly heading: Locator;
  readonly searchInput: Locator;
  readonly editMappingButton: Locator;
  readonly backButton: Locator;
  readonly previewToggleButton: Locator;
  readonly searchIcon: Locator;
  readonly nodeSearchInput: Locator;
  readonly objectPropertiesNode: Locator;
  readonly datasetName: Locator;
  readonly titleKeyBadge: Locator;
  readonly primaryKeyBadge: Locator;
  readonly addButton: Locator;
  readonly clearGlobalSearchButton: Locator;
  readonly propertySearchInput: Locator;
  readonly editPropertyMappingTitle: Locator; 

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Object Types' });
    this.searchInput = page.getByRole('textbox', { name: 'Search...' });
    this.editMappingButton = page.getByText('Edit property mapping');
    this.backButton = page.getByTestId('back-button');
    this.previewToggleButton = page.getByTestId('preview-toggle-button');
    this.searchIcon = page.getByTestId('search-section').getByTestId('search-icon');
    this.nodeSearchInput = page.getByTestId('node-header').getByTestId('search-icon')
    this.objectPropertiesNode = page.getByTestId('rf__node-objectPropertiesNode');
    this.datasetName = page.getByTestId('dataset-name');
    this.titleKeyBadge = page.getByTestId(/^title-key-badge/);
    this.primaryKeyBadge = page.getByTestId(/^primary-key-badge/);
    this.addButton = page.getByTestId('rf__node-objectPropertiesNode').getByRole('button', { name: 'Add' });
    this.clearGlobalSearchButton = page.getByTestId('clear-search-button');
    this.editPropertyMappingTitle = page.getByTestId('edit-property-mapping-title');
    this.propertySearchInput = page.getByTestId('property-search-input');
  }

  async gotoOntologyObjectTypes() {
    await this.page.goto('/ontology/object-types');
    await expect(this.heading).toBeVisible();
  }

  async searchAndOpenObjectType(name: string) {
    await this.page.locator('.toolbar__actions_D5892qR8- > div:nth-child(2)').click();
    await this.searchInput.fill(name);
    await this.page.getByRole('link', { name: new RegExp(`^${name}$`, 'i') }).click();
  }

  async openMappingTab() {
    await this.page.getByTestId('tab-properties').click();
    await this.page.waitForTimeout(3000);
    await expect(this.editMappingButton).toBeVisible();
    await this.editPropertyMappingTitle.click();
  }
  async clearGlobalSearch() {
    await this.clearGlobalSearchButton.click();
  }
  async verifyBasicElements() {
    // await this.validateMappingUIElements();
  }

  async checkObjectPropertiesNode() {
    await expect(this.objectPropertiesNode).toContainText('objects');
    await expect(this.addButton).toBeVisible();
    await expect(this.titleKeyBadge).toBeVisible({timeout: 8000});
    await expect(this.primaryKeyBadge).toBeVisible({timeout: 8000});

    await this.propertySearchInput.fill('SRP');
    const highlightCell = this.page.getByTestId(`property-row-${envCache.mainEnv.getPropertyIdByName2}`).getByTestId(`property-cell-${envCache.mainEnv.getPropertyIdByName2}`);
    await expect(highlightCell.first()).toHaveAttribute('style', 'height: 50px; background-color: rgb(228, 241, 252);');
    await this.page.waitForTimeout(2000);
    await this.page.getByTestId('node-header').getByTestId('search-icon').click();
    await this.page.getByTestId('search-input').first().fill('low');
    const cell = this.page.getByTestId('property-row- low_fat');
    await expect(cell).toHaveCSS('background-color', 'rgb(228, 241, 252)');
  }

  async togglePreviewTable() {
    await this.previewToggleButton.click();
    // await expect(this.page.locator('div').filter({ hasText: /^product name$/ }).nth(1)).toBeVisible();
    await expect(this.searchIcon).toBeVisible();
    await expect(this.datasetName).toBeVisible();
  }

  async interactWithReactFlow() {
    await this.addButton.click();
    await this.page.getByRole('button', { name: 'zoom out' }).click();
    await this.searchIcon.click();
    await this.page.getByTestId('search-section').getByTestId('search-input').fill('product');
  }}
