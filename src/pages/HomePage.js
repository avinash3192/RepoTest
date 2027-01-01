export class HomePage {
    /** @param {import('@playwright/test').Page} page */
    constructor(page) {
        this.page = page;
        this.closeBtn = page.getByRole('button', { name: 'Close' });
        this.academyLink = page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'nAcademy' });
        this.nammaQaLogo = page.getByRole('link', { name: 'NammaQA' });
        this.abhyasaLink = page.getByRole('button', { name: 'Abhyasa ' });
        this.programCompLink = page.getByRole('link', { name: 'Programming Compiler' });
        this.communityLink = page.getByRole('button', { name: 'Community' });
        this.successStoriesLink = page.getByRole('link', { name: 'Success Stories', exact: true });
        this.nCareerLink = page.getByRole('navigation', { name: 'Main navigation' }).getByRole('button', { name: 'nCareer' });
        this.boWizzyLink = page.getByRole('link', { name: 'BoWizzy' });
        this.enquiryLink = page.getByRole('link', { name: 'Enquiry' });
    }


    // async navigateToNammaQA() {
    //     await this.page.goto('https://www.nammaqa.com/');
    // }

    async goTowebsiteWithoutPopUp() {
        await this.page.goto('/');
        try {
            await this.closeBtn.waitFor({ state: 'visible', timeout: 5000 });
        }
        // Handle the case where the popup is not present or not visible
        catch {
            // If the popup is not present, we can simply return without throwing an error
            return;
        }
        await this.closeBtn.click();
    }

    async navigateToAcademy() {
        await this.academyLink.click();
    }

    getNammaQaLogo() {
        return this.nammaQaLogo;
    }

    async verifyNammaQaLogo() {
        await this.nammaQaLogo.waitFor({ state: 'visible', timeout: 5000 });
    }


    async hoverAbhyasaLink() {
        await this.abhyasaLink.hover();
    }

    async clickProgramCompLink() {
        await this.programCompLink.click();
    }

    async openSuccessStoriesLinkFromCommunity() {
        await this.communityLink.hover();
        await this.successStoriesLink.click();
    }

    async navigateToNCareer() {
        await this.nCareerLink.hover();
    }

    async navigateToBoWizzy() {
        await this.boWizzyLink.click();
    }

    async navigateToEnquiry(){
        await this.enquiryLink.click();
    }
}