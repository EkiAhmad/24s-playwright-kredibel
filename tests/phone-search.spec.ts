import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { TEST_DATA } from '../fixtures/test-data';

test.describe('Phone Search', () => {

    test('TC004 - Search valid phone number', async ({ page }) => {

        const homePage = new HomePage(page);

        await homePage.goto();
        await homePage.verifyHomePageLoaded();

        await homePage.searchPhone(TEST_DATA.validPhoneNumber);

    });

    test('TC005 - Search invalid phone number', async ({ page }) => {

        const homePage = new HomePage(page);

        await homePage.goto();
        await homePage.verifyHomePageLoaded();

        await homePage.searchPhone(TEST_DATA.invalidPhoneNumber);

    });

});