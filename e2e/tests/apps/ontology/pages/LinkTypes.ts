import { Page, Locator, expect } from '@playwright/test';
import { OntologyBasePage } from './BasePage';
import { Environment } from 'ag-grid-community';
import { link } from 'fs';
export class LinkTypePage extends OntologyBasePage {
  private readonly newLinkTypeButton: Locator;
  private readonly clearSearchButton: Locator;
  private readonly nameInput: Locator;
  private readonly descriptionInput: Locator;
  private readonly leftObjectTypeSelector: Locator;
  private readonly rightObjectTypeSelector: Locator;
  private readonly searchObjectInput: Locator;
  private readonly saveButton: Locator;
  private readonly alertCloseButton: Locator;
  private readonly searchIcon: Locator;
  private readonly searchInput: Locator;
  private readonly menuButton: Locator;
  private readonly deleteLinkButton: Locator;
  private readonly alertBanner: Locator;
  private readonly alertText: Locator;
  private readonly secondCreateLinkTypeButton: Locator;

  constructor(page: Page) {
    super(page);
    this.newLinkTypeButton = page.getByTestId('new-link-type-button');
    this.clearSearchButton = page.getByTestId('clear-search-button');
    this.nameInput = page.getByTestId('name-input');
    this.descriptionInput = page.getByTestId('description-input');
    this.leftObjectTypeSelector = page.locator('[data-testid="left-right-panels"] > div').first().getByText('Select object type');
    this.rightObjectTypeSelector = page.locator('[data-testid="left-right-panels"] > div').last().getByText('Select object type');
    this.searchObjectInput = page.getByPlaceholder('Search object types...');
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.alertCloseButton = page.getByRole('alert').getByRole('button');
    this.searchIcon = page.getByTestId('link-types-search-icon');
    this.searchInput = page.getByTestId('link-types-search-input');
    this.menuButton = page.getByTestId('menu');
    this.deleteLinkButton = page.getByTestId('delete-link-type');
    this.alertBanner = page.getByRole('alert');
    this.alertText = page.getByText('Link type saved successfully!');
    this.secondCreateLinkTypeButton= page.getByTestId('link-types-new-button')
  }
 async navigateToLinkTypes() {
    await this.gotoOntologyPage();
    await this.page.getByTestId('tabs-link-types').click();
    await expect(this.page.getByRole('heading', { name: 'Link types' })).toBeVisible();
 }
  async createLinkType(name: string, desc: string, objectType1: string, objectType2: string) {
    if(await this.newLinkTypeButton.isVisible()){
    await this.newLinkTypeButton.click({force:true});
    }else{
    await this.secondCreateLinkTypeButton.click({force:true})
    }

    await this.nameInput.fill(name);
    await this.descriptionInput.fill(desc);
    await this.leftObjectTypeSelector.click();
    await this.searchObjectInput.first().click();
    await this.searchObjectInput.first().fill(objectType1);
    await this.page.getByText(objectType1).click();
    await this.rightObjectTypeSelector.click();
    await this.searchObjectInput.last().click();
    await this.searchObjectInput.last().fill(objectType2);
    await this.page.getByText(objectType2).click({timeout:12000});
    await this.saveButton.click();
    await expect(this.alertText).toBeVisible();
  }
  async searchAndClickLinkType(name: string) {

    await this.page.waitForTimeout(3000); 
    this.page.locator('[role="alert"]').getByRole('button').click();
        await this.searchIcon.click({timeout: 10000});
    await this.searchInput.fill(name);
        await this.page.getByRole('link', { name: name }).click();

  }

  async clickLinktype(name){
    await this.page.getByRole('link', { name: name }).click();
  }

  async editLinkType(oldName: string, newName: string, newDescription: string) {
    await this.searchIcon.click();
    await this.searchInput.fill(oldName);
    await this.page.getByRole('link', { name: oldName }).click();
    await this.nameInput.click();
    await expect(this.nameInput).toBeVisible();
    await expect(this.nameInput).toBeEnabled();
       await this.nameInput.fill(newName);

    await this.nameInput.focus();
    await this.descriptionInput.click();
       await this.page.getByTestId('description-input').fill(newDescription);


    await this.saveButton.click();
    await expect(this.page.getByTestId('main-section').getByRole('link').filter({ hasText: newName })).toBeVisible();
  }

  async deleteLinkType(name: string) {
    
    await this.menuButton.click();
    await expect(this.page.getByText('Danger zone')).toBeVisible();
    await this.deleteLinkButton.click();
    await expect(this.page.getByText('Link type deleted successfully!')).toBeVisible();
  }

  async verifyHeaderElementsAndFilters() {
    await expect(this.page.locator('.toolbar__actions_Vs03P-WAT > div:nth-child(3)')).toBeVisible();
    await this.page.locator('.toolbar__actions_Vs03P-WAT > div:nth-child(3)').click();
    await this.page.getByTestId('filters-update-button').click();
    await this.page.locator('.toolbar__actions_Vs03P-WAT > div:nth-child(3)').click();
    await this.page.getByTestId('relation-one-to-one').check();
    await expect(this.page.getByTestId('filters-popover').getByText('1')).toBeVisible();
    await this.page.getByTestId('relation-one-to-many').check();
    await expect(this.page.getByTestId('filters-popover').getByText('2')).toBeVisible();
     await this.page.getByTestId('filters-update-button').click();
    await this.page.getByTestId('filters-toggle-button').click();
    await this.page.getByTestId('filters-clear-button').click();
    await this.page.getByTestId('filters-update-button').click();
  }

  async verifySearchAndClearFlow(linktypename:string) {
   if ( await this.alertCloseButton.isVisible){
      this.alertCloseButton.click()
    }
    await this.searchIcon.click()
    await this.searchInput.fill(linktypename)
    await this.page.waitForTimeout(2000);
    
    await expect(this.page.getByRole('link', { name: linktypename, exact: true })).toBeVisible();
    await expect(this.page.locator('tbody')).toContainText(linktypename);
    await this.searchIcon.click();
    await this.searchInput.fill(' ')
    await this.searchIcon.click();
    await this.searchInput.fill('sss')
    await expect(this.page.getByRole('link', { name: linktypename, exact: true })).not.toBeVisible();
    await expect(
      this.page.getByTestId('main-section').locator('div').filter({ hasText: 'NameRelationsGroups' }).nth(1)
    ).toBeVisible();
  }
}
