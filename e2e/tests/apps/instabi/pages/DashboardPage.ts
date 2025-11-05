import { Page, expect, Locator } from '@playwright/test';
import { InstaBiBasePage } from './BasePage';
import  envCache  from '@support/datas/env-cache.json';
import { analysisName, dashname } from '@support/datas/test-data';
import { env } from 'process';

export class InstaBiPage extends InstaBiBasePage {
  private readonly categoriesDropZone: Locator;
  private readonly valuesDropZone: Locator;
  private readonly clusterDropZone: Locator;
  private readonly searchInput: Locator;
  private readonly editorTabDisplay: Locator;
  private readonly controlContainer: Locator;
  private readonly filterZone: Locator;
  private readonly sortingButton: Locator;
  private readonly semanticModelContentNavbar: Locator;
  private readonly semanticModelHeader: Locator;
  
  private readonly areaChartLink: Locator;
  private readonly dashboardNameInput: Locator;
  private readonly dashboardDescInput: Locator;
  private readonly dashboardSubmitButton: Locator;
  private readonly dashboardContentHeading: Locator;
  private readonly semanticModelButton: Locator;
  private readonly addSemanticModelButton: Locator;
  private readonly dashboardEditArea: Locator;
  private readonly saveButton: Locator;
  
  private readonly dashboardsExpendIcon: Locator;
  private readonly dashboardsCollapseIcon: Locator;
  private readonly settingsToolButton: Locator;
  private readonly aiAssistantButton: Locator;
  private readonly dashboardEditorTabsList: Locator;
  private readonly dashboardEditorCollapseIcon: Locator;
  private readonly controlContentEdit: Locator;
  private readonly controlHeaderSettingsIcon: Locator;
  private readonly generalTabButton: Locator;
  private readonly titleTextbox: Locator;
  private readonly editButton: Locator;
  private readonly showTitleCheckbox: Locator;
  
  private readonly testControlsLink: Locator;
  private readonly pwTestAnalysisLink: Locator;
  private readonly containerIdleTitle: Locator;
  private readonly publishButton: Locator;
  private readonly dashboardsContent: Locator;
  private readonly previewButton: Locator;
  private readonly controlSettingsIcon: Locator;
  private readonly addTabButton: Locator;
  private readonly addTabInput: Locator;
  private readonly tabSaveButton: Locator;
  private readonly controlContainerTitle: Locator = this.page.getByTestId('control-container-title');
  private readonly controliconSettings: Locator;
  private readonly barchartLink: Locator = this.page.locator('a').filter({ hasText: 'Bar Chart' });
  private readonly columnchartLink: Locator = this.page.locator('a').filter({ hasText: 'Column Chart' });
  private readonly linechartLink: Locator = this.page.locator('a').filter({ hasText: 'Line Chart' });
  private readonly piechartLink: Locator = this.page.locator('a').filter({ hasText: 'Pie Chart' });
  private readonly keymetrikLink: Locator = this.page.locator('a').filter({ hasText: 'Key Metric' });
  private readonly funnelchartLink: Locator = this.page.locator('a').filter({ hasText: 'Funnel Chart' });
  private readonly treemapchartLink: Locator = this.page.locator('a').filter({ hasText: 'Treemap Chart' });
  private readonly datalabelchartLink: Locator = this.page.locator('a').filter({ hasText: 'Data Label' });
  private readonly fillgaugechartLink: Locator = this.page.locator('a').filter({ hasText: 'Fill Gauge' });
  private readonly gaugaechartLink: Locator = this.page.locator('a').filter({ hasText:  /^Gauge$/ });
  private readonly scatterchartLink: Locator = this.page.locator('a').filter({ hasText: 'Scatter Chart' });
  private readonly polarchart: Locator = this.page.locator('a').filter({ hasText: 'Polar Chart' });
  private readonly pointchart: Locator = this.page.locator('a').filter({ hasText: 'Point Chart' });
  private readonly radarchart: Locator = this.page.locator('a').filter({ hasText: 'Radar Chart' });
  private readonly tablechart: Locator = this.page.locator('a').filter({ hasText: 'Table' });
  private readonly waterfallchart: Locator = this.page.locator('a').filter({ hasText: 'Waterfall Chart' });




  private tabDropdown: Locator; 
  private dashboardEditInput: Locator;
  private readonly filter: Locator;
  private readonly dimensionsScrollArea: Locator;
  private readonly measuresScrollArea: Locator;
  
  private readonly  categoryNodeLocator: Locator;
  private readonly editorTabData: Locator;

  constructor(page: Page) {
    super(page);
    
    this.categoriesDropZone = page.getByTestId('drop-zone-RowAxis');
    this.valuesDropZone = page.getByTestId('drop-zone-ColumnAxis');
    this.clusterDropZone = page.getByTestId('drop-zone-cluster');
    this.searchInput = page.getByTestId('search-input');
    this.sortingButton = page.getByTestId('sorting-button');
   this.categoryNodeLocator = page.getByTestId('tree-node-Category').locator('div');
     this.editorTabDisplay = page.getByTestId('editor-tab-display');
    this.controlContainer = page.locator('[data-testid^="control-container-"]').first();
    this.semanticModelContentNavbar = page.getByTestId('semantic-model-content-navbar');
    this.semanticModelHeader = page.getByTestId('semantic-model-header');
    this.semanticModelButton = page.getByTestId('semantic-model-menu');
    this.addSemanticModelButton = page.getByTestId('semantic-model-add-item');
  
    this.areaChartLink = page.locator('a').filter({ hasText: 'Area Chart' });
   this.filterZone = page.getByTestId('dashboard-filters-container').getByTestId('filters-scroll-area').locator('div').nth(3);
    this.dashboardEditInput = page.getByTestId('dashboard-settings-name-input')
    this.dashboardNameInput = page.getByTestId('dashboard-name-input').last();
    this.saveButton = page.getByRole('button', { name: 'Save' })
    this.dashboardsCollapseIcon = page.getByTestId('dashboards-collapse-icon');
    this.dashboardsExpendIcon = page.getByTestId('dashboards-expand-icon');
    this.dashboardEditArea = page.getByTestId('dashboard-description-input');
    this.dashboardDescInput = page.getByTestId('dashboard-description-textarea');
    this.dashboardSubmitButton = page.getByTestId('create-dashboard-submit-button');
    this.dashboardContentHeading = page.getByTestId('dashboard-content-container').getByRole('heading');
    this.settingsToolButton = page.getByTestId('settings-tool-button');
    this.aiAssistantButton = page.getByTestId('ai-assistant-button');
    this.dashboardEditorTabsList = page.getByTestId('dashboard-editor-tabs-list');
    this.dashboardEditorCollapseIcon = page.getByTestId('dashboard-editor-collapse-icon');
    this.controlContentEdit = page.getByTestId('control-content-edit-2ed10468-1a5d-49f1-8b93-f0efdcf9ee8a');
    this.controlHeaderSettingsIcon = page.getByTestId('control-header-2ed10468-1a5d-49f1-8b93-f0efdcf9ee8a').getByTestId('control-icon-settings');
    this.generalTabButton = page.getByRole('button', { name: 'General' });
    this.titleTextbox = page.getByRole('textbox', { name: 'Title' });
    this.previewButton = page.getByRole('button', { name: 'Preview' });
    this.editButton = page.getByRole('button', { name: 'Edit' });
    this.showTitleCheckbox = page.getByRole('checkbox', { name: 'Show title' });
   
    this.testControlsLink = page.locator('a').filter({ hasText: 'Test_Controls' });
    this.pwTestAnalysisLink = page.locator('a').filter({ hasText: 'Pw_test_Analysis' });
    this.containerIdleTitle = page.getByTestId('container-idle-title');
    this.publishButton = page.getByRole('button', { name: 'Publish' });
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.dashboardsContent = page.getByTestId('dashboards-content');
    this.previewButton = page.getByRole('button', { name: 'Preview' });
    this.addTabButton = page.getByTestId('add-tab-button')
    this.controliconSettings = page.getByTestId('control-icon-settings');
    this.addTabInput = page.getByTestId('add-tab-input')
    this.tabSaveButton = page.getByTestId('add-tab-save-button');
    this.tabDropdown = page.getByTestId('edit-tab-icon');
    this.controlSettingsIcon = page.getByTestId('control-header-2ed10468-1a5d-49f1-8b93-f0efdcf9ee8a').getByTestId('control-icon-settings');
    this.dimensionsScrollArea = page.getByTestId('dimensions-scroll-area');
    this.measuresScrollArea = page.getByTestId('measures-scroll-area');
    this.editorTabDisplay = page.getByTestId('editor-tab-display');
    this.editorTabData = page.getByTestId('editor-tab-data');
  }

  async createNewDashboard(name: string, description: string) {
  await this.page.waitForTimeout(2000)
   await expect(this.page.getByRole('button', { name: 'Create New Dashboard' }).first()).toBeVisible({ timeout: 15000 });
  await this.page.getByRole('button', { name: 'Create New Dashboard' }).first().click({timeout:10000});

  await this.dashboardNameInput.first().fill(name);

  await this.page.waitForSelector('[data-testid="dashboard-description-textarea"]', { timeout: 10000 });
  await this.dashboardDescInput.fill(description);

  await this.page.waitForSelector('[data-testid="create-dashboard-submit-button"]', { timeout: 10000 });
  await this.dashboardSubmitButton.click();
  await this.page.waitForTimeout(3000)

  await expect(this.dashboardContentHeading).toContainText(
    'Create shareable dashboards with charts and visualizations',
    { timeout: 12000 }
  );
}


  async clickSemanticModelButton( ) {
    await this.semanticModelButton.click();
    await this.addSemanticModelButton.click();
  
  }

  async addAreaControl() {
    await this.delay(2000);
    await this.page.getByTestId('controls-tool-button').click();
    await this.areaChartLink.click();
    await this.page.getByRole('button', { name: 'Select' }).click();
  }
  async addBarControl() {
    await this.delay(2000);
    await this.page.getByTestId('controls-tool-button').click();
    await this.barchartLink.click();
    await this.page.getByRole('button', { name: 'Select' }).click();

  }
  async addScatterControl() {
    await this.delay(2000);
    await this.page.getByTestId('controls-tool-button').click();
    await this.scatterchartLink.click();
    await this.page.getByRole('button', { name: 'Select' }).click();
  }
  async addColumnControl() {
    await this.delay(2000);
    await this.page.getByTestId('controls-tool-button').click();
    await this.columnchartLink.click();
    await this.page.getByRole('button', { name: 'Select' }).click();

  }
  async addLineControl() {
    await this.delay(2000);
    await this.page.getByTestId('controls-tool-button').click();
    await this.linechartLink.click();
    await this.page.getByRole('button', { name: 'Select' }).click();
  }
  async addPieControl() {
    await this.delay(2000);
    await this.page.getByTestId('controls-tool-button').click();
    await this.piechartLink.click();
    await this.page.getByRole('button', { name: 'Select' }).click();
  }
  async addKeyMetricControl() {
    await this.delay(2000);
    await this.page.getByTestId('controls-tool-button').click();
    await this.keymetrikLink.click();
    await this.page.getByRole('button', { name: 'Select' }).click();
  }
  async addFunnelControl() {
    await this.delay(2000);
    await this.page.getByTestId('controls-tool-button').click();
    await this.funnelchartLink.click();
    await this.page.getByRole('button', { name: 'Select' }).click();
  }
  async addTreemapControl() {
    await this.delay(2000);
    await this.page.getByTestId('controls-tool-button').click();
    await this.treemapchartLink.click();
    await this.page.getByRole('button', { name: 'Select' }).click();
  }
  async addDataLabelControl() {
    await this.delay(2000);
    await this.page.getByTestId('controls-tool-button').click();
    await this.datalabelchartLink.click();
    await this.page.getByRole('button', { name: 'Select' }).click();
  }
  async addFillGaugeControl() {
    await this.delay(2000);
    await this.page.getByTestId('controls-tool-button').click();
    await this.fillgaugechartLink.click();
    await this.page.getByRole('button', { name: 'Select' }).click();
  }
  async addGaugeControl() {
    await this.delay(2000);
    await this.page.getByTestId('controls-tool-button').click();
    await this.gaugaechartLink.click();
    await this.page.getByRole('button', { name: 'Select' }).click();
  }
   async addPolarControl() {
    await this.delay(2000);
    await this.page.getByTestId('controls-tool-button').click();
    await this.polarchart.click();
    await this.page.getByRole('button', { name: 'Select' }).click();
  }
    async addPointControl() {
    await this.delay(2000);
    await this.page.getByTestId('controls-tool-button').click();
    await this.pointchart.click();
    await this.page.getByRole('button', { name: 'Select' }).click();
  }
  async addRadarControl() {
    await this.delay(2000);
    await this.page.getByTestId('controls-tool-button').click();
    await this.radarchart.click();
    await this.page.getByRole('button', { name: 'Select' }).click();
  }
    async addTableControl() {
    await this.delay(2000);
    await this.page.getByTestId('controls-tool-button').click();
    await this.tablechart.click();
    await this.page.getByRole('button', { name: 'Select' }).click();
  }
    async addWaterfallControl() {
    await this.delay(2000);
    await this.page.getByTestId('controls-tool-button').click();
    await this.waterfallchart.click();
    await this.page.getByRole('button', { name: 'Select' }).click();
  }


  async verifyControlEditor() {
    await this.page.getByTestId('control-editor-expand-icon').click();
    await this.page.getByTestId('dimensions-scroll-area').getByTestId(`toggle-button-${envCache.mainEnv.objectTypeName[0]}`).click();
    await this.page.getByTestId('measures-scroll-area').getByTestId(`toggle-button-${envCache.mainEnv.objectTypeName[0]}`).click();
    await expect(this.page.getByTestId('node-title-Category')).toBeVisible();
    await expect(this.page.getByTestId('file-icon-Category').locator('svg')).toBeVisible();
  }


  async checkingLink() {
    await expect(this.page.getByText(dashname).first()).toBeVisible();
    await expect(this.page.getByText(analysisName).first()).toBeVisible();
    await this.page.getByText(analysisName).first().click();

    await expect(this.containerIdleTitle).toContainText('Create shareable dashboards with charts and visualizations');
    await this.page.waitForSelector('button:has-text("Publish")');
    await expect(this.page.getByRole('button', { name: 'Publish' })).toBeVisible();
    await this.page.waitForSelector('button:has-text("Save")');
    await expect(this.page.getByRole('button', { name: 'Save' })).toBeVisible();
    await this.page.getByTestId('dashboards-content').getByText(dashname).click();

    await this.page.waitForSelector('button:has-text("Preview")');
    await expect(this.page.getByRole('button', { name: 'Preview' })).toBeVisible();

    await this.page.waitForSelector('button:has-text("Publish")');
    await expect(this.page.getByRole('button', { name: 'Publish' })).toBeVisible();

  }
  
  async createNewTab(name: string) {
    await this.addTabButton.click();
    await this.addTabInput.fill(name);
    await this.tabSaveButton.click();

  }
  // async editTab(name: string,description: string) {
  //     await this.page.getByRole('button', { name: 'Title' }).fill('edited tab');
  //   await this.page.waitForTimeout(2000);
  // }

  async dashboardsExpandOrCollapse() {
    try {
        if (await this.dashboardsCollapseIcon.isVisible()) {
            await this.dashboardsCollapseIcon.click();
        } else if (await this.dashboardsExpendIcon.isVisible()) {
            await this.dashboardsExpendIcon.click();
        } else {
            throw new Error('Neither collapse nor expand icon is visible.');
        }
    } catch (error) {
        console.error('Error in dashboardsExpandOrCollapse:', error);
        throw error;
    }
  }
  
  async checkingControlEditor() {
    await this.page.waitForSelector('[data-testid="dimensions-scroll-area"]');
    // await this.page.getByTestId('dimensions-scroll-area').getByTestId(`toggle-button-${envCache.mainEnv.objectTypeName[0]}`).click();
    await this.page.waitForSelector('[data-testid="measures-scroll-area"]');
    // await this.page.getByTestId('measures-scroll-area').getByTestId(`toggle-button-${envCache.mainEnv.objectTypeName[0]}`).click();
    await expect(this.page.getByTestId('node-title-Category')).toBeVisible();
    await expect(this.page.getByTestId('file-icon-Category').locator('svg')).toBeVisible();
  }

  async openControlEditorByClickingChart() {
    await this.page.locator('[data-testid^="control-id-"]').last().click();

  }
  async dragQuantityToChart() {
    await this.page.waitForTimeout(3000);
  const colAxis = this.page.getByTestId('drop-zone-ColumnAxis').first();
  const profitNode = this.page.getByTestId('measures-scroll-area').getByTestId('tree-node-Quantity').locator('div');
  await profitNode.dragTo(colAxis);

    
  }
  
async dragValuesToKeyMetric() {
  const categoryNode = this.page.getByTestId('tree-node-Category').locator('div');
  const rowAxis = this.page.getByTestId('drop-zone-RowAxis').first();
  const verticalAxis = this.page.getByTestId('drop-zone-ColumnAxis').nth(1);
  const buubleAxis = this.page.getByTestId('drop-zone-ColumnAxis').nth(2);

  const regionNode = this.page.getByTestId('tree-node-Region').locator('div');
  const profitNode = this.page.getByTestId('measures-scroll-area').getByTestId('tree-node-Profit').locator('div');
  const colAxis = this.page.getByTestId('drop-zone-ColumnAxis').first();
  const cluster = this.page.getByTestId('drop-zone-cluster');

  await this.page.waitForTimeout(4000);

    await categoryNode.dragTo(rowAxis);
    await profitNode.dragTo(colAxis);
}

async dragCategoryAndProfitToChart() {
  const categoryNode = this.page.getByTestId('tree-node-Category').locator('div');
  const rowAxis = this.page.getByTestId('drop-zone-RowAxis').first();
  const verticalAxis = this.page.getByTestId('drop-zone-ColumnAxis').nth(1);
  const buubleAxis = this.page.getByTestId('drop-zone-ColumnAxis').nth(2);

  const regionNode = this.page.getByTestId('tree-node-Region').locator('div');
  const profitNode = this.page.getByTestId('measures-scroll-area').getByTestId('tree-node-Profit').locator('div');
  const colAxis = this.page.getByTestId('drop-zone-ColumnAxis').first();
  const cluster = this.page.getByTestId('drop-zone-cluster');

  await this.page.waitForTimeout(3000);

    await categoryNode.dragTo(rowAxis);
  await this.page.waitForTimeout(1000);
    await profitNode.dragTo(colAxis);
  await this.page.waitForTimeout(1000);
    await regionNode.dragTo(cluster);
}

async dragAndDropOrderDateToGlobalFilters(){
  const filterZone = this.page.getByTestId('dashboard-filters-container').getByTestId('filters-scroll-area').locator('div').nth(3);
  const orderDate = this.page.getByTestId('tree-node-Order date').locator('div');
  await orderDate.dragTo(filterZone)
}

async dragAndDropShipDateToGlobalFilters(){
  const filterZone = this.page.getByTestId('dashboard-filters-container').getByTestId('filters-scroll-area').locator('div').nth(3);
  const shipDate = this.page.getByTestId('tree-node-Ship date').locator('div');
  await shipDate.dragTo(filterZone)
}
async verifyDateTimePopupUi(){
   await expect(this.page.getByText('Range of dates')).toBeVisible();
  await expect(this.page.getByText('Relative date')).toBeVisible();
  await expect(this.page.getByText('Date Granularity')).toBeVisible();
  await expect(this.page.getByRole('button', { name: 'Apply' })).toBeVisible();
  await expect(this.page.getByRole('button', { name: 'Apply' })).toBeVisible();
  await expect(this.page.getByRole('button', { name: 'Cancel' })).toBeVisible();

}


async selectDateGranularityAndAply(name:string,granularityName:string){
    await this.page.getByRole('radio', { name: name}).check();
  await this.page.getByRole('checkbox', { name: 'Year' }).uncheck();
  await this.page.getByRole('checkbox', { name: granularityName }).check();
  await this.page.getByRole('button', { name: 'Apply' }).click();

}


async dragValuesToScatter() {
  const categoryNode = this.page.getByTestId('tree-node-Category').locator('div');
  const profitNode = this.page.getByTestId('measures-scroll-area').getByTestId('tree-node-Profit').locator('div');
  const salesNode = this.page.getByTestId('measures-scroll-area').getByTestId('tree-node-Sales').locator('div');
  const quantityNode = this.page.getByTestId('measures-scroll-area').getByTestId('tree-node-Quantity').locator('div');

  const rowAxis = this.page.getByTestId('drop-zone-RowAxis').first();
  const verticalAxis = this.page.getByTestId('drop-zone-ColumnAxis').nth(1);
  const buubleAxis = this.page.getByTestId('drop-zone-ColumnAxis').nth(2);

  const regionNode = this.page.getByTestId('tree-node-Region').locator('div');
  const colAxis = this.page.getByTestId('drop-zone-ColumnAxis').first();
  const cluster = this.page.getByTestId('drop-zone-cluster');

  await this.page.waitForTimeout(4000);

    await categoryNode.dragTo(rowAxis);
    await profitNode.dragTo(colAxis);
    await regionNode.dragTo(cluster);
    await salesNode.dragTo(buubleAxis);
    await quantityNode.dragTo(verticalAxis)
}


  async applyGlobalFilters() {
    await this.page.getByTestId('filters-expand-icon').click();
    await this.delay(800);
0
    const store = this.page.getByTestId('tree-node-City').locator('div');
    const filterZone = this.page.getByTestId('dashboard-filters-container').getByTestId('filters-scroll-area').locator('div').nth(3);

    await store.dragTo(filterZone);
    await this.delay(3000);

    const searchBox = this.page.getByTestId('dashboard-filters-container').getByTestId('filters-scroll-area').getByRole('textbox', { name: 'Search...' });
    await searchBox.click();
    await searchBox.fill('ab');
    await this.page.getByLabel('Aberdeen').check();
    await this.page.getByLabel('Abilene').check();
    await this.page.getByLabel('Select all').check();
    await this.page.getByTestId('dashboard-filters-container').getByRole('button').nth(1).click();
    await this.page.getByTestId('dashboard-filters-container').getByTestId('filters-scroll-area').getByPlaceholder('Search...').fill('akron');
    await expect(this.page.getByText('Arlington')).not.toBeVisible();
    await this.page.getByTestId('filters-scroll-area').getByLabel('Delete').click();
    await this.delay(800);
    await this.page.getByTestId('filters-collapse-icon').click();
  }

  async editDashboardSettings(name: string, description: string) {
    await this.page.getByTestId('dashboard-editor-expand-icon').click();
    await this.dashboardEditInput.fill(name);
    await this.dashboardEditArea.fill(description);
    await this.page.getByTestId('dashboard-settings-item').getByRole('button', { name: 'Settings' }).click();
    await this.page.getByTestId('dashboard-editor-collapse-icon').click();
  }

  async clickSaveButton() {
    await expect(this.saveButton).toBeEnabled();
    await this.saveButton.click();

  }
  async closeSemanticModelPanel(){
    await this.page.getByTestId('semantic-model-content-collapse-icon').click()
  }

  async openAndVerifyAiAssistant() {
    await this.settingsToolButton.click();
    await expect(this.dashboardEditorTabsList).toBeVisible();
    await this.aiAssistantButton.click();
    await expect(this.page.getByPlaceholder('Ask me a question.')).toBeVisible();
    await this.dashboardEditorCollapseIcon.click();
  }

  async editControlSettings(title: string) {
    await this.controliconSettings.click();
    (await this.getByTestId('editor-tab-display')).click()
      await this.page.getByRole('button', { name: 'Control Name' }).click();
  await this.page.getByRole('textbox', { name: 'Title' }).click();
    await this.titleTextbox.fill(title);
    await this.titleTextbox.press('Enter');
  }

  async togglePreviewMode() {
    await this.previewButton.click();
  }

  async verifyControlTitle(expectedTitle: string) {
    await expect(this.controlContainerTitle).toContainText(expectedTitle);
  }

  async toggleEditMode() {
    await this.editButton.click();
  }

  async uncheckShowTitle() {
    await this.showTitleCheckbox.uncheck();
  }



  async addAreaChart(categories: Locator, values: Locator, cluster: Locator) {
    await this.page.waitForSelector('[data-testid="control-content-edit-2ed10468-1a5d-49f1-8b93-f0efdcf9ee8a"]');
    await this.page.getByTestId('control-content-edit-2ed10468-1a5d-49f1-8b93-f0efdcf9ee8a').locator('div').nth(1).click();
    const source = this.page.getByTestId('tree-node-Category').locator('div');
    await source.dragTo(categories);
    const source2 = this.page.getByTestId('measures-scroll-area').getByTestId('tree-node-Discount').locator('div');
    await source2.dragTo(values);
    const source3 = this.page.getByTestId('tree-node-Region').locator('div');
    await source3.dragTo(cluster);
  }

  async checkSearchInput() {
    await expect(this.semanticModelContentNavbar).toBeVisible();
    await expect(this.searchInput).toBeVisible();
    await expect(this.semanticModelHeader).toBeVisible();
    await this.searchInput.click();
    await this.searchInput.fill('Order');
    await expect(this.page.getByTestId('tree-node-Order date')).toBeVisible();
    await expect(this.page.getByTestId('tree-node-Order id')).toBeVisible();
    await expect(this.page.getByTestId('tree-node-Region')).not.toBeVisible();
  }

  async clearSearchAndVerify() {
    await this.searchInput.fill('');
    await this.page.waitForTimeout(1000);
    await expect(this.page.getByTestId('tree-node-Region')).toBeVisible();
  }
   public getCategoriesDropZone(): Locator {
    return this.categoriesDropZone;
  }

  public getValuesDropZone(): Locator {
    return this.valuesDropZone;
  }

  public getClusterDropZone(): Locator {
    return this.clusterDropZone;
  }

  async verifySorting(firstElementText: string) {
    await this.sortingButton.click();
    await this.page.waitForSelector('ul.m_f698e191 > li');
    const firstElement = await this.page.locator('ul.m_f698e191 > li').first().textContent();
    console.log("First element in the list:", firstElement);
    expect(firstElement?.trim()).toBe(firstElementText);
  }



  async dragAndDropToCategories(source: Locator) {
    await source.dragTo(this.categoriesDropZone);
  }

  async dragAndDropToValues(source: Locator) {
    await source.dragTo(this.valuesDropZone);
  }

  async dragAndDropToCluster(name:string) {
    const source = this.page.getByTestId(`tree-node-${name}`).locator('div');
    await source.dragTo(this.clusterDropZone);
  }

  async openDisplayTab() {
    await this.editorTabDisplay.click();
  }

  async openDataTab() {
    await this.editorTabData.click();
  }


   async navigateToProjectExplorer() {
    await this.page.goto('/');
    await this.page.waitForSelector('a:has-text("Project Explorer")');
    await this.page.getByRole('link').filter({ hasText: 'Project Explorer' }).click();

    await this.page.getByTestId(`${envCache.mainEnv.projectId}`).click();

    await this.page.getByTestId(`${envCache.mainEnv.folderStructure.rootFolderId}`).click();

    await this.page.getByTestId(`${envCache.mainEnv.folderStructure.analysisFolderId}`).click();
    await this.page.getByTestId(`resource-name-${envCache.mainEnv.analysisId}`).click();

    await this.page.waitForSelector('[data-testid="dashboards-content"] >> text=Test_Controls');
    await this.page.getByTestId('dashboards-content').getByText('Test_Controls').click();
  }

  async resizeControlPanel() {
    const resize = this.page.locator('[data-testid^="control-content-edit-"]').locator('span').first();
    const box = await resize.boundingBox();
    if (!box) throw new Error("Resize handle not found");

    await this.page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await this.page.mouse.down();
    await this.page.mouse.move(box.x + 300, box.y + 100);
    await this.page.mouse.up();

    await this.page.waitForTimeout(1000);
  }

  async verifyAiAssistant() {
    await this.page.waitForSelector('[data-testid="ai-assistant-button"]');
    await this.page.getByTestId('ai-assistant-button').click();

    await this.page.waitForSelector('[data-testid="dashboard-editor-tab-ai-assistant"]');
    const editorTabsList3 = this.page.getByTestId('dashboard-editor-tab-ai-assistant');
    await expect(editorTabsList3).toBeVisible();
    await expect(editorTabsList3).toHaveAttribute('aria-selected', 'true');
  }

  async openFilterPanel() {
     await this.page.getByTestId('filters-expand-icon').click();
  }

  async dragAttributeToFilter() {
    await this.categoryNodeLocator.dragTo(this.filterZone, { force: true });
    await this.page.getByRole('checkbox', { name: 'Furniture' }).check();
  }

  async dragMultipleAttributesToFilter() {
    const orderIdNode = this.page.getByTestId('tree-node-Order id').locator('div');
    const segmentNode = this.page.getByTestId('tree-node-Segment').locator('div');
    await orderIdNode.dragTo(this.filterZone);
    await segmentNode.dragTo(this.filterZone);
  }

  async dragMeasureToFilter() {
    const profitNode = this.page.getByTestId('measures-scroll-area').getByTestId('tree-node-Profit').locator('div');
    await profitNode.dragTo(this.filterZone);
  }

  async dragDateTimeToFilter() {
    const dateNode = this.page.getByTestId('tree-node-Order date').locator('div');
    await dateNode.dragTo(this.filterZone);
    await this.page.getByRole('button', { name: 'Apply' }).click();
  }

  async searchAttribute(attributeName: string) {
    await this.searchInput.first().click();
    await this.searchInput.first().fill(attributeName);
    await expect(this.page.getByText(attributeName)).toBeVisible();
  }
   async addChart(chartTestId: string, snapshotDescription: string) {
    await this.editorTabDisplay.click();
    await this.page.getByTestId(chartTestId).click();
    await expect(this.controlContainer).toMatchAriaSnapshot(snapshotDescription);
  }

  async addChartWithConfirmation(chartTestId: string, snapshotDescription: string) {
    await this.page.getByTestId(chartTestId).click();
    await expect(this.page.getByRole('button', { name: 'Confirm' })).toBeVisible();
    await this.page.getByRole('button', { name: 'Confirm' }).click();
    await expect(this.controlContainer).toMatchAriaSnapshot(snapshotDescription);
  }

  async checkControlNameSetting(){
    await this.page.locator('[data-testid^="control-container-"]').first().getByTestId('control-icon-settings').click();
      await this.page.getByTestId('editor-tab-display').click();
      await this.page.getByRole('button', { name: 'Control Name' }).click();
      await this.page.getByRole('textbox', { name: 'Title' }).click();
      await this.page.getByRole('textbox', { name: 'Title' }).fill('test tittule');
      await expect(this.page.locator('[data-testid^="control-container-"]').first()).toMatchAriaSnapshot(`
        - button "Drag control"
        - paragraph: test tittule
        - button "Data"
        - button "Data"
        - button "Filters"
        - button "Settings"
        - button "Data"
        - button "Close"
      `);
      await this.page.getByRole('textbox', { name: 'Font family' }).click();
      await this.page.getByRole('option', { name: 'Arial Black, Gadget, sans-' }).click();
      await this.page.getByRole('textbox', { name: 'Color' }).click();
      await this.page.getByLabel('Control Name').locator('div').filter({ hasText: /^Color$/ }).getByRole('button').click();
      await this.page.getByRole('button', { name: 'align-center' }).click();
      await this.page.getByRole('checkbox', { name: 'Show title' }).uncheck();
      await expect(this.page.locator('[data-testid^="control-container-"]').first()).toMatchAriaSnapshot(`
        - button "Drag control"
        - button "Data"
        - button "Data"
        - button "Filters"
        - button "Settings"
        - button "Data"
        - button "Close"
      `);
}

async checkPropertiesSection(){
   await this.page.getByRole('button', { name: 'Preview' }).click();
    await this.page.getByRole('button', { name: 'Edit' }).click();
    await this.page.getByRole('button', { name: 'Properties' }).click();

    await this.page.getByTestId('property-settings-position-x-input').click();
    await this.page.getByTestId('property-settings-position-x-input').fill('15');
    await this.page.getByTestId('property-settings-position-y-input').click();
    await this.page.getByTestId('property-settings-position-y-input').fill('15');

    const locator = this.page.locator('[data-testid^="control-container-"]').first();
    const box = await locator.boundingBox();


    expect(box?.x).toBe(810);  
    expect(box?.y).toBe(433);


    await this.page.getByTestId('property-settings-size-width-input').click();
    await this.page.getByTestId('property-settings-size-width-input').fill('51');
    await this.page.getByTestId('property-settings-size-height-input').click();
    await this.page.getByTestId('property-settings-size-height-input').fill('21');
    console.log(box.width, box.height)

        expect(box.width).toBe(394)
    expect(box.height).toBe(310)
    await this.page.getByTestId('property-settings-padding-vertical-input').click();
    await this.page.getByTestId('property-settings-padding-vertical-input').fill('5');
    await this.page.getByTestId('property-settings-padding-horizontal-input').click();
    await this.page.getByTestId('property-settings-padding-horizontal-input').fill('5');
  }

  async checkEffectSection() {
    await this.page.getByTestId('effects-settings-accordion-control').click();
    await this.page.getByTestId('effects-settings-border-accordion-control').click();
    await this.page.getByTestId('effects-settings-border-width-input').click();
    await this.page.getByTestId('effects-settings-border-width-input').fill('15');
    await this.page.getByTestId('effects-settings-border-color-input').click();
    await this.page.locator('.m_202a296e > div:nth-child(3)').click();
  }
}

