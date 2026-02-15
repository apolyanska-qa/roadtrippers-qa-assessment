import { test, expect } from '@playwright/test';
import { PlannerPage } from '../pages/PlannerPage';

test.describe('Roadtrippers Edge Cases', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('https://maps.roadtrippers.com/');
    const planner = new PlannerPage(page);
    
    // Preparation: Clear UI blockers and open the planner form
    await planner.handleOverlays();
    await page.getByRole('button', { name: 'Start Trip' }).click({ force: true });
  });

  test('Should show error when creating trip with empty fields', async ({ page }) => {
    const planner = new PlannerPage(page);
    
    // Attempt to create a trip without entering any data
    const createBtn = page.locator('button:has-text("Create trip")').filter({ visible: true }).first();
    await createBtn.click({ force: true });

    // Validate that both Start and End fields display error states
    await planner.assertFieldHasError('start');
    await planner.assertFieldHasError('end');
  });

  test('Should show error when only Start is filled', async ({ page }) => {
    const planner = new PlannerPage(page);
    
    // Fill only the starting point
    const startInput = page.locator('.origin-input input');
    await startInput.pressSequentially('Texas', { delay: 100 });
    await page.getByRole('button', { name: 'Texas', exact: false }).first().click();

    // Attempt to create trip with missing destination
    const createBtn = page.locator('button:has-text("Create trip")').filter({ visible: true }).first();
    await createBtn.click({ force: true });

    // Assert: Only the destination field should indicate an error
    await planner.assertFieldHasError('end');
    
    // Assert: The start field should remain valid (negative assertion)
    const startContainer = page.locator('.origin-input');
    await expect(startContainer).not.toHaveClass(/has-error/);
  });
});