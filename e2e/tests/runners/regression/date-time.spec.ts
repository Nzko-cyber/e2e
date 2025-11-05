import { test, expect } from '@playwright/test';
import * as allure from 'allure-js-commons';
import { InstaBiPage } from '@apps/instabi/pages/DashboardPage';
import { BasePage } from '@apps/project-explorer/pages/BasePage';
import { editDashName } from '@support/datas/test-data';
import { analysisName, analysisDescription } from '@support/datas/test-data';

test('E2E::INSTABI:: Testing date time features in global filters', async ({ page }) => {
  const instabi = new InstaBiPage(page);
  const prexplorer = new BasePage(page)
  test.setTimeout(240000);

  allure.parameter('Generated Analysis Name', analysisName);
  await allure.epic('Insta Bi');
  await allure.story('User creates and manages dashboards and analyses in Insta BI');
  await allure.description('This test covers the end-to-end workflow for creating, managing, and deleting dashboards and analyses in Insta BI.');
  await allure.severity('blocker');
  await allure.label('owner', 'QA Team');
  await allure.historyId('date-time');
  await allure.step('Navigate to the home page And open instaBi', async () => {
    await instabi.openAnalysisPopover();
  });

  await allure.step('Create a new analysis', async () => {
    await instabi.clickNewAnalysis();
    await prexplorer.savingResource(analysisName)
  });

  await allure.step('Create a new dashboard', async () => {
    await instabi.createNewDashboard(analysisName,analysisDescription)
  });

  await allure.step('Checking Semantic Model', async () => {
    await instabi.clickSemanticModelButton()
    await prexplorer.selectSemanticModel()
  });

  await allure.step('Adding Area Control', async () => {
    await instabi.addAreaControl();
  });

  await allure.step('Checking Control editor', async () => {
    await instabi.verifyControlEditor();
    await instabi.checkingControlEditor();
  });

  await allure.step('Perform drag-and-drop actions', async () => {
    await instabi.dragCategoryAndProfitToChart();
  });

  await allure.step('Apply and verify Global filters', async () => {
    await instabi.applyGlobalFilters();
  });

  await allure.step('Droping Order date to Global filters', async()=>{
    await instabi.openFilterPanel()
    await instabi.dragAndDropOrderDateToGlobalFilters()
    await instabi.verifyDateTimePopupUi()
    await instabi.selectDateGranularityAndAply('Relative date','Year')
    await instabi.dragAndDropShipDateToGlobalFilters()
    await instabi.selectDateGranularityAndAply('Range of dates','Month')

    
  })


  await allure.step('Testing Relative date', async()=>{
  await page.getByTestId('control-editor-collapse-icon').click();
  await page.getByTestId('filter-type').first().click();
  await page.getByRole('option', { name: 'Date Granularity' }).click();
  await expect(page.getByText('Filter Order date with year')).toBeVisible();
  await page.getByTestId('relative-count-input').click();
  await page.getByTestId('relative-count-input').fill('5');
  await page.getByTestId('relative-period-select').click();
  await page.getByRole('option', { name: 'Year' }).click();
  await expect(page.locator('[data-testid^="control-container-edit-"]').first()).toMatchAriaSnapshot(`
    - button "Drag control"
    - paragraph: Area Chart
    - button "Data"
    - button "Data"
    - button "Filters"
    - button "Settings"
    - button "Data"
    - button "Close"
    `);
  await page.getByTestId('relative-time-select').click();
  await page.getByRole('option', { name: 'Date' }).click();
  await page.getByRole('textbox', { name: 'Anchor date' }).click();
  await page.getByRole('textbox', { name: 'Anchor date' }).fill('11/11/2022 12:00:00');
  await page.getByRole('textbox', { name: 'Anchor date' }).press('Enter');
  await expect(page.locator('[data-testid^="control-container-edit-"]').first()).toMatchAriaSnapshot(`
    - button "Drag control"
    - paragraph: Area Chart
    - button "Data"
    - button "Data"
    - button "Filters"
    - button "Settings"
    - button "Data"
    - button "Close"
    `);
  await page.locator('div:nth-child(5) > button').first().click();
  await expect(page.getByTestId('relative-count-input')).toHaveValue('0');
  })

  await allure.step('Testing Range of dates',async()=>{

//    await page.getByTestId('filter-type').first().click();
//   await page.getByRole('option', { name: 'Range of dates' }).click();
//   const startinput = page.locator('input[placeholder="DD.MM.YYYY HH:mm:ss"]').nth(0);
// await startinput.click();
//   await startinput.fill('11/11/2019 12:00:00');

//   const endinput = page.locator('input[placeholder="DD.MM.YYYY HH:mm:ss"]').nth(1); 
//   await endinput.click();
//   await endinput.fill('11/11/2022 12:00:00');
//   await endinput.press('Enter');
//   await expect(page.locator('[data-testid^="control-container-edit-"]').first()).toMatchAriaSnapshot(`
//     - button "Drag control"
//     - paragraph: Area Chart
//     - button "Data"
//     - button "Data"
//     - button "Filters"
//     - button "Settings"
//     - button "Data"
//     - button "Close"
//     `);
//   await page.locator('div').filter({ hasText: /^Order dateFilter typeStart dateEnd date$/ }).getByLabel('Delete').click();
//   await expect(page.locator('[data-testid^="control-container-edit-"]').first()).toMatchAriaSnapshot(`
//     - button "Drag control"
//     - paragraph: Area Chart
//     - button "Data"
//     - button "Data"
//     - button "Filters"
//     - button "Settings"
//     - button "Data"
//     - button "Close"
//     `);
//   await page.getByTestId('member-checkbox-2019').check();
//   await page.getByTestId('member-checkbox-2020').check();
//   await expect(page.locator('[data-testid^="control-container-edit-"]').first()).toMatchAriaSnapshot(`
//     - button "Drag control"
//     - paragraph: Area Chart
//     - button "Data"
//     - button "Data"
//     - button "Filters"
//     - button "Settings"
//     - button "Data"
//     - button "Close"
//     `);
//   await page.getByTestId('filter-type').click();
//   await page.getByRole('option', { name: 'Quarter' }).click();
//   await expect(page.locator('[data-testid^="control-container-edit-"]').first()).toMatchAriaSnapshot(`
//     - button "Drag control"
//     - paragraph: Area Chart
//     - button "Data"
//     - button "Data"
//     - button "Filters"
//     - button "Settings"
//     - button "Data"
//     - button "Close"
//     `);
//   await page.locator('#mantine-sicbzye5y').check();
//   await page.locator('#mantine-0acaeu7gk').check();
//   await expect(page.locator('[data-testid^="control-container-edit-"]').first()).toMatchAriaSnapshot(`
//     - button "Drag control"
//     - paragraph: Area Chart
//     - button "Data"
//     - button "Data"
//     - button "Filters"
//     - button "Settings"
//     - button "Data"
//     - button "Close"
//     `);
//   await page.locator('div').filter({ hasText: /^Filter typeSelect all1234$/ }).getByTestId('granularity-select').click();
//   await page.getByRole('option', { name: 'Month' }).click();
//   await page.locator('#mantine-3hbflujk4').click();
//   await page.getByRole('option', { name: 'Day' }).click();

  })

//   await allure.step('Edge case: Start date позже End date', async () => {
//     await page.getByTestId('filter-type').first().click();
//     await page.getByRole('option', { name: 'Range of dates' }).click();
//     const startinput = page.locator('input[placeholder="DD.MM.YYYY HH:mm:ss"]').nth(0);
//     const endinput = page.locator('input[placeholder="DD.MM.YYYY HH:mm:ss"]').nth(1);
//     await startinput.click();
//     await startinput.fill('11/11/2023 12:00:00');
//     await endinput.click();
//     await endinput.fill('11/11/2022 12:00:00');
//     await endinput.press('Enter');
//     await expect(page.getByText('Start date cannot be after end date')).toBeVisible();
//   });

//   await allure.step('Edge case: Некорректный формат даты', async () => {
//     const startinput = page.locator('input[placeholder="DD.MM.YYYY HH:mm:ss"]').nth(0);
//     await startinput.click();
//     await startinput.fill('not a date');
//     await startinput.press('Enter');
//     await expect(page.getByText('Invalid date format')).toBeVisible();
//   });

//   await allure.step('UI: Проверка сброса фильтра', async () => {
//     await page.locator('div').filter({ hasText: /^Order dateFilter typeStart dateEnd date$/ }).getByLabel('Delete').click();
//     await expect(page.getByText('No filter applied')).toBeVisible();
//   });

//   await allure.step('UI: Проверка granularities (Year, Month, Day)', async () => {
//     await page.getByTestId('filter-type').first().click();
//     await page.getByRole('option', { name: 'Range of dates' }).click();
//     await page.getByTestId('granularity-select').click();
//     await page.getByRole('option', { name: 'Year' }).click();
//     await expect(page.getByText('Year granularity selected')).toBeVisible();
//     await page.getByTestId('granularity-select').click();
//     await page.getByRole('option', { name: 'Month' }).click();
//     await expect(page.getByText('Month granularity selected')).toBeVisible();
//     await page.getByTestId('granularity-select').click();
//     await page.getByRole('option', { name: 'Day' }).click();
//     await expect(page.getByText('Day granularity selected')).toBeVisible();
//   });

//   await allure.step('Bulk: Выделить все года и проверить отображение', async () => {
//     await page.getByTestId('member-checkbox-SelectAll').check();
//     await expect(page.getByTestId('member-checkbox-2019')).toBeChecked();
//     await expect(page.getByTestId('member-checkbox-2020')).toBeChecked();
//     await expect(page.getByTestId('member-checkbox-2021')).toBeChecked();
//   });

//   await allure.step('Проверка сохранения и отмены фильтра', async () => {
//     await page.getByRole('button', { name: 'Apply' }).click();
//     await expect(page.getByText('Filter applied')).toBeVisible();
//     await page.getByTestId('filter-type').first().click();
//     await page.getByRole('option', { name: 'Range of dates' }).click();
//     await page.getByRole('button', { name: 'Cancel' }).click();
//     await expect(page.getByText('No filter applied')).toBeVisible();
//   });
})