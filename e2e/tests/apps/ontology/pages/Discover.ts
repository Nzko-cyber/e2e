import { expect, Page } from '@playwright/test';
import { OntologyBasePage } from './BasePage';

export class DiscoveryPage extends OntologyBasePage {


  private readonly headerViewed = this.page.getByTestId('discover-header-title-viewed');
  private readonly headerFavorite = this.page.getByTestId('discover-header-title-favorite');
  private readonly headerModified = this.page.getByTestId('discover-header-title-modified');
  private readonly headerGroupGraph = this.page.getByTestId('discover-header-title-groups-graph');

  private readonly defaultLayoutIcon = this.page.getByTestId('default-layout-type-icon').first();
  private readonly circleLayoutIcon = this.page.getByTestId('circle-layout-type');

  private readonly seeAllButtonViewed = this.page.getByTestId('discover-header-see-all-button-viewed');
  private readonly backButtonViewed = this.page.getByTestId('discover-header-back-button-viewed');
  constructor(page: Page) {
    super(page);
  }

  

  async verifyDiscoveryHeaders() {
    await expect(this.headerViewed).toContainText('Recently viewed object types');
    await expect(this.headerFavorite).toContainText('Favorite object types');
    await expect(this.headerModified).toContainText('Object types recently modified in ontology');
    await expect(this.headerGroupGraph).toContainText('Ontology knowledge graph by group');
  }

  async switchToCircleLayout() {
    await this.defaultLayoutIcon.click();
    await this.circleLayoutIcon.click();
  }

  async testSeeAllAndBackNavigation() {
    await this.seeAllButtonViewed.click();
    await this.backButtonViewed.click();
  }
}
