import { Page, expect, Locator } from '@playwright/test';
import { OntologyBasePage } from './BasePage';

export class GroupPage extends OntologyBasePage {
  private readonly groupTab: Locator;
  private readonly groupNameInput: Locator;
  private readonly editContentButton: Locator;
  private readonly addObjectTypesButton: Locator;
  private readonly searchInput: Locator;
  private readonly addButton: Locator;
  private readonly saveButton: Locator;
  private readonly alertCloseButton: Locator;
  private readonly tableBody: Locator;
  private readonly deleteGroupButton: Locator;
  private readonly closeAsideButton: Locator;
  private readonly creaateGroupButton: Locator;
  private readonly searchGroupInput: Locator;
  private readonly filterButton: Locator;
  private readonly groupPanelSearch: Locator;
  private readonly groupTittle: Locator;
  private readonly popconfirmDescription: Locator;
  private readonly popconfirmOkButton: Locator;
  private readonly alertBanner: Locator;
  private readonly alertBannerButton: Locator;
  private readonly globalSearchInput: Locator;

  constructor(page: Page) {
    super(page);
    this.groupTittle = page.getByTestId('groups-toolbar-title');
    this.groupPanelSearch = page.getByTestId('search-object-input');
    this.groupTab = page.getByTestId('tabs-groups');
    this.groupNameInput = page.getByTestId('group-name-input');
    this.editContentButton = page.getByTestId('edit-content-button');
    this.addObjectTypesButton = page.getByTestId('add-object-types-popover-button');
    this.searchInput = page.getByTestId('search-input');
    this.addButton = page.getByTestId('add-object-types-popover-add-button');
    this.saveButton = page.getByTestId('save-button');
    this.alertCloseButton = page.getByRole('alert').getByRole('button');
    this.tableBody = page.locator('tbody');
    this.deleteGroupButton = page.getByTestId('delete-group-button');
    this.closeAsideButton = page.getByTestId('close-aside-button');
    this.creaateGroupButton = page.getByTestId('create-group-button');  
    this.searchGroupInput = page.getByTestId('search-button');
    this.filterButton = page.getByTestId('filter-button');
    this.popconfirmDescription = page.getByTestId('popconfirm-description');
    this.popconfirmOkButton = page.getByTestId('popconfirm-ok-button');
    this.alertBanner = page.getByRole('alert');
    this.alertBannerButton = this.alertBanner.getByRole('button');
    this.globalSearchInput = page.getByRole('textbox', { name: 'Search...' });
  }

  async navigateToGroups() {
    await this.gotoOntologyPage();
    await this.groupTab.click();
    await expect(this.page.getByRole('heading', { name: 'Groups' })).toBeVisible();
  }

  async createGroup(name: string) {
    await this.creaateGroupButton.click();
    await this.groupNameInput.fill(name);
    await this.saveButton.click();
    await expect(this.alertBanner).toContainText('Group updated');
  }

  async updateGroupName(updatedName: string) {
    await this.page.waitForTimeout(3000)
    await this.groupNameInput.fill(updatedName);
    if (await this.alertCloseButton.isVisible()) {
       this.alertCloseButton.click();
    }
    await this.saveButton.click();
  }

  async addObjectTypeToGroup(objectType: string) {
    await this.editContentButton.click();
    await this.addObjectTypesButton.click();
    await this.page.getByTestId('add-object-types-popover-search-input').fill(objectType);
    await this.page.getByRole('checkbox').first().check();
    await this.addButton.click();
    await this.saveButton.click();
    await expect(this.page.getByText('Group updated')).toBeVisible();
  }

  async clickToSaveButton() {
    await expect(this.saveButton).toBeVisible();
    await this.saveButton.click();
  }

  async searchUpdatedGroup(name: string) {
    await this.searchGroupInput.click();
    await this.searchInput.fill(name);
    await expect(this.tableBody).toContainText(name);
  }

  async deleteGroup(name: string) {
    await this.page.getByText(name).click();
    await this.deleteGroupButton.click();
    await expect(this.popconfirmDescription).toContainText('Are you sure you want to delete this group?');
    await this.popconfirmOkButton.click();
    await expect(this.page.getByText('Group deleted')).toBeVisible();
  }

  async verifyGroupPageHeaderElements() {
    await expect(this.groupTittle).toBeVisible();
    await expect(this.creaateGroupButton).toBeVisible();
    await expect(this.searchGroupInput).toBeVisible();
    await expect(this.tableBody).toBeVisible();
  }

  async verifyFilterElements() {
    await this.filterButton.click();
  }

  async renameGroupNameAfterClearingSearch(updatedName: string) {
    await this.groupPanelSearch.click();
    await this.groupPanelSearch.fill('');
    await this.groupNameInput.click();
    await this.page.waitForTimeout(1500);
    await this.groupNameInput.fill(updatedName);
    await this.page.waitForTimeout(1500);
    if (await this.alertBannerButton.isVisible()) {
      await this.alertBannerButton.click();
    }
    await this.saveButton.click();
  }

  async verifyUpdatedGroupInSettings(name: string) {
    await expect(this.alertBanner).toContainText('Group updated');
    await this.alertBannerButton.click();
    await this.closeAsideButton.click();
    await this.searchGroupInput.click();
    await this.globalSearchInput.fill(name);
    await expect(this.tableBody).toContainText(name);
  }
}