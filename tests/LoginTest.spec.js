
import { test, expect } from '@playwright/test';

import POManager from '../pageobjects/POManager.js';
const testData = JSON.parse(JSON.stringify(require('../testdata/logindata.json')));



test('Login Test', async ({ page }) => {
 ;
   const poManager = new POManager(page);
   const loginPage = await poManager.getLoginPage();

   const dashboardPage = await poManager.getDashboardPage();
  // Perform login
  await loginPage.navigateToLoginPage();
  await loginPage.login(testData.email, testData.password);
  await page.waitForLoadState('networkidle');
  await dashboardPage.isHomeTabVisible();
  await dashboardPage.logout();
  // Verify successful login by checking for a logout button
});