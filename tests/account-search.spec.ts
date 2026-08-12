import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { TEST_DATA } from '../fixtures/test-data';

test.describe('Account Search', () => {

    test('TC002 - Search valid account number', async ({ page }) => {

        const homePage = new HomePage(page);

        await homePage.goto();

await homePage.searchAccount(TEST_DATA.validAccountNumber);

    });

});


test('TC003 - Search invalid account number', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.goto();
    await homePage.verifyHomePageLoaded();

    await homePage.searchAccount(TEST_DATA.invalidAccountNumber);

    await homePage.verifyNoReportFound();
});