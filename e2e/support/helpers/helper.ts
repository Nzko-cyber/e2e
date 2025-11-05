import { test as base } from '@playwright/test';

export const helpers = {
  
  async waitForPageLoad(page) {
    await page.waitForLoadState('networkidle');
  },

  async isElementVisible(page, selector) {
    return await page.isVisible(selector);
  },

  async waitForElement(page, selector, timeout = 5000) {
    await page.waitForSelector(selector, { timeout });
  },

  async safeClick(page, selector) {
    await this.waitForElement(page, selector);
    await page.click(selector);
  },

  async safeType(page, selector, text) {
    await this.waitForElement(page, selector);
    await page.fill(selector, text);
  }
};

export const test = base.extend({
});

export { expect } from '@playwright/test'; 