export class EnquiryPage{
    /** @param {import('@playwright/test').Page} page */
constructor(page){
    this.page = page;
    this.signInHeader = page.getByRole('heading', { name: 'Sign in to continue' });
    this.signInLink = page.getByRole('button', { name: 'sign in' });
    this.useGoogleAccount = page.getByText("Use your Google Account");
}

async navigateSignInLink(){
    await this.signInLink.click();
}

}