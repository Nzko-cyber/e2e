import { test, expect } from '@playwright/test';
import * as allure from 'allure-js-commons';
import { DiscoveryPage } from '@apps/ontology/pages/Discover';

// You can extend this with environment setup if needed

test('E2E::ONTOLOGY:: Navigating and verifying Discovery page elements', async ({ page }) => {
  test.setTimeout(240000);

  const discovery = new DiscoveryPage(page);

  allure.epic('Ontology Management');
  allure.story('This test verifies the navigation and elements of the Discovery page.');
  allure.description('This test case covers navigating to the Discovery page and verifying its layout, content, and functionality.');
  allure.severity('critical');
  allure.label('owner', 'QA Team');
await allure.historyId('discovery-page');
  await allure.step('Navigate to Discovery page', async () => {
    await discovery.gotoOntologyPage();
  });

  await allure.step('Verify header sections and their content', async () => {
    await discovery.verifyDiscoveryHeaders();
  });

  await allure.step('Test layout switching functionality', async () => {
    await discovery.switchToCircleLayout();
  });

  await allure.step('Verify see all and back button navigation', async () => {
    await discovery.verifyDiscoveryHeaders();
  });
});
