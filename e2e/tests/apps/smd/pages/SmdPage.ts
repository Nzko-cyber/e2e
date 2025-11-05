import { SmdBasePage } from './SmdBasePage';
import { expect, Page } from '@playwright/test';

export class SmdPage extends SmdBasePage {
  constructor(page: Page) {
    super(page);
  }




  async openSemanticModelDesigner() {
    
    await this.page.locator('a').filter({ hasText: 'Semantic Model Designer' }).click();
  }
  
  async openObjectTypesTab() {
    await this.page.getByTestId('Object Types').click();
  }

  async selectGroup(groupId: string) {
    await this.page.getByTestId(groupId).click();
  }

  async startCreatingNewModel() {
    await this.page.getByTestId('new-semantic-model-button-subtle');
  }

  async searchObjectTypeForSMD(name: string) {
       await this.page.getByTestId('search-input-cr-model-panel').click();
  }

  async selectObjectTypes(...labels: string[]) {
    for (const label of labels) {
      const checkbox = this.page.getByLabel(label, { exact: true });
      await checkbox.check();
      await expect(checkbox).toBeChecked();
    }
  }

  async fillModelInsight(domain: string, subdomain: string, objectives: string) {
    await this.fillTestId('domain-right-panel', domain);
    await this.fillTestId('subDomain-right-panel', subdomain);
    await this.fillTestId('objectives-right-panel', objectives);
  }

  async enterResourceNameAndSave(name: string) {
    await this.page.getByTestId('Next');
    await this.fillTestId('resource-name-input', name);
  }

  async chooseSaveDestination() {
    await this.page.locator('a', { hasText: 'All Projects' }).click();
    await this.page.locator('a', { hasText: 'Project For testing' }).click();
    await this.page.locator('a', { hasText: 'Models' }).click();
    await this.page.getByTestId('dialog-footer-save-button');
  }

  async verifyModelExists(name: string) {
    await this.page.getByTestId('back-to-home-button');
    await this.page.getByTestId('group_9b72087c-2a43-485f-a772-d0a75c66b45c');
    await expect(this.page.getByTestId(`card_${name}`)).toHaveCount(1);
  }

  async deleteModel(name: string) {
    await this.page.getByTestId(`card_${name}`).click();
    await this.page.getByTestId('delete-button-toolbar');
    await this.page.waitForTimeout(4000);
    await this.page.getByTestId('delete-button-dialog');
  }

  async verifyModelDeleted(name: string) {
    await this.page.getByTestId('group_9b72087c-2a43-485f-a772-d0a75c66b45c');
    await expect(this.page.getByTestId(`card_${name}`)).toHaveCount(0);
  }
}
