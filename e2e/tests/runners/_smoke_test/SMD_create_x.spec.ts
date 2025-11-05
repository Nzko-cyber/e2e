import { test, expect } from "@playwright/test";
import { generateRandomString } from "@utils/index";
import * as allure from "allure-js-commons";
import envCache from "@support/datas/env-cache.json";
import { BasePage } from "@apps/project-explorer/pages/BasePage";
import { SmdBasePage } from "@apps/smd/pages/SmdBasePage";
import { randomSmdName } from "@support/datas/test-data";

test("E2E::SMD:: This test describes the creation and deletion of a semantic model", async ({ page }) => {
  test.setTimeout(240000);
  const basePage = new BasePage(page);
  const smdpage = new SmdBasePage(page);
  
  await allure.epic("Semantic Model Designer");
  await allure.story("User creates and deletes a Semantic Model");
  await allure.description("This test verifies the workflow for creating and deleting a Semantic Model in the Semantic Model Designer.");
  await allure.severity("critical");
  await allure.label("owner", "QA Team");
  allure.parameter("Generated Semantic Model Name", randomSmdName);
  await allure.historyId('smd-create-by-x');

  await allure.step('Navigate to the "Home" page and verify welcome message', async () => {
    await smdpage.navigateToHome();


  });

  await allure.step('Open the Semantic Model Designer application and check page is rendered', async () => {
    await page.waitForSelector('a:has-text("Semantic Model Designer")');
    await page.locator("a").filter({ hasText: "Semantic Model Designer" }).click();
    await page.waitForTimeout(2000);
  });

  await allure.step('Open modal for creating a Semantic model by clicking "New Semantic Model" button', async () => {
    await page.getByTestId('new-semantic-model-button-filled').click();
    await page.waitForTimeout(3000);
  });

  await allure.step('Select  object type and verify selection', async () => {
    await page.getByTestId("search-input-cr-model-panel").fill(`${envCache.mainEnv.objectTypeName[2]}`);
    await page.waitForSelector('[data-testid="search-input-cr-model-panel"]');
    await page.getByTestId("search-input-cr-model-panel").click();
    await page.getByTestId('search-input-cr-model-panel').fill('');
    await page.getByLabel(`${envCache.mainEnv.objectTypeName[2]}`, { exact: true }).check();
    await page.getByLabel(`${envCache.mainEnv.objectTypeName[1]}`).check();
    await page.getByLabel(`${envCache.mainEnv.objectTypeName[0]}`).check();
    await expect(page.getByLabel(`${envCache.mainEnv.objectTypeName[0]}`, { exact: true })).toBeChecked();
    await expect(page.getByLabel(`${envCache.mainEnv.objectTypeName[1]}`)).toBeChecked();
    await expect(page.getByLabel(`${envCache.mainEnv.objectTypeName[2]}`)).toBeChecked();
  });

  await allure.step("Fill in model insight inputs and verify values", async () => {
    await page.waitForSelector('[data-testid="domain-right-panel"]');
    await page.getByTestId("domain-right-panel").click();
    await page.getByTestId("domain-right-panel").fill("Test Domain");
    await expect(page.getByTestId("domain-right-panel")).toHaveValue("Test Domain");

    await page.waitForSelector('[data-testid="subDomain-right-panel"]');
    await page.getByTestId("subDomain-right-panel").click();
    await page.getByTestId("subDomain-right-panel").fill("Test Subdomain");
    await expect(page.getByTestId("subDomain-right-panel")).toHaveValue("Test Subdomain");

    await page.waitForSelector('[data-testid="objectives-right-panel"]');
    await page.getByTestId("objectives-right-panel").click();
    await page.getByTestId("objectives-right-panel").fill("Test Objectives");
    await expect(page.getByTestId("objectives-right-panel")).toHaveValue("Test Objectives");
  });

  await allure.step("Proceed to next step and enter resource name", async () => {
    await page.waitForSelector('[data-testid="Next"]');
    await page.getByTestId("Next").click();
    await page.waitForSelector('[data-testid="resource-name-input"]');
    await expect(page.getByTestId("resource-name-input")).toBeVisible();
    await page.getByTestId("resource-name-input").click();
    await page.getByTestId("resource-name-input").fill(randomSmdName);
    await expect(page.getByTestId("resource-name-input")).toHaveValue(randomSmdName);
  });

  await allure.step("Choose destination project and save the model", async () => {
    await basePage.savingSmdResource(randomSmdName);
   
  });

  await allure.step("Verify the creation of the semantic model", async () => {
    await page.waitForSelector('[data-testid="back-to-home-button"]');
    await page.getByTestId("back-to-home-button").click();
   const nextbttn = page.getByRole('button', { name: 'Next' })

     if( await nextbttn.isEnabled())
    {
    nextbttn.click()
     page.getByTestId(`group_${envCache.mainEnv.ontologyGroupId}`).click();

    }
    else{
    await page.getByTestId(`group_${envCache.mainEnv.ontologyGroupId}`).click();

    }

         
    await page.waitForSelector(`[data-testid="card_${randomSmdName}"]`);
    await expect(page.getByTestId(`card_${randomSmdName}`)).toHaveCount(1);
  });

  await allure.step("Delete the created semantic model", async () => {
    await page.getByTestId(`card_${randomSmdName}`).click();
    await page.waitForSelector('[data-testid="delete-button-toolbar"]');
    await page.getByTestId("delete-button-toolbar").click();
    await page.waitForSelector('[data-testid="delete-button-dialog"]');
    await page.waitForTimeout(2000);
    await page.getByTestId("delete-button-dialog").click();
  });

  await allure.step("Verify the deletion of the semantic model", async () => {
   const nextbttn = page.getByRole('button', { name: 'Next' })
       const group = page.getByTestId(`group_${envCache.mainEnv.ontologyGroupId}`)
   
       if(await group.isVisible())
       {
         group.click()
       }
       else if ( await !group.isVisible && nextbttn.isEnabled ())
          {
           nextbttn.click()
           group.click()
          }
         
    await expect(page.getByTestId(`card_${randomSmdName}`)).toHaveCount(0);
  });
});
