import { test, expect } from '@playwright/test';
import path from 'path';
import * as allure from "allure-js-commons";
import { ProjectPage } from '@apps/project-explorer/pages/Project';
import { ProjectsPage } from '@apps/project-explorer/pages/Projects';
import envCache from '@support/datas/env-cache.json';
import { analysisName,projectName,folderName } from '@support/datas/test-data';

test('E2E::Project-Explorer:: Project creation and file management', async ({ page }) => {
  test.setTimeout(240000);
  const projectPage = new ProjectPage(page);
  const projectsPage = new ProjectsPage(page);
  
  await allure.epic('Project Explorer');
  await allure.story('User creates project, manages folders and files');
  await allure.description('End-to-end flow for project creation, folder management and file operations');
  await allure.severity('critical');
  await allure.label('owner', 'QA Team');
await allure.historyId('project-explorer-crud');
  const filePath = path.resolve(__dirname, '../../../utils/resources/transactions.csv');

  await allure.step('Navigate to Project Explorer', async () => {
    await allure.step('Open homepage and navigate to Project Explorer', async () => {
        await projectPage.navigateToProjectExplorer();
        await projectsPage.verifyProjectExplorerElementVisibility();
    });
  });

  await allure.step('Check Project Explorer Search', async () => {
    await allure.step('Check Project Explorer Search', async () => {
      await projectPage.checkSearchResult(`${envCache.mainEnv.objectTypeName[2]}`);
     
    });
  });

  await allure.step('Create new project and open it', async () => {
    await allure.step('Create project with name and description', async () => {
        await projectPage.createNewProject(projectName, 'This is a test project for file management');
        await page.getByText(projectName).click();
   
    });
  });

  await allure.step('Create folders structure', async () => {
    await allure.step('Create main and nested folders', async () => {
        await projectPage.createFolder(folderName);
        await page.getByText(folderName).click();
        await projectPage.createFolder('Nested Folder');
        await page.getByText('Nested Folder').click();
    });
  });

  await allure.step('Upload and configure file', async () => {
    await allure.step('Upload CSV file and configure upload options', async () => {
        await projectsPage.uploadCsvFile(filePath);
    
    });
  });

  await allure.step('Verify upload and manage resource', async () => {
    await allure.step('Verify upload success and edit resource name', async () => {
      // await projectsPage.verifyFileUpload('Datasettransactions.csv');
    
    });
  });

  await allure.step('Navigate through folders and update project', async () => {
    await allure.step('Navigate folder structure and update project details', async () => {
    
    });
  });

  await allure.step('Cleanup and delete project', async () => {
    await allure.step('Delete project and verify deletion', async () => {
      await projectPage.editAnddeleteProjectByName();
     
    });
  });
});