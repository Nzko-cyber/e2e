import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import  envCache  from '@support/datas/env-cache.json';
export class ProjectPage extends BasePage {
  private projectExplorerLink: Locator;
  private menuButton: Locator;
  private newProjectItem: Locator;
  private nameInput: Locator;
  private descriptionInput: Locator;
  private createButton: Locator;
  private alert: Locator;
  private deleteButton: Locator;
  private fileIcon: Locator;
  private folderMenuButton: Locator;
  private folderInput: Locator;
  private breadcrumb: (name: string) => Locator;
  private editMenuItem: Locator;

  private projectsPageStack: Locator;
  private spotlightSearch: Locator;
  private spotlightClearButton: Locator;
  private spotlightCloseButton: Locator;
  private filterTabObjectTypes: Locator;
  private filterTabDatasets: Locator;
  private objectResourceItemName: (id: string) => Locator;

  constructor(page: Page) {
    super(page);

    this.projectExplorerLink = page.getByRole('link').filter({ hasText: 'Project Explorer' });
    this.menuButton = page.getByTestId('menu-button-menu');
    this.newProjectItem = page.getByTestId('menu-item-Project');
    this.nameInput = page.getByTestId('project-name-input');
    this.descriptionInput = page.getByTestId('project-description-textarea');
    this.createButton = page.getByTestId('create-button');
    this.alert = page.getByRole('alert');
    this.deleteButton = page.getByRole('button', { name: 'Delete' });
    this.fileIcon = page.locator('div').filter({ hasText: /^File$/ }).locator('svg');
    this.folderMenuButton = page.getByTestId('right-group').getByTestId('menu-button-menu');
    this.folderInput = page.getByTestId('folder-input');
    this.breadcrumb = (name: string) => page.getByTestId(`breadcrumb-folder-${name}`);
    this.editMenuItem = page.getByRole('menuitem', { name: 'Edit project' });

    this.projectsPageStack = page.getByTestId('projects-page-stack');
    this.spotlightSearch = page.getByTestId('spotlight-search');
    this.spotlightClearButton = page.getByTestId('spotlight-clear-button');
    this.spotlightCloseButton = page.getByTestId('spotlight-close-button');
    this.filterTabObjectTypes = page.getByTestId('filter-tab-objecttypes');
    this.filterTabDatasets = page.getByTestId('filter-tab-datasets');
    this.objectResourceItemName = (id: string) =>
      page.getByTestId(`object-resource-item-name-${id}`);
  }

  async navigateToProjectExplorer() {
    await this.page.goto('/');
    await this.projectExplorerLink.click();
    await this.menuButton.waitFor();
  }

  async createNewProject(name: string, description: string) {
    await this.menuButton.click();
    await this.newProjectItem.click();
    await this.nameInput.fill(name);
    await this.descriptionInput.fill(description);
    await this.createButton.click();
    await expect(this.alert).toContainText('The project has been successfully created!');
  }

  async  savingResource(name: string){
     await this.page.getByTestId('all-projects-link').click();
        await this.page.getByTestId(`project-link-${envCache.mainEnv.projectId}`).click();
        await this.page.getByTestId(`folder-nav-link-${envCache.mainEnv.folderStructure.rootFolderId}`).click();
        await this.page.getByTestId(`folder-nav-link-${envCache.mainEnv.folderStructure.analysisFolderId}`).click();
          await this.page.getByTestId('resource-name-input').click();
        await this.page.getByTestId('resource-name-input').fill(name);
        await this.page.getByTestId('dialog-footer-save-button').click();
    
  }

  async openProjectByName(name: string) {
    await this.page.getByText(name, { exact: true }).click();
  }
  async checkSearchResult(name: string) {
    await this.projectsPageStack.locator('div').filter({ hasText: 'Ctrl + K' }).nth(2).click();
    await expect(this.spotlightSearch).toBeVisible();
    await expect(this.spotlightClearButton).toBeVisible();
    await expect(this.spotlightCloseButton).toBeVisible();
    await this.spotlightSearch.click();
    await this.spotlightSearch.fill(name);
    await this.filterTabObjectTypes.click();
    await expect(this.objectResourceItemName(`${envCache.mainEnv.objectTypeResult[2]}`)).toContainText(`${envCache.mainEnv.objectTypeName[2]}`);
    await this.filterTabDatasets.click();
    await this.spotlightClearButton.click();
    await expect(this.spotlightSearch).toBeEmpty();
    await this.spotlightCloseButton.click();
  }

  async editAnddeleteProjectByName() {
  await this.page.getByTestId('left-group').getByText('File').click();
  await expect(this.page.getByRole('menuitem', { name: 'Edit project' })).toBeVisible();
  await expect(this.page.getByRole('menuitem', { name: 'Delete' })).toBeVisible();
  await this.page.getByRole('menuitem', { name: 'Edit project' }).click();
  await this.page.getByTestId('project-name-input').click();
  await this.page.getByTestId('project-name-input').fill('edited project name');
  await this.page.getByTestId('project-description-textarea').click();
  await this.page.getByTestId('project-description-textarea').fill('delete');
  await this.page.getByTestId('create-button').click();
  await expect(this.page.getByTestId('project-button').getByRole('paragraph')).toContainText('edited project name');
  await this.page.getByTestId('left-group').getByText('File').click();
  await this.page.getByRole('menuitem', { name: 'Delete' }).click();
  await this.page.getByRole('button', { name: 'Delete' }).click();
  await expect(this.page.getByText('Edited new project')).not.toBeVisible();
  }

  async createFolder(folderName: string) {
    await this.folderMenuButton.click();
    await this.page.getByTestId('menu-item-Folder').click();
    await this.folderInput.fill(folderName);
    await this.folderInput.press('Enter');
  }

  async navigateToFolder(folderName: string) {
    await this.page.getByRole('cell', { name: folderName }).click();
  }

  async openBreadcrumbFolder(folderName: string) {
    await this.breadcrumb(folderName).click();
  }

  async openProjectSettings() {
    await this.page.getByTestId('project-button').click();
    await this.fileIcon.click();
    await this.editMenuItem.click();
  }

 
  
}
