export class BoWizzyPage{
        /** @param {import('@playwright/test').Page} page */
    constructor(page){
        this.page = page;
        this.signIn = page.getByRole('heading', { name: 'Sign In', level:2});
        this.loginEmail = page.getByRole('textbox', { name: 'Enter your email' });
        this.loginPassword =page.getByRole('textbox', { name: 'Enter your password' });
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.welcomeMessage = page.getByText('Welcome to BoWizzy');
        this.logoutButton = page.getByRole('button', { name: 'Logout' });

}


async clickLoginButton(){
    await this.loginButton.click(); 
}

async clickLogoutButton(){
    await this.logoutButton.click();    
}

}