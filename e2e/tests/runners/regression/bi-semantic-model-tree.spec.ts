import { test, expect } from '@playwright/test';
import * as allure from "allure-js-commons";
import { analysisName,dashname,dashboardDescription } from '@support/datas/test-data';
import { InstaBiPage } from '@apps/instabi/pages/DashboardPage';
import { BasePage } from '@apps/project-explorer/pages/BasePage';
import envCache from '@support/datas/env-cache.json';

  test('E2E::INSTABI:: Checking Ui and Functionality of Insta Bi Semantic Model tree component', async ({ page }) => {
    test.setTimeout(240000);
  
    const categories = page.getByTestId('drop-zone-RowAxis');
    const values = page.getByTestId('drop-zone-ColumnAxis');
    const cluster = page.getByTestId('drop-zone-cluster');
   const instabi = new InstaBiPage(page);
   const pebasepage = new BasePage(page);

    allure.epic('Insta Bi');
    allure.story('Verify UI and functionality of Semantic Model tree component');
    allure.description('This test verifies the functionality of the Insta Bi Semantic Model tree component, including searching, sorting, and dragging elements.');
    allure.severity('critical');
    allure.label('owner', 'QA Team');
    allure.parameter('Project URL', 'https://phoenix-dev.datamicron.com/');
    await allure.historyId('bi-smd-tree');
  
     await allure.step('Open the project and navigate to the dashboard page', async () => {
    
        await instabi.openAnalysisPopover();
        await instabi.checkingAnalysisPopover();
        await instabi.clickNewAnalysis();
        await pebasepage.savingResource(analysisName);
  });

  await allure.step('Checking Control editor', async () => {
        await instabi.createNewDashboard(dashname, dashboardDescription);
        await instabi.clickSemanticModelButton();
        await pebasepage.selectSemanticModel();
  });
  
    await allure.step('Add area chart controls (Category, Profit)', async () => {
      await instabi.addAreaControl();
      await instabi.verifyControlEditor();
      await instabi.checkingControlEditor();
      await instabi.dragCategoryAndProfitToChart();

    });
    

  await allure.step('Checking Search input in Sidebar', async () => {
    await instabi.checkSearchInput();
  });

  await allure.step('Verify that clearing search restores all elements', async () => {
    await instabi.clearSearchAndVerify();
  });

  await allure.step('Verify that sorting toggles between ASC and DESC', async () => {
    await instabi.verifySorting(`${envCache.mainEnv.objectTypeName[2]}`);
  });

  await allure.step('Check refresh button', async () => {
    console.log('Refresh button functionality is not implemented yet.');
  });
    // await allure.step('Open the project and navigate to the dashboard page', async () => {
    //   await page.goto('https://phoenix-dev.datamicron.com/');
    //   await page.waitForSelector('a:has-text("Project Explorer")');
    //   await page.getByRole('link').filter({ hasText: 'Project Explorer' }).click();
  
    //   await page.waitForSelector('[data-testid="project-row-fa118425-239f-46e9-b1b2-e4e9c462a8b5"]');
    //   await page.getByTestId('project-row-fa118425-239f-46e9-b1b2-e4e9c462a8b5').locator('div').first().click();
    //   await page.getByText('Project For testing').click();
  
    //   await page.waitForSelector('[data-testid="folder-name-dae3b553-0b5e-4f30-a399-b0b2d704b764"]');
    //   await page.getByTestId('folder-name-dae3b553-0b5e-4f30-a399-b0b2d704b764').click();
  
    //   await page.waitForSelector('[data-testid="resource-name-a04778c0-9c33-4134-af3a-f832fccdde2a"]');
    //   await page.getByTestId('resource-name-a04778c0-9c33-4134-af3a-f832fccdde2a').click();
  
    //   await page.waitForSelector('[data-testid="dashboards-content"] >> text=Test_Controls');
    //   await page.getByTestId('dashboards-content').getByText('Test_Controls').click();
    // });
  
    // await allure.step('Checking Control editor', async () => {
    //   await page.waitForSelector('[data-testid="dimensions-scroll-area"]');
    //   await page.getByTestId('dimensions-scroll-area').getByTestId('toggle-button-Orders').click();
  
    //   await page.waitForSelector('[data-testid="measures-scroll-area"]');
    //   await page.getByTestId('measures-scroll-area').getByTestId('toggle-button-Orders').click();
  
    //   await page.waitForSelector('[data-testid="node-title-Category"]');
    //   await expect(page.getByTestId('node-title-Category')).toBeVisible();
    //   await expect(page.getByTestId('file-icon-Category').locator('svg')).toBeVisible();
    // });
  
    // await allure.step('Area Chart adding value', async () => {
    //   await page.waitForSelector('[data-testid="control-content-edit-2ed10468-1a5d-49f1-8b93-f0efdcf9ee8a"]');
    //   await page.getByTestId('control-content-edit-2ed10468-1a5d-49f1-8b93-f0efdcf9ee8a').locator('div').nth(1).click();
  
    //   await page.waitForSelector('[data-testid="tree-node-Category"]');
    //   const source = page.getByTestId('tree-node-Category').locator('div');
    //   await source.dragTo(categories);
  
    //   await page.waitForSelector('[data-testid="measures-scroll-area"]');
    //   const source2 = page.getByTestId('measures-scroll-area').getByTestId('tree-node-Discount').locator('div');
    //   await source2.dragTo(values);
  
    //   await page.waitForSelector('[data-testid="tree-node-Region"]');
    //   const source3 = page.getByTestId('tree-node-Region').locator('div');
    //   await source3.dragTo(cluster);
    // });
  
    // await allure.step('Checking Search input in Sidebar', async () => {
    //   await expect(page.getByTestId('semantic-model-content-navbar')).toBeVisible();
    //   await expect(page.getByTestId('search-input')).toBeVisible();
    //   await expect(page.getByTestId('semantic-model-header')).toBeVisible();
    //   await page.getByTestId('search-input').click();
    //   await page.getByTestId('search-input').fill('Order');
  
    //   await expect(page.getByTestId('tree-node-Order date')).toBeVisible();
    //   await expect(page.getByTestId('tree-node-Order id')).toBeVisible();
    //   await expect(page.getByTestId('tree-node-Order priority')).toBeVisible();
  
    //   await expect(page.getByTestId('tree-node-Region')).not.toBeVisible();
    // });
  
    // await allure.step('Verify that clearing search restores all elements', async () => {
    //   await page.getByTestId('search-input').fill('');
    //   await page.waitForTimeout(1000);
  
    //   await expect(page.getByTestId('tree-node-Region')).toBeVisible();
    // });
  
    // await allure.step('Verify that sorting toggles between ASC and DESC', async () => {
      
    //   await page.waitForSelector('ul.m_f698e191 > li');
  
    //   await page.getByTestId('sorting-button').click();
    //   await page.waitForSelector('ul.m_f698e191 > li');
    //   const firstElement = await page.locator('ul.m_f698e191 > li').first().textContent();
    //   console.log("First element in the list:", firstElement);
  
    //   expect(firstElement?.trim()).toBe("Return");
    // });

    // await allure.step('Check refresh button', async () => {

    //   // refresh button is not working yet
    // });

  })
