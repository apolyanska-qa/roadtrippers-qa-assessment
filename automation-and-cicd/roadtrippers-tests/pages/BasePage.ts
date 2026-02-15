import { Page } from '@playwright/test';

export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Clears cookie banners and overlays that might block interactions
   */
  async handleOverlays() {
    // Wait for pop-ups to initialize
    await this.page.waitForTimeout(2500);
    
    // Use JavaScript to hide blocking elements and restore scrolling
    await this.page.evaluate(() => {
      const selectors = [
        '#onetrust-banner-sdk', 
        '#gist-embed-message', 
        '.onetrust-pc-dark-filter',
        '.modal-backdrop',
        '.ot-sdk-row'
      ];
      
      selectors.forEach(s => {
        const el = document.querySelector(s);
        if (el) (el as HTMLElement).style.display = 'none';
      });
      
      // Ensure the page is scrollable
      document.body.style.overflow = 'auto';
    });
  }
}