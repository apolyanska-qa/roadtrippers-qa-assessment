import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class PlannerPage extends BasePage {
  readonly signUpForm: Locator;

  constructor(page: Page) {
    super(page);
    // Use the registration form ID as a stable anchor after trip creation
    this.signUpForm = page.locator('#register-form');
  }

  /**
   * Main flow to plan a trip by entering start and end points
   */
  async planTripQuickly(start: string, end: string) {
    await this.handleOverlays();

    // Click the main CTA to start the trip
    await this.page.getByRole('button', { name: 'Start Trip' }).click({ force: true });

    // Fill Start Point
    const startInput = this.page.locator('.origin-input input');
    await startInput.click();
    // Use delay to trigger the Google Maps autocomplete dropdown
    await startInput.pressSequentially(start, { delay: 150 });
    
    const startSuggestion = this.page.getByRole('button', { name: start, exact: false }).first();
    await startSuggestion.waitFor({ state: 'visible', timeout: 10000 });
    await startSuggestion.click();
    
    // Short pause to ensure the UI is ready for the next input
    await this.page.waitForTimeout(1000);

    // Fill Destination
    const endInput = this.page.locator('.destination-input input');
    await endInput.click();
    await endInput.pressSequentially(end, { delay: 150 });
    
    const endSuggestion = this.page.getByRole('button', { name: end, exact: false }).first();
    await endSuggestion.waitFor({ state: 'visible', timeout: 10000 });
    await endSuggestion.click();
    
    // Wait for the map to calculate the route so the "Create" button becomes active
    await this.page.waitForTimeout(4000);

    // Finalize trip creation
    const createBtn = this.page.locator('button:has-text("Create trip")').filter({ visible: true }).first();
    await createBtn.click({ force: true });
  }

  /**
   * Validation check for input field errors
   */
  async assertFieldHasError(type: 'start' | 'end') {
    const selector = type === 'start' ? '.origin-input' : '.destination-input';
    // Verify that the field container has the expected error class
    await expect(this.page.locator(selector)).toHaveClass(/has-error|is-invalid|error/);
  }
}