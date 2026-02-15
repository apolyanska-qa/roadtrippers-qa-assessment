import { test, expect } from '@playwright/test';
import { PlannerPage } from '../pages/PlannerPage';

test.describe('Trip Planning Flow', () => {
  // Increase timeout as the map and routing engine require more time to load
  test.setTimeout(60000); 

  test('Should reach sign up via Quick Launch', async ({ page }) => {
    const planner = new PlannerPage(page);

    // Automatically handle any "Leave site?" browser dialogs
    page.on('dialog', dialog => dialog.accept());

    await page.goto('https://maps.roadtrippers.com/');
    
    // Execute the full trip planning process
    await planner.planTripQuickly('Texas', 'New York City');
    
    // Verify that the registration form is displayed after trip creation
    const registrationForm = page.locator('#register-form, form:has-text("Sign Up")').first();
    await expect(registrationForm).toBeVisible({ timeout: 30000 });
  });
});