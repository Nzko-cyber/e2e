import { test, expect } from "@playwright/test";
import { generateRandomString } from "../../../utils/index";
import * as allure from 'allure-js-commons';
import { LinkTypePage } from "@apps/ontology/pages/LinkTypes";
import envCache from '@support/datas/env-cache.json'
import { linktypename,updatedlinkname } from "@support/datas/test-data";

test("E2E::ONTOLOGY:: LinkTypes Page: Managing link types in Ontology Management", async ({ page }) => {
  test.setTimeout(240000);

  const linkTypePage = new LinkTypePage(page);

  allure.epic('Ontology Management');
  allure.story('Managing Link Types in Ontology Management');
  allure.description('This test verifies creating, editing, and deleting link types in Ontology Management.');
  allure.severity('critical');
  allure.label('owner', 'QA Team');
await allure.historyId('link-type-page');
  await allure.step("Navigate to Link Types page", async () => {
   await linkTypePage.navigateToLinkTypes();
  });

  await allure.step("Verify header elements of the link types page", async () => {
    await linkTypePage.verifyHeaderElementsAndFilters();
  });

 
  await allure.step("Creating new Link type", async () => {
    await linkTypePage.createLinkType(linktypename, "no desc", `${envCache.mainEnv.objectTypeName[2]}`,`${envCache.mainEnv.objectTypeName[1]}`);
  });

   await allure.step("Checking filters functionality", async () => {
    await linkTypePage.verifySearchAndClearFlow(linktypename);
  });


  await allure.step("Edit Link type", async () => {
    await linkTypePage.editLinkType(linktypename, updatedlinkname, "updated desc");
  });

  await allure.step("Delete Link type", async () => {
    await linkTypePage.clickLinktype(updatedlinkname)
    await linkTypePage.deleteLinkType(updatedlinkname);
  });
});
