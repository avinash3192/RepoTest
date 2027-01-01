export class LoginPage {
        /** @param {import('@playwright/test').Page} page */
    constructor(page) {
        this.page = page;
        this.loginLink = page.getByRole('link', { name: 'Login' });
        this.popupWind = page.locator("svg[class*='lucide lucide-x']");
        this.loginHeader = page.getByRole('heading', { name: 'Log in' });
        this.loginInfoText = page.locator("p.lede");
        this.loginIdTextField = page.locator("[id='loginId']");
        this.passwordField = page.getByPlaceholder('Enter your password');
        this.loginButton = page.getByRole('button', { name: 'Log in' });

    }

    async navigateToLoginPage() {
        await this.loginLink.click();
    }

    async dismissPopup() {
        try {
            await this.popupWind.waitFor({ state: 'visible', timeout: 5000 });
        }
        // Handle the case where the popup is not present or not visible
        catch {
            // If the popup is not present, we can simply return without throwing an error
            return;
        }
        await this.popupWind.click();
    }


    async getLoginPageText() {
        return {
            heading: await this.loginHeader.innerText(),
            loginInfo: await this.loginInfoText.innerText()
        };
    }

    async getLoginButtonText() {
        return await this.loginButton.innerText();
    }
}