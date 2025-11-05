import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProjectsPage extends BasePage {
  private projectExplorerLink: Locator;
  private menuButton: Locator;
  private newProjectItem: Locator;
  private nameInput: Locator;
  private descriptionInput: Locator;
  private createButton: Locator;
  private alert: Locator;
  private fileIcon: Locator;
  private folderMenuButton: Locator;
  private folderInput: Locator;
  private uploadFileMenu: Locator;
  private fileInput: Locator;
  private uploadOptionDataset: Locator;
  private uploadConfirm: Locator;
  private uploadDoneButton: Locator;
  private editIcon: Locator;
  private resourceInput: Locator;
  private projectSettingsButton: Locator;
  private editProjectMenuItem: Locator;
  private projectTitleParagraph: Locator;
  private projectNameParagraph: Locator;
  

  constructor(page: Page) {
    super(page);

    this.projectExplorerLink = page.locator('a').filter({ hasText: 'Project Explorer' });
    this.menuButton = page.getByTestId('menu-button-menu');
    this.newProjectItem = page.getByTestId('menu-item-Project');
    this.nameInput = page.getByTestId('project-name-input');
    this.descriptionInput = page.getByTestId('project-description-textarea');
    this.createButton = page.getByTestId('create-button');
    this.alert = page.getByRole('alert');
    this.fileIcon = page.locator('div').filter({ hasText: /^File$/ }).locator('svg');
    this.folderMenuButton = page.getByTestId('right-group').getByTestId('menu-button-menu');
    this.folderInput = page.getByTestId('folder-input');
    this.uploadFileMenu = page.getByTestId('menu-item-Upload file');
    this.fileInput = page.locator('[data-testid="files-dropzone"] input[type="file"]');
    this.uploadOptionDataset = page.getByTestId('upload-option-DataSet');
    this.projectNameParagraph = page.getByTestId('project-button').getByRole('paragraph');
    this.uploadConfirm = page.getByTestId('dialog-footer-upload-button');
    this.uploadDoneButton = page.getByTestId('dialog-footer-done-button');
    this.editIcon = page.getByTestId('edit-icon');
    this.resourceInput = page.getByTestId('resource-input');
    this.projectSettingsButton = page.getByTestId('project-button');
    this.editProjectMenuItem = page.getByRole('menuitem', { name: 'Edit project' });
    this.projectTitleParagraph = this.projectSettingsButton.getByRole('paragraph');
  }

  async saveResource() {
    await this.page.getByRole('button', { name: 'Save' }).click();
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

  async openProjectByName(name: string) {
    await this.page.getByText(name, { exact: true }).click();
  }

  async deleteProjectByName(name: string) {
    await this.fileIcon.click();
    await this.page.getByRole('menuitem', { name: 'Delete' }).click();
    await expect(this.page.getByLabel('Delete project').getByText(name)).toBeVisible();
    await this.page.getByRole('button', { name: 'Delete' }).click();
    await this.page.waitForSelector(`text=${name}`, { state: 'hidden' });
  }
   async updateProjectName(newName: string) {
    await this.nameInput.fill(newName);
    await this.createButton.click();
    await expect(this.projectNameParagraph).toContainText(newName);
  }

  async createFolder(folderName: string) {
    await this.folderMenuButton.click();
    await this.page.getByTestId('menu-item-Folder').click();
    await this.folderInput.fill(folderName);
    await this.folderInput.press('Enter');
  }
  
  async verifyProjectExplorerElementVisibility() {
     await expect(this.page.getByRole('tab', { name: 'Projects' })).toBeVisible();
  await expect(this.page.getByTestId('header-group').getByText('Projects')).toBeVisible();
  await expect(this.page.getByTestId('spotlight-text-input')).toBeVisible();
  await expect(this.page.getByTestId('menu-button-menu')).toBeEnabled();
  await expect(this.page.getByTestId('table-header-last-updated-at')).toBeVisible();
  await expect(this.page.getByTestId('table-header-created-at')).toBeVisible();
  await expect(this.page.getByTestId('table-header-tags')).toBeVisible();
  await expect(this.page.getByTestId('table-header-name')).toBeVisible();

  }

  async uploadCsvFile(filePath: string) {
    await this.menuButton.first().click();
    await this.uploadFileMenu.click();
    await this.fileInput.setInputFiles(filePath);
    await this.uploadOptionDataset.check();
    await this.uploadConfirm.click();
    await this.page.waitForSelector('[data-testid="uploading-end-status"]', { timeout: 80000 });
    await this.uploadDoneButton.click();
  }
  // async verifyFileUpload(fileName: string) {
  //   await this.page.getByText(fileName).;
  // }

  async renameResource(oldName: string, newName: string) {
    await this.page.getByRole('cell', { name: oldName }).click();
    await this.editIcon.click();
    await this.resourceInput.fill(newName);
    await this.resourceInput.press('Enter');
    await expect(this.page.getByText(newName)).toBeVisible();
  }

  async editProjectName(newName: string) {
    await this.projectSettingsButton.click();
    await this.fileIcon.click();
    await this.editProjectMenuItem.click();
    await this.nameInput.fill(newName);
    await this.createButton.click();
    await expect(this.projectTitleParagraph).toContainText(newName);
  }
}
