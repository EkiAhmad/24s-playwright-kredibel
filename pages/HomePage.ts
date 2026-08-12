import { expect, Locator, Page } from '@playwright/test';

export class HomePage {
    constructor(private readonly page: Page) {}

    // private get logo(): Locator {
    //     return this.page.locator('header img').first();
    // }

    private get headerSearch(): Locator {
        return this.page.getByRole('textbox', { name: 'Cari di sini' });
    }

    private get loginButton(): Locator {
        return this.page.getByRole('link', { name: ' Login' });
    }

    private get signUpButton(): Locator {
        return this.page.getByRole('link', { name: 'Sign Up' });
    }

    // private get accountSearchInput(): Locator {
    //     return this.page.getByRole('textbox', { name: 'Masukkan nomor rekening' });
    // }

    async goto(): Promise<void> {
        await this.page.goto('/');
    }

    async verifyHomePageLoaded(): Promise<void> {
        await expect(this.headerSearch).toBeVisible();
        await expect(this.loginButton).toBeVisible();
        await expect(this.signUpButton).toBeVisible();
        await expect(this.accountSearchInput).toBeVisible();
    }

    // private get accountSearchButton(): Locator {
    //     return this.page.getByRole('button', { name: 'Cari' }).first();
    // }

    // async searchAccount(accountNumber: string): Promise<void> {
    //     await this.accountSearchInput.fill(accountNumber);
    //     await this.accountSearchButton.click();
    // }

    private get noReportText(): Locator {
        return this.page.getByText('Belum pernah dilaporkan melakukan penipuan');
    }

    // async verifyNoReportFound(): Promise<void> {
    //     await expect(this.noReportText).toBeVisible();
    // }

    private get accountSearchInput(): Locator {
        return this.page.locator('input[name="bank_account"]');
    }

    private get accountSearchButton(): Locator {
        return this.page.locator('form[action="search"] button');
    }

    async searchAccount(accountNumber: string): Promise<void> {
        await this.accountSearchInput.fill(accountNumber);
        await this.accountSearchButton.click();

        await expect(this.page).toHaveURL(/account/);
    }

    private get zeroReview(): Locator {
        return this.page.getByText('(0 review)');
    }

    async verifyNoReportFound(): Promise<void> {
        await expect(this.zeroReview).toBeVisible();
    }

    private get phoneTab(): Locator {
        return this.page.getByRole('link', { name: 'Telepon', exact: true });
    }

    private get phoneInput(): Locator {
        return this.page.locator('input[name="phone_number"]');
    }

    private get phoneSearchButton(): Locator {
        return this.page.locator('form[action="search/phone"] button');
    }

    async searchPhone(phoneNumber: string): Promise<void> {
        await this.phoneTab.click();

        await this.phoneInput.fill(phoneNumber);

        await this.phoneSearchButton.click();
    }
}