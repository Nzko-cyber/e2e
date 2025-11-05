import { Page, expect, Locator } from '@playwright/test';
import { OntologyBasePage } from './BasePage';
import envCache from '@support/datas/env-cache.json';

export class ObjectTypePage extends OntologyBasePage {
  private readonly newObjectTypeButton: Locator;
  private readonly nameSingularInput: Locator;
  private readonly namePluralInput: Locator;
  private readonly descriptionInput: Locator;
  private readonly selectButton: Locator;
  private readonly projectLink: string;
  private readonly datasetproducts: Locator;
  private readonly datasetTransactions: Locator;
  private readonly dialogSelectButton: Locator;
  private readonly nextButton: Locator;
  private readonly createButton: Locator;
  private readonly searchInput: Locator;
  private readonly linkByName: (name: string) => Locator;
  private readonly menuButton: Locator;
  private readonly deleteButton: Locator;
  private readonly backButton: Locator;
  private readonly metadataStepElements: Locator[];
  private readonly propertyTypeSelectors: Locator[];
  private readonly propertyRemoveButtons: Locator[];
  private readonly propertyNameInputs: Locator[];
  private readonly titleKeySelect: Locator;
  private readonly primaryKeySelect: Locator;
  private readonly addPropertyButton: Locator;
  private readonly propertySourceSelect: Locator;
  private readonly objectTypePverviewPageTitule: Locator;
  private readonly openDialogButton: Locator;
  private readonly filtersButton: Locator;
  private readonly tableName: Locator;
  private readonly tableGroup: Locator;
  private readonly tableVisibility: Locator;
  private readonly tableStatus: Locator;
  private readonly editObjectTypeGroupsPopover: Locator;
  private readonly indexStatus: Locator;
  private readonly objectTypeVisibility: Locator;
  private readonly statusField: Locator;
  private readonly apiField: Locator;
  private readonly idField: Locator;
  private readonly ridField: Locator;
  private readonly createNewPropertyButton: Locator;
  private readonly actionTypesCardCreateNewButton: Locator;
  private readonly newLinkTypeButton: Locator;
  private readonly addDatasourceButton: Locator;
  private readonly usageCardCreateNewButton: Locator;
  private readonly toolbarSearchInput: Locator;
  private readonly pillButton: Locator;
  private readonly dropdownHeader: Locator;
  private readonly pillsInputField: Locator;
  private readonly checkbox: Locator;
  private readonly saveButton: Locator;
  private readonly updatedMessage: Locator;
  private readonly groupName: Locator;
  private readonly searchTextbox: Locator;
  private readonly objectTypeCheckbox: Locator;
  private readonly editVisibilityPopover: Locator;
  private readonly visibilityOptionProminent: Locator;
  private readonly editStatusPopover: Locator;
  private readonly statusExperimental: Locator;
  private readonly clearButton: Locator;
  private readonly clearInputButton: Locator;
  private readonly prominentCell: Locator;
  private readonly propertyCardTitle: Locator;
  private readonly backingColumnTextbox: Locator;
  private readonly typeSelect: Locator;
  private readonly objectTypeTab: Locator;
  private readonly closeActionIcon: Locator;
  private readonly createNewGroupButton: Locator;
  private readonly clearGlobalSearchButton: Locator;
  private readonly asideopenButton: Locator;

  constructor(page: Page) {
    super(page);
    this.newObjectTypeButton = page.getByRole('button', { name: 'New object type' });
    this.nameSingularInput = page.getByLabel('Object Type namesingular');
    this.namePluralInput = page.getByLabel('Object Type nameplural');
    this.descriptionInput = page.getByPlaceholder('Enter description...');
    this.selectButton = page.getByRole('button', { name: 'Select' });
    this.projectLink = envCache.mainEnv.projectId;
    this.datasetproducts = page.getByText('DataSetproduct');
    this.datasetTransactions = page.getByText('DataSettransactions');
    this.dialogSelectButton = page.getByTestId('dialog-footer-select-button');
    this.nextButton = page.getByRole('button', { name: 'Next' });
    this.createButton = page.getByRole('button', { name: 'Create' });
    this.searchInput = page.getByPlaceholder('Search', { exact: true });
    this.linkByName = (name: string) => page.getByRole('link', { name });
    this.menuButton = page.getByTestId('menu');
    this.deleteButton = page.getByTestId('menu-delete');
    this.backButton = page.getByTestId('back-button');
    this.objectTypePverviewPageTitule = page.getByRole('heading', { name: 'Object Types' });
    this.openDialogButton = page.getByTestId('open-add-object-type-dialog-button');
    this.filtersButton = page.getByTestId('filters-toggle-button');
    this.tableName = page.getByRole('cell', { name: 'Name' })
    this.tableGroup = page.getByRole('cell', { name: 'Groups' })
    this.tableVisibility = page.getByRole('cell', { name: 'Visibility' })
    this.tableStatus = page.getByRole('cell', { name: 'Status' })
    this.toolbarSearchInput = page.getByTestId('toolbar-search-container')
    this.editObjectTypeGroupsPopover = page.getByTestId('edit-object-groups-popover')
    this.indexStatus = page.getByText('Index status')
    this.statusField = page.getByTestId('status-badge')
    this.objectTypeVisibility = page.getByText('Visibility')
    this.apiField = page.getByTestId('api-field')
    this.idField = page.getByTestId('id-field')
    this.typeSelect = page.getByTestId('type-select');
    this.ridField = page.getByTestId('rid-field')
    this.clearGlobalSearchButton = page.getByTestId('clear-search-button');
    this.createNewGroupButton = page.getByTestId('create-new-group-button')
    this.propertyCardTitle = page.getByTestId('property-card-title');
    this.backingColumnTextbox = page.getByText('Unable to select a dataset')
    this.closeActionIcon = page.getByTestId('close-icon');
    this.asideopenButton = page.getByTestId('aside-open-icon');


    this.metadataStepElements = [
      page.getByTestId('metadata-step-title-main'),
      page.getByTestId('metadata-step-object-name'),
      page.getByTestId('metadata-step-object-plural-name'),
      page.getByTestId('metadata-step-description'),
      page.getByTestId('metadata-step-id'),
      page.getByTestId('edit-object-groups-popover'),
      page.getByTestId('metadata-step-datasource').locator('div').nth(1),
      page.getByTestId('metadata-step-import-dataset-btn')
    ];

      
    this.propertyRemoveButtons = [
      page.getByTestId('property-remove-button-14'),
      page.getByTestId('property-remove-button-13'),
      page.getByTestId('property-remove-button-12')
    ];
    this.propertyNameInputs = [
      page.getByTestId('property-name-input-2'),
      page.getByTestId('property-name-input-6')
    ];
    this.titleKeySelect = page.getByTestId('title-key-select');
    this.primaryKeySelect = page.getByTestId('primary-key-select');
    this.addPropertyButton = page.getByTestId('add-property-button');
    this.propertySourceSelect = page.getByTestId('property-source-select-12');
    this.editObjectTypeGroupsPopover = page.getByTestId('edit-object-groups-popover');
    this.pillsInputField = page.getByTestId('pills-input-field');
    this.checkbox = page.locator('[data-testid^="group-item-"]').first();
    this.saveButton = page.getByTestId('edit-group-save-button');
    this.updatedMessage = page.getByText('Object properties updated!');
    this.groupName = page.getByTestId('group-name-0');
    this.searchTextbox = page.getByRole('textbox', { name: 'Search', exact: true });
    this.editVisibilityPopover = page.getByTestId('toolbar-section').getByTestId('edit-visibility-popover');
    this.visibilityOptionProminent = page.getByTestId('visibility-option-prominent');
    this.editStatusPopover = page.getByTestId('toolbar-section').getByTestId('edit-status-popover');
    this.statusExperimental = page.getByTestId('status-experimental');
    this.clearButton = page.getByText('Clear');
    this.clearInputButton = page.getByRole('button', { name: 'Clear input' });
    this.prominentCell = page.getByRole('cell', { name: 'Prominent' });
    this.createNewPropertyButton = page.getByTestId('create-new-property-button');
    this.actionTypesCardCreateNewButton = page.getByTestId('action-types-card-grid').getByTestId('create-new-button');
    this.newLinkTypeButton = page.getByTestId('new-link-type-button');
    this.addDatasourceButton = page.getByTestId('add-datasource-button');
    this.objectTypeTab = page.getByTestId('tabs-object-types');

    this.usageCardCreateNewButton = page.getByTestId('usage-card-grid').getByTestId('create-new-button');
  }
  async openObjectTypePage() {
    await this.gotoOntologyPage();
    await this.objectTypeTab.click();
  }

  async createObjectType(name: string, plural: string = 'test', description: string = 'no desc') {

    await this.newObjectTypeButton.click();
    await this.nameSingularInput.fill(name);
    await this.namePluralInput.fill(plural);
    await this.descriptionInput.fill(description);
  }

  async validateMetadataStepElements() {
    for (const element of this.metadataStepElements) {
      await expect(element).toBeVisible();
    }
  }

  async testSearchFunctionality(searchTerm: string) {
    await this.searchTextbox.click();
    await this.searchTextbox.fill(searchTerm);
    await this.objectTypeCheckbox.waitFor({ state: 'visible' });
    await this.objectTypeCheckbox.click();
  }

  

async editObjectTypeGroup(name: string) {
  await this.editObjectTypeGroupsPopover.waitFor({ state: 'visible' });
  await this.editObjectTypeGroupsPopover.click();


  await this.page.getByTestId(`checkbox-${envCache.mainEnv.ontologyGroupId2}`).click();
  await this.page.getByTestId(`checkbox-${envCache.mainEnv.ontologyGroupId}`).click();
  await this.saveButton.click()


  

  await expect(this.updatedMessage).toBeVisible();
  await expect(this.groupName).toBeVisible();
}
async clearGlobalSearchButton2() {
  await this.clearGlobalSearchButton.waitFor({ state: 'visible' });
  await this.clearGlobalSearchButton.click();
}
  
  async uploadBackingDataset(dataset: 'product' | 'transactions') {
    await this.selectButton.click();
    await this.page.locator('a').filter({ hasText: 'All Projects' }).click();
    await this.page.locator('a').filter({ hasText: envCache.mainEnv.projectId }).click();
    await this.page.getByText(`Test Folder`).click();
    await this.page.getByText(`datasets`).click();
    if (dataset === 'product') {
      await this.datasetproducts.click();
    } else {
      await this.datasetTransactions.click();
    }
    await this.dialogSelectButton.click();
    await expect(this.page.getByText(`${envCache.mainEnv.projectId}/${dataset}`)).toBeVisible({ timeout: 20000 });
   
  }
  async clickNextButton() {
  
    await this.nextButton.click();
  }
  async clickCreateButton() {
    await this.createButton.click();
  }
  async verifyObjectTypesPageElement() {
      await expect(this.objectTypePverviewPageTitule).toBeVisible();
    await expect(this.openDialogButton).toBeVisible();
    await expect(this.filtersButton).toBeVisible();
    await expect(this.tableName).toBeVisible();
    await expect(this.tableGroup).toBeVisible();
    await expect(this.tableVisibility).toBeVisible();
    await expect(this.tableStatus).toBeVisible();
  }
async verifyObjectTypePageElements() {
  await expect(this.editObjectTypeGroupsPopover).toBeVisible();
  await expect(this.indexStatus).toBeVisible();
  await expect(this.objectTypeVisibility).toBeVisible();
  await expect(this.statusField).toBeVisible();
  await expect(this.apiField).toBeVisible();
  await expect(this.idField).toBeVisible();
  await expect(this.ridField).toBeVisible();
  await expect(this.createNewPropertyButton).toBeVisible();
  await expect(this.actionTypesCardCreateNewButton).toBeVisible();
  await expect(this.newLinkTypeButton).toBeVisible();
  await expect(this.addDatasourceButton).toBeVisible();
  await expect(this.usageCardCreateNewButton).toBeVisible();
}
  async fillPropertiesFlow() {
    for (const btn of this.propertyRemoveButtons) {
      await btn.click();
    }

     await this.page.waitForSelector('[data-testid="property-type-select-2"]', { state: 'visible' });
  await this.page.getByTestId('property-type-select-2').click();

  const intOption = this.page.getByRole('option', { name: 'Int', exact: true }).first();
  await intOption.waitFor({ state: 'visible' });
  await intOption.click();

  await this.page.waitForSelector('[data-testid="property-type-select-4"]', { state: 'visible' });
  await this.page.getByTestId('property-type-select-4').click();

  const floatOption = this.page.getByRole('option', { name: 'Float', exact: true }).first();
  await floatOption.waitFor({ state: 'visible' });
  await floatOption.click();

    await this.propertyNameInputs[0].fill('Updated_brand_name');
    await this.propertyNameInputs[1].fill(' ');
    await this.titleKeySelect.click();
    await this.page.getByRole('option', { name: 'brand Name' }).click();
    await this.titleKeySelect.click();
    await this.primaryKeySelect.click();
    await this.page.getByRole('option', { name: 'brand Name' }).click();
    await this.primaryKeySelect.click();
    await this.page.getByRole('option', { name: 'Product Class Id' }).click();
    await this.nextButton.waitFor({ state: 'visible', timeout: 10000 });
    const isDisabled = await this.nextButton.isDisabled();
    console.log(`Next button disabled: ${isDisabled}`);
    await this.page.getByTestId('property-name-input-6').click({force:true});
    await this.page.getByTestId('property-name-input-6').fill('gross weight');
    await this.nextButton.click()
    await this.backButton.click();
    await this.addPropertyButton.click();
    await this.propertySourceSelect.click();
    await this.page.getByRole('option', { name: 'shelf_width' }).click();
   
  }
  async simpleSearch(name:string){
    await this.page.getByTestId('search-icon').last().click()
    await this.page.getByTestId('search-input').last().fill(name)

  }

  async searchAndOpenObjectType(name: string) {
    await this.searchInput.click();
    await this.searchInput.fill(name);
    await this.page.waitForTimeout(2000);
     const paginationContainer = this.page.getByTestId('object-types-pagination');
    const lastButton = paginationContainer.getByRole('button').last();
    await this.page.getByTestId('tabs-object-types').click();
    if (await lastButton.isEnabled()) {
      await lastButton.click();
    }    
    await this.linkByName(name).click();
  }

  async deleteObjectType(name: string) {
    await this.searchAndOpenObjectType(name);
    await this.menuButton.click();
    await this.deleteButton.click();
    await this.backButton.click();
  }

  async deleteObjectTypeDirect(name: string) {
    await this.menuButton.click();
    await this.deleteButton.click();
  }

  async changePropertyType(typeName: string) {
    await this.page.getByTestId('type-select').click();
    await this.page.getByRole('option', { name: typeName }).click();
  }

  async assertCurrentPrimaryKeyIs(propertyName: string) {
    await expect(this.page.getByText(`Current:${propertyName}`)).toBeVisible();
  }

  async openPropertyFromTab(propertyName: string) {
    await this.page.getByTestId('tab-properties').click();
    await this.page.getByText(propertyName).first().click();
  }

  async togglePrimaryKeySection() {
    await this.page.locator('div').filter({ hasText: /^Primary key$/ }).click();
  }

  async assertPrimaryKeyIsVisibleFor(propertyName: string) {
    await expect(this.page.getByText(`${propertyName}Primary Key`)).toBeVisible();
  }

  async assertPrimaryKeyIsNotVisibleFor(propertyName: string) {
    await expect(this.page.getByText(`${propertyName}Primary Key`)).not.toBeVisible();
  }

  async testObjectTypeSelectionAndBulkActions() {
    await this.objectTypeCheckbox.waitFor({ state: 'visible' });
    await this.objectTypeCheckbox.click();

    await this.editVisibilityPopover.waitFor({ state: 'visible' });
    await this.editVisibilityPopover.click();
    await this.visibilityOptionProminent.click();

    await this.editStatusPopover.waitFor({ state: 'visible' });
    await this.editStatusPopover.click();
    await this.statusExperimental.click();

    await this.editVisibilityPopover.waitFor({ state: 'visible' });
    await this.editVisibilityPopover.click();
    await this.visibilityOptionProminent.click();

    await expect(this.prominentCell.first()).toBeVisible();
    await expect(this.prominentCell.nth(1)).toBeVisible();

    await this.clearButton.waitFor({ state: 'visible' });
    await this.clearButton.click();

    await this.clearInputButton.waitFor({ state: 'visible' });
    await this.clearInputButton.click();

    await this.page.waitForTimeout(3000);
  }

  async checkPropertiesPageUI() {
    await this.createNewPropertyButton.waitFor({ state: 'visible' });
    await expect(this.createNewPropertyButton).toBeVisible();
    await expect(this.actionTypesCardCreateNewButton).toBeVisible();
    await expect(this.newLinkTypeButton).toBeVisible();
    await expect(this.addDatasourceButton).toBeVisible();
    await expect(this.usageCardCreateNewButton).toBeVisible();
   

   
    await this.createNewPropertyButton.click();
    //  await this.closeActionIcon.waitFor({ state: 'visible' });
    // await this.closeActionIcon.click();
    await this.asideopenButton.waitFor({ state: 'visible' });

    await this.propertyCardTitle.waitFor({ state: 'visible' });
    await expect(this.propertyCardTitle).toBeVisible();
    // await expect(this.backingColumnTextbox).toBeVisible();

    await this.typeSelect.waitFor({ state: 'visible' });
    await this.typeSelect.click();
    await this.page.getByRole('option', { name: 'Int', exact: true }).click();
    await expect(this.propertyCardTitle.locator('svg')).toBeVisible();

    

    await this.addPropertyButton.waitFor({ state: 'visible' });
    await this.addPropertyButton.click();
  }
  async clickSaveButton(){
    (await this.getByTestId('save-button')).click()
    

    
  }

  // async navigateToObjectTypesPage() {
  //   await this.page.waitForTimeout(1500);
  //   await this.page.getByRole('link').filter({ hasText: 'Ontology Management' }).click();
  //   await this.page.waitForSelector('[data-testid="discover-header-title-viewed"]');
  //   await expect(this.page.getByTestId('discover-header-title-viewed')).toContainText('Recently viewed object types');
  //   await this.page.waitForSelector('[data-testid="tabs-object-types"]');
  //   await this.page.getByTestId('tabs-object-types').click();
  // }

  async verifyTableObjectsDisplay() {
    await expect(this.objectTypePverviewPageTitule).toBeVisible();
    await expect(this.openDialogButton).toBeVisible();
    await expect(this.filtersButton).toBeVisible();
    await expect(this.tableName).toBeVisible();
    await expect(this.tableGroup).toBeVisible();
    await expect(this.tableVisibility).toBeVisible();
    await expect(this.tableStatus).toBeVisible();
  }

  async navigateToPageNumber() {
     const paginationContainer = this.page.getByTestId('object-types-pagination');
    const lastButton = paginationContainer.getByRole('button').last();
    await this.page.getByTestId('tabs-object-types').click();
    if (await lastButton.isEnabled()) {
      await lastButton.click();
    }    
  }

  async searchObjectType(searchTerm: string) {
    await this.searchTextbox.click();
    await this.searchTextbox.fill(searchTerm);
   
  }

  async performBulkActions() {
    await this.page.getByTestId(`object-type-checkbox-${envCache.mainEnv.objectTypeResult[0]}`).getByRole('checkbox').check();
    await this.page.getByTestId(`object-type-checkbox-${envCache.mainEnv.objectTypeResult[1]}`).getByRole('checkbox').check();
    await this.page.getByTestId(`object-type-checkbox-${envCache.mainEnv.objectTypeResult[2]}`).getByRole('checkbox').check();


    await this.editVisibilityPopover.waitFor({ state: 'visible' });
    await this.editVisibilityPopover.click();
    await this.visibilityOptionProminent.click();

    await this.editStatusPopover.waitFor({ state: 'visible' });
    await this.editStatusPopover.click();
    await this.statusExperimental.click();

    await this.editVisibilityPopover.waitFor({ state: 'visible' });
    await this.editVisibilityPopover.click();
    await this.visibilityOptionProminent.click();

    await expect(this.prominentCell.first()).toBeVisible();
    await expect(this.prominentCell.nth(1)).toBeVisible();

    await this.clearButton.waitFor({ state: 'visible' });
    await this.clearButton.click();

    // await this.clearInputButton.waitFor({ state: 'visible' });
    // // await this.clearInputButton.click();

    await this.page.waitForTimeout(3000);
  }


}
