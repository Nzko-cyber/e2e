import { Page, Locator, expect } from '@playwright/test';
import { OntologyBasePage } from './BasePage';

export class PropertyTypePage extends OntologyBasePage {
  private readonly createPropertyButton: Locator;
  private readonly nameInput: Locator;
  private readonly descriptionInput: Locator;
  private readonly backingColumnInput: Locator;
  private readonly backingColumnOption: Locator;
  private readonly saveButton: Locator;
  private readonly overviewTab: Locator;
  private readonly deleteIcon: Locator;
  private readonly deleteConfirmButton: Locator;
  private readonly tabProperties: Locator;
  private readonly asideOpenButton: Locator;
  private readonly noPropertyText: Locator;
  private readonly filtersPopover: Locator;
  private readonly visibilityCheckbox: Locator;
  private readonly filtersUpdateButton: Locator;
  private readonly filtersClearButton: Locator;
  private readonly descriptionInputTestId: Locator;
  private readonly nameInputTestId: Locator;
  private readonly statusBadge: Locator;
  private readonly statusLabel: Locator;
  private readonly visibilityLabel: Locator;
  private readonly titleKeyText: Locator;
  private readonly primaryKeyText: Locator;
  private readonly pagninationContainer: Locator; 
  private readonly unitSalesCheckbox: Locator;
  private readonly storeSalesCheckbox: Locator;
  private readonly editActions: Locator;
  private readonly statusPopover: Locator;
  private readonly visibilityPopover: Locator;
  private readonly prominentCell: Locator;
  private readonly deprecatedCell: Locator;
  private readonly experimentalCell: Locator;
  private readonly hiddenCell: Locator;
  private readonly selectedCount: Locator;
  private readonly clearAllSelectedButton: Locator;
  private readonly selectAllCheckbox: Locator;
  private readonly orderDateText: Locator;
  private readonly primaryKeySection: Locator;
  private readonly typeSelect: Locator;
  private readonly currentOrderDateText: Locator;


  constructor(page: Page) {
    super(page);
    this.createPropertyButton = page.getByRole('button', { name: 'Create property' });
    this.nameInput = page.getByLabel('Name *');
    this.descriptionInput = page.getByLabel('Description');
    this.backingColumnInput = page.getByRole('textbox', { name: 'Backing column' });
    this.backingColumnOption = page.getByRole('option', { name: 'SRP' });
    this.saveButton = page.getByTestId('save-button');
    this.overviewTab = page.getByTestId('tab-overview');
    this.deleteIcon = page.getByTestId('delete-icon');
    this.deleteConfirmButton = page.getByTestId('popconfirm-ok-button');
    this.tabProperties = page.getByTestId('tab-properties');
    this.asideOpenButton = page.getByTestId('aside-open-icon');
    this.noPropertyText = page.getByTestId('no-property-text');
    this.filtersPopover = page.getByTestId('filters-popover');
    this.visibilityCheckbox = page.getByTestId('visibility-hidden-checkbox');
    this.filtersUpdateButton = page.getByTestId('filters-update-button');
    this.filtersClearButton = page.getByTestId('filters-clear-button');
    this.descriptionInputTestId = page.getByTestId('description-input');
    this.nameInputTestId = page.getByTestId('name-input');
    this.statusBadge = page.getByTestId('status-badge');
    this.statusLabel = page.getByTestId('status-label');
    this.visibilityLabel = page.getByTestId('visibility-label');
    this.titleKeyText = page.locator('div').filter({ hasText: /^Title key$/ });
    this.primaryKeyText = page.locator('div').filter({ hasText: /^Primary key$/ });
     this.unitSalesCheckbox = page.getByRole('row', { name: 'unit Sales Active Normal' }).getByRole('checkbox');
    this.storeSalesCheckbox = page.getByRole('row', { name: 'store Sales Active Normal' }).getByRole('checkbox');
    this.editActions = page.getByTestId('edit-actions');
    this.statusPopover = this.editActions.getByTestId('edit-status-popover');
    this.visibilityPopover = this.editActions.getByTestId('edit-visibility-popover');
    this.saveButton = page.getByTestId('save-button');
    this.prominentCell = page.getByRole('cell', { name: 'Prominent' });
    this.deprecatedCell = page.getByRole('cell', { name: 'Deprecated' });
    this.experimentalCell = page.getByRole('cell', { name: 'Experimental' });
    this.hiddenCell = page.getByRole('cell', { name: 'Hidden' });
    this.selectedCount = page.getByTestId('selected-count')
    this.clearAllSelectedButton = page.getByTestId('clear-selection')
    this.selectAllCheckbox = page.getByTestId('select-all-checkbox');
    this.orderDateText = page.getByText('store id');
    this.primaryKeySection = page.locator('div').filter({ hasText: /^Primary key$/ });
    this.typeSelect = page.getByTestId('type-select');
    this.currentOrderDateText = page.getByText('Current:store id');
  }

  async navigateToPropertiesAfterClickingObjectType() {
  
    await this.page.getByTestId('tab-properties').click();
    await expect(this.page.getByTestId('toolbar-header')).toBeVisible();
  }

  async deletePredefinedProperty(propertyName: string) {
   
    await this.page.getByRole('button', { name: 'Create new' }).first().click();
    await this.page.getByText(propertyName).click();
    await expect(this.deleteIcon).toBeVisible();
    await this.deleteIcon.click();
    await this.deleteConfirmButton.click();
    await this.page.waitForTimeout(5000);
  }

  async createProperty(propertyName: string, desc: string = 'no desc') {
    await this.createPropertyButton.click();
    await this.nameInput.fill(propertyName);
    await this.descriptionInput.fill(desc);
    await this.backingColumnInput.click();
    await this.backingColumnOption.click();
    await this.saveButton.click();
    await expect(this.page.locator('span').filter({ hasText: propertyName })).toBeVisible();
    await this.page.waitForTimeout(2000);
  }

  async openPropertyPanelByName(propertyName: string) {
    await this.page.getByText(propertyName).click();
    await expect(this.nameInput).toBeVisible();
  }
  

  async editProperty(newName: string, newDescription: string) {
    await this.nameInput.fill(newName);
    await this.descriptionInput.fill(newDescription);
    await this.page.getByRole('button', { name: 'Save' }).click();
    await expect(this.page.getByText(newName)).toBeVisible();
  }

  async goToOverviewTab() {
    await this.page.waitForTimeout(2000)
    await this.overviewTab.click();
  }

  async openEditorTab() {
    await this.tabProperties.click();
    await this.asideOpenButton.click();
  }

  async verifyInitialEditorState() {
    await expect(this.noPropertyText).toBeVisible();
    await this.page.getByText('fact Count').click();
    await expect(this.page.getByTestId('type-select')).toBeVisible();
  }

  async applyAndClearFilters() {
    await this.filtersPopover.click();
    await this.visibilityCheckbox.check();
    await this.filtersUpdateButton.click();
    await this.filtersPopover.click();
    await this.filtersClearButton.click();
    await this.filtersUpdateButton.click();
  }
   async bulkChangeVisibilityAndStatus() {
    await this.unitSalesCheckbox.check();
    await this.storeSalesCheckbox.check();

    await this.statusPopover.click();
    await this.page.getByTestId('status-deprecated').click();

    await this.visibilityPopover.click();
    await this.page.getByTestId('visibility-option-prominent').click();

    await expect(this.prominentCell.first()).toBeVisible();
    await expect(this.prominentCell.nth(1)).toBeVisible();
    await expect(this.deprecatedCell.first()).toBeVisible();
    await expect(this.deprecatedCell.nth(1)).toBeVisible();

    await this.visibilityPopover.click();
    await this.page.getByTestId('visibility-option-hidden').click();

    await this.statusPopover.click();
    await this.page.getByTestId('status-experimental').click();

    await expect(this.experimentalCell.first()).toBeVisible();
    await expect(this.experimentalCell.nth(1)).toBeVisible();
    await expect(this.hiddenCell.first()).toBeVisible();
    await expect(this.hiddenCell.nth(1)).toBeVisible();
     await this.page.getByTestId('edit-actions').getByTestId('edit-status-popover').click();
     await this.page.getByTestId('status-active').click();
     await this.page.getByTestId('edit-actions').getByTestId('edit-visibility-popover').click();
     await this.page.getByTestId('visibility-option-normal').click();
     await this.selectAllCheckbox.check();
     await expect(this.selectedCount).toContainText('11 properties selected');
     await this.clearAllSelectedButton.click();

    // await expect(this.saveButton).toBeEnabled();
  }

  async verifyEditorUIElements() {
    await expect(this.descriptionInputTestId).toBeVisible();
    await expect(this.nameInputTestId).toBeVisible();

    await expect(this.statusLabel).toBeVisible();
    await expect(this.visibilityLabel).toBeVisible();
    await expect(this.titleKeyText).toBeVisible();
    await expect(this.primaryKeyText).toBeVisible();
    await expect(this.deleteIcon).toBeVisible();
  }

  async checkMultiplePropertiesSelection() {
    await this.selectAllCheckbox.waitFor({ state: 'visible' });
    await this.selectAllCheckbox.check();
    await expect(this.filtersPopover).toHaveAttribute('disabled', '');

    await this.selectAllCheckbox.uncheck();
    await this.page.waitForTimeout(5000);
  }

  async validatePrimaryKeyRestrictions() {
     // Wait for and click Order date
    await this.page.waitForSelector('text=month of Year', { state: 'visible' });
    await this.page.getByText('month of Year').click();

    // Wait for and click Primary key
    await this.page.waitForSelector('div:has-text("Primary key")', { state: 'visible' });
    await this.page.locator('div').filter({ hasText: /^Primary key$/ }).click();

    // Handle Decimal type
    await this.page.waitForSelector('[data-testid="type-select"]', { state: 'visible' });
    await this.page.getByTestId('type-select').click();
    await expect(this.page.locator('role=option[name="Decimal"]')).not.toBeVisible()
    await this.page.waitForTimeout(2000);

    
    // Handle Float type
    await this.page.getByText('month of Year').first().click();
    await this.page.waitForSelector('[data-testid="type-select"]', { state: 'visible' });
    await this.page.getByTestId('type-select').click();
    await expect(this.page.locator('role=option[name="Float"]')).not.toBeVisible()

    // Handle Double type
    await this.page.getByText('month of Year').first().click();
    await this.page.waitForSelector('[data-testid="type-select"]', { state: 'visible' });
    await this.page.getByTestId('type-select').click();
    expect(this.page.locator('role=option[name="Double"]')).not.toBeVisible
    await this.page.waitForTimeout(2000);
    await this.page.waitForSelector('text=Current:month of Year', { state: 'visible' });
    await expect(this.page.getByText('Current:month of Year')).toBeVisible();
    

    // Handle Boolean type
    await this.page.getByText('month of Year').first().click();
    await this.page.waitForSelector('[data-testid="type-select"]', { state: 'visible' });
    await this.page.getByTestId('type-select').click();
    await this.page.waitForSelector('role=option[name="Boolean"]', { state: 'visible' });
    await this.page.getByRole('option', { name: 'Boolean' }).click();
    await this.page.waitForTimeout(2000);
    await this.page.waitForSelector('text=Current:month of Year', { state: 'visible' });
    await expect(this.page.getByText('Not recommended for primary')).toBeVisible()

    await expect(this.page.getByText('Current:month of Year')).toBeVisible();

    // Handle Timestamp type
    await this.page.getByText('month of Year').first().click();
    await this.page.waitForSelector('[data-testid="type-select"]', { state: 'visible' });
    await this.page.getByTestId('type-select').click();
    await this.page.waitForSelector('role=option[name="Timestamp"]', { state: 'visible' });
    await this.page.getByRole('option', { name: 'Timestamp' }).click();
    await this.page.waitForTimeout(2000);
    await this.page.waitForSelector('text=Current:month of Year', { state: 'visible' });
    await expect(this.page.getByText('Not recommended for primary')).toBeVisible()
    await expect(this.page.getByText('Current:month of Year')).toBeVisible();

    // Handle Date type
    await this.page.getByText('month of Year').first().click();
    await this.page.waitForSelector('[data-testid="type-select"]', { state: 'visible' });
    await this.page.getByTestId('type-select').click();
    await this.page.waitForSelector('role=option[name="Date"]', { state: 'visible' });
    await this.page.getByRole('option', { name: 'Date' }).click();
    await this.page.waitForTimeout(2000);
    await this.page.waitForSelector('text=Current:month of Year', { state: 'visible' });
    await this.page.pause()
    await expect(this.page.getByText('Not recommended for primary')).toBeVisible()

    await expect(this.page.getByText('Current:month of Year')).toBeVisible();

  }
  async clickToTabPropertiesButton() {
    await this.tabProperties.click();

  }

  async changePropertyPrimarykeyStatus(propertyName: string,dataType:string ) {
    await this.page.getByText(propertyName).click({timeout: 6000});
    await this.page.locator('div').filter({ hasText: /^Primary key$/ }).click();
    // await expect(this.page.getByText('This type cannot be used as a primary key')).toBeVisible()

  }

  async changePropertyType(propertyName: string, newType: string) {
     await this.page.getByText(propertyName).click();
    await this.page.locator('div').filter({ hasText: /^Primary key$/ }).click();
    await this.page.getByTestId('type-select').click()
    await this.page.getByRole('option', { name: newType }).click();
    await this.saveButton.click();
    await this.page.getByText(propertyName).click({timeout: 6000});
    await expect(this.typeSelect).toHaveValue(newType);
     await this.page.getByTestId('type-select').click();
  await expect(this.page.locator('body')).toMatchAriaSnapshot(`
    - listbox "Type":
      - option "String"
      - option "Int"
      - option "Timestamp"
      - option "Date" [selected]
      - option "BigInt"
      - option "Boolean"
    `);
      await this.page.reload();
    
  }



  async modifyRegionPropertyType() {
    await this.page.locator('div').filter({ hasText: /^Region$/ }).click();
    await this.page.getByText('Region').click();
    await this.typeSelect.click();
    await this.page.getByRole('option', { name: 'Decimal' }).click();
    await expect(this.saveButton).toBeVisible();
  }

  async verifyRegionPrimaryKey() {
    await this.primaryKeySection.click();
    await expect(this.page.getByText('RegionPrimary Key')).toBeVisible();
  }
}
