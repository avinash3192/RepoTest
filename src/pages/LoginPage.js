export class LoginPage {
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

    getloginHeader() {
        return this.loginHeader;
    }

    getIdTextField() {
        return this.loginIdTextField;
    }
    getPasswordField() {
        return this.passwordField;
    }
    getLoginButton() {
        return this.loginButton;

    }
}