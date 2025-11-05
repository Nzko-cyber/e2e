import { test, expect } from '@playwright/test';
import { InstaBiPage } from '@apps/instabi/pages/DashboardPage';
import * as allure from 'allure-js-commons';
import { analysisName,dashname,dashboardDescription } from '@support/datas/test-data';
import { BasePage } from '@apps/project-explorer/pages/BasePage';
import { ProjectPage } from '@apps/project-explorer/pages/Project';
test('E2E::INSTABI:: Checking Control Editor Component and Drag-and-Drop Functionality', async ({ page }) => {
  test.setTimeout(240000);
 const categories = page.getByTestId('drop-zone-RowAxis');
    const values = page.getByTestId('drop-zone-ColumnAxis');
    const cluster = page.getByTestId('drop-zone-cluster');
   const dashboardPage = new InstaBiPage(page);
   const pebasepage = new BasePage(page);
   const projectpage = new ProjectPage(page)

  allure.epic('Insta Bi');
  allure.story('Verify drag-and-drop functionality in the Control Editor');
  allure.description('This test verifies the functionality of the Control Editor component, including the drag-and-drop feature and UI interactions.');
  allure.severity('critical');
  allure.label('owner', 'QA Team');
await allure.historyId('bi-controls-editor');

  await allure.step('Navigate to the home page And open instaBi', async () => {
    await dashboardPage.openAnalysisPopover();
    
  });

  await allure.step('Create a new analysis', async () => {
    await dashboardPage.clickNewAnalysis();
    await projectpage.savingResource(analysisName)
  });

  await allure.step('Create a new dashboard', async () => {
    await dashboardPage.createNewDashboard(dashname,dashboardDescription)
  });

  await allure.step('Checking Control editor', async () => {
            await dashboardPage.clickSemanticModelButton();
            await pebasepage.selectSemanticModel();
  });

  await allure.step('Drag-and-drop one Attribute to "Categories" and one Measure to Values', async () => {
      await dashboardPage.addAreaControl();
      await dashboardPage.verifyControlEditor();
      await dashboardPage.checkingControlEditor();
      await dashboardPage.dragCategoryAndProfitToChart();
  });

  

 await allure.step('Drag-and-drop 2 attributes to "Categories"', async () => {
    await page.waitForSelector('[data-testid="tree-node-City"]');
    const city = page.getByTestId('tree-node-City').locator('div');
    await city.dragTo(categories);
    await expect(page.getByTestId('drop-zone-RowAxis').getByRole('heading', { name: 'City' })).not.toBeVisible();
  });

  await allure.step('Drag-and-drop 2 measures to "Values"', async () => {
    await page.waitForSelector('[data-testid="tree-node-Sales"]');
    const profit = page.getByTestId('measures-scroll-area').getByTestId('tree-node-Sales').locator('div');
    await profit.dragTo(values);
    await expect(page.getByTestId('drop-zone-ColumnAxis').getByRole('heading', { name: 'Sales' })).toBeVisible();
  });

  await allure.step('Drag-and-drop Measure to "Categories"', async () => {
    await page.waitForSelector('[data-testid="tree-node-Sales"]');
    const profit = page.getByTestId('measures-scroll-area').getByTestId('tree-node-Sales').locator('div');
    await profit.dragTo(categories);
    await expect(page.getByTestId('drop-zone-RowAxis').getByRole('heading', { name: 'Sales' })).not.toBeVisible();
  });

  await allure.step('Drag and drop Attribute to Cluster', async () => {
    const region = page.getByTestId('dimensions-scroll-area').getByTestId('tree-node-Region').locator('div')
    await region.dragTo(cluster);
    await expect(page.getByTestId('drop-zone-cluster').getByRole('heading', { name: 'Region' })).toBeVisible();
  });

  await allure.step('Drag and Drop Date Time to Cluster', async () => {
    await page.waitForSelector('[data-testid="tree-node-Order date"]');
    const order_date = page.getByTestId('tree-node-Order date').locator('div');
    await order_date.dragTo(cluster);

    await page.waitForSelector('button:has-text("Apply")');
    await page.getByRole('button', { name: 'Apply' }).click();
    
    await expect(page.getByRole('heading', { name: 'Year' })).toBeVisible();
    await expect(page.getByTestId('drop-zone-cluster').getByRole('heading', { name: 'Order date' })).toBeVisible();
  });

  await allure.step('Drag and Drop Date Time to Categories', async () => {
    await page.getByTestId('drop-zone-RowAxis').getByRole('button', { name: 'Delete' }).click();
    await page.waitForTimeout(1500);
    const ship_date = page.getByTestId('tree-node-Ship date').locator('div');
    await ship_date.dragTo(categories);
    await page.locator('div').filter({ hasText: /^Quarter$/ }).nth(2).click();
    await page.getByRole('button', { name: 'Apply' }).click();
  });

  await allure.step('Drag and drop Date time to  Values', async () => {
    await page.waitForSelector('[data-testid="tree-node-Ship date"]');
    const ship_date = page.getByTestId('tree-node-Ship date').locator('div');
    await ship_date.dragTo(values);
    await expect(page.getByTestId('drop-zone-ColumnAxis').getByRole('heading', { name: 'Order date' })).not.toBeVisible();
  });

  await allure.step('delete existing values from controls editor and ad Profit,Category values ',async()=>{
      await page.getByTestId('drop-zone-RowAxis').getByRole('button', { name: 'Delete' }).first().click();
      await page.getByTestId('drop-zone-ColumnAxis').getByRole('button', { name: 'Delete' }).first().click({clickCount:2,delay:800});
      await page.getByTestId('drop-zone-cluster').getByRole('button', { name: 'Delete' }).first().click();
      await dashboardPage.dragCategoryAndProfitToChart()
  })


  await allure.step('Add Bar chart chart', async () => {
    
      
      await dashboardPage.addBarControl()
      await dashboardPage.dragCategoryAndProfitToChart();
  })
   await allure.step('Add Gauage chart', async () => {
      await dashboardPage.addGaugeControl()
      await dashboardPage.dragQuantityToChart()
  });


  

  await allure.step('Open Display Tab and Verify UI', async () => {
    await dashboardPage.openDisplayTab();
    // await expect(page.getByText("Controls' query model")).toBeVisible();
  });

  await allure.step('Open Data Tab and Verify UI', async () => {
    await dashboardPage.openDataTab();
    await dashboardPage.closeSemanticModelPanel()
  });

await allure.step('Open Display Tab and interact with controls', async () => {
  await page.getByTestId('editor-tab-display').click();
  await page.getByRole('button', { name: 'Chart Types' }).click()
  await page.getByTestId('control-fill-gauge-control').click();
  await page.getByTestId('control-gauge-control').click();
  await page.getByTestId('control-funnel-chart-control').click();
});

await allure.step('Verify confirmation dialog for query model', async () => {
  await expect(page.getByLabel('Controls\' query model')).toContainText('Are you sure you want to continue and loose current query?');
  await expect(page.getByRole('button', { name: 'Confirm' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Cancel' })).toBeVisible();
  await page.getByRole('banner').getByRole('button').click();
});

await allure.step('Interact with data label control', async () => {
  await page.getByTestId('control-data-label-control').click();
});

await allure.step('Open control header and interact with data icon', async () => {
  await page.locator('[data-testid^="control-header-"]').first().getByTestId('control-icon-data').click();
});
await allure.step('Add Bar Chart and verify UI snapshot', async () => {
  await dashboardPage.addChart('image-bar-chart-control', `
    - button "Drag control"
    - paragraph: Bar Chart
    - button "Data"
    - button "Data"
    - button "Filters"
    - button "Settings"
    - button "Data"
    - button "Close"
  `);
});

await allure.step('Add Line Chart and verify UI snapshot', async () => {
  await dashboardPage.addChart('control-line-chart-control', `
    - button "Drag control"
    - paragraph: Line Chart
    - button "Data"
    - button "Data"
    - button "Filters"
    - button "Settings"
    - button "Data"
    - button "Close"
  `);
});

await allure.step('Add Pie Chart, Point Chart, Treemap Chart, and Waterfall Chart', async () => {
  await dashboardPage.addChart('control-pie-chart-control', `
    - button "Drag control"
    - paragraph: Pie Chart
    - button "Data"
    - button "Data"
    - button "Filters"
    - button "Settings"
    - button "Data"
    - button "Close"
  `);
  await dashboardPage.addChart('control-point-chart-control', `
    - button "Drag control"
    - paragraph: Point Chart
    - button "Data"
    - button "Data"
    - button "Filters"
    - button "Settings"
    - button "Data"
    - button "Close"
  `);
  await dashboardPage.addChart('control-treemap-chart-control', `
    - button "Drag control"
    - paragraph: Treemap Chart
    - button "Data"
    - button "Data"
    - button "Filters"
    - button "Settings"
    - button "Data"
    - button "Close"
  `);
  await dashboardPage.addChart('control-waterfall-chart-control', `
    - button "Drag control"
    - paragraph: Waterfall Chart
    - button "Data"
    - button "Data"
    - button "Filters"
    - button "Settings"
    - button "Data"
    - button "Close"
  `);
});

await allure.step('Add Fill Gauge and verify confirmation dialog', async () => {
  await dashboardPage.addChartWithConfirmation('image-fill-gauge-control', `
    - button "Drag control"
    - paragraph: Fill Gauge
    - button "Data"
    - button "Data"
    - button "Filters"
    - button "Settings"
    - button "Data"
    - button "Close"
  `);
});





});