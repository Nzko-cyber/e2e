import { test, expect } from '@playwright/test';
import { generateRandomString } from '@utils/index';
import * as allure from "allure-js-commons";
import envCache from '@support/datas/env-cache.json';
import { randomSmdName } from '@support/datas/test-data';
import { BasePage } from '@apps/project-explorer/pages/BasePage';

test('E2E::SMD:: Creating and deleting Semantic Model by gorup', async ({ page }) => {
  test.setTimeout(240000);
  const basePage = new BasePage(page);

  await allure.epic('Semantic Model Designer');
  await allure.story('User creates and deletes a Semantic Model by group');
  await allure.description('This test verifies the workflow for creating and deleting a Semantic Model by group in the Semantic Model Designer.');
  await allure.severity('critical');
  await allure.label('owner', 'QA Team');
  allure.parameter('Generated Semantic Model Name', randomSmdName);

await allure.historyId('smd-create-by-group');
  await allure.step('Navigate to the home page', async () => {

    await page.goto('/');
    await expect(page.getByText('Welcome back')).toBeVisible();
    
  });


  await allure.step('Open the Semantic Model Designer', async () => {

    await page.waitForSelector('a:has-text("Semantic Model Designer")');
    await page.locator('a').filter({ hasText: 'Semantic Model Designer' }).click();

  });

  await allure.step('Open "Object types" tab', async () => {

    await page.waitForSelector('[data-testid="Object Types"]');
    await page.getByTestId('Object Types').click();

  });

  await allure.step('Select "Testing" group', async () => {
    const nextbttn = page.getByRole('button', { name: 'Next' })

     if( await nextbttn.isEnabled())
    {
    nextbttn.click()
     page.getByTestId(`group_${envCache.mainEnv.ontologyGroupId}`).click();

    }
    else{
    await page.getByTestId(`group_${envCache.mainEnv.ontologyGroupId}`).click();

    }

  });

  await allure.step('Click a "New Semantic Model" button', async () => {
    await page.waitForTimeout(3000)

    await page.waitForSelector('[data-testid="new-semantic-model-button-subtle"]');
    await page.getByTestId('new-semantic-model-button-subtle').first().click();

  }); 
  
  await allure.step('Click serach input and type "User"', async () => {

    await page.waitForSelector('[data-testid="search-input-cr-model-panel"]');
    await page.getByTestId('search-input-cr-model-panel').click();

  }); 

  await allure.step('Select some object types and check is selected', async () => {

    await page.getByTestId('search-input-cr-model-panel').fill('transaction');
    await page.getByLabel(`${envCache.mainEnv.objectTypeName[2]}`, { exact: true }).check();
    await page.getByTestId('search-input-cr-model-panel').fill('');
    await page.getByLabel(`${envCache.mainEnv.objectTypeName[0]}`).check();
    await page.getByLabel(`${envCache.mainEnv.objectTypeName[1]}`).check();
    await expect(page.getByLabel(`${envCache.mainEnv.objectTypeName[0]}`, { exact: true })).toBeChecked();
    await expect(page.getByLabel(`${envCache.mainEnv.objectTypeName[1]}`)).toBeChecked();
    await expect(page.getByLabel(`${envCache.mainEnv.objectTypeName[2]}`)).toBeChecked();
  }); 

  await allure.step('Fill in model insight inputs', async () => {
    await page.waitForSelector('[data-testid="domain-right-panel"]');
    await page.getByTestId('domain-right-panel').click();

    await page.getByTestId('domain-right-panel').fill('Test Domain');
    await expect(page.getByTestId('domain-right-panel')).toHaveValue('Test Domain');

    await page.waitForSelector('[data-testid="subDomain-right-panel"]');
    await page.getByTestId('subDomain-right-panel').click();

    await page.getByTestId('subDomain-right-panel').fill('Test Subdomain');
    await expect(page.getByTestId('subDomain-right-panel')).toHaveValue('Test Subdomain');

    await page.waitForSelector('[data-testid="objectives-right-panel"]');
    await page.getByTestId('objectives-right-panel').click();

    await page.getByTestId('objectives-right-panel').fill('Test Objectives');
    await expect(page.getByTestId('objectives-right-panel')).toHaveValue('Test Objectives');
  });


  await allure.step('Proceed to next button and enter resource name', async () => {
    await page.waitForSelector('[data-testid="Next"]');
    await page.getByTestId('Next').click();

    await page.waitForSelector('[data-testid="resource-name-input"]');
    await expect(page.getByTestId('resource-name-input')).toBeVisible();

    await page.getByTestId('resource-name-input').click();
    await page.getByTestId('resource-name-input').fill(randomSmdName);
    await expect(page.getByTestId('resource-name-input')).toHaveValue(randomSmdName);
  });


  await allure.step('Choose destination and save the model', async () => {
    await basePage.savingSmdResource(randomSmdName);

  });


  await allure.step('Verify Semantic model creation', async () => {

    await page.waitForSelector('[data-testid="back-to-home-button"]');
    await page.getByTestId('back-to-home-button').click();
    const nextbttn = page.getByRole('button', { name: 'Next' })
    if(await nextbttn.isEnabled())
    {
       nextbttn.click()
     page.getByTestId(`group_${envCache.mainEnv.ontologyGroupId}`).click();

    }
    else{
    await page.getByTestId(`group_${envCache.mainEnv.ontologyGroupId}`).click();

    }
    await page.waitForTimeout(3000)



    await page.waitForSelector(`[data-testid="card_${randomSmdName}"]`);
    await expect(page.getByTestId(`card_${randomSmdName}`)).toHaveCount(1);
  });

  await allure.step('Delete created Semantic Model', async () => {
    await page.getByTestId(`card_${randomSmdName}`).click();

    await page.waitForSelector('[data-testid="delete-button-toolbar"]');
    await page.getByTestId('delete-button-toolbar').click();
    await page.waitForTimeout(4000);

    await page.waitForSelector('[data-testid="delete-button-dialog"]');
    await page.getByTestId('delete-button-dialog').click({timeout: 7000,force: true});
  }); 

  await allure.step('Check Smeantic model delated', async () => {

    
     const nextbttn = page.getByRole('button', { name: 'Next' })

     if(await nextbttn.isEnabled())
    {
       nextbttn.click()
     page.getByTestId(`group_${envCache.mainEnv.ontologyGroupId}`).click();

    }
    else{
     await page.getByTestId(`group_${envCache.mainEnv.ontologyGroupId}`).click();

    }
    await page.waitForTimeout(3000)


     expect(page.getByTestId(`card_${randomSmdName}`)).toHaveCount(0);
  }); 
});