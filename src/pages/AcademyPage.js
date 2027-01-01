export class AcademyPage{
        /** @param {import('@playwright/test').Page} page */
    constructor(page){
        this.page = page;
        this.academyHeading = page.getByRole('heading', { name: 'Multiple Career Paths. One' });
        this.trackCard = page.getByText('Software TestingMaster manual');
        this.trackCardHeading = page.getByRole('heading', { name: 'Software Testing',level: 3});
        this.enrollLink = page.getByRole('link', { name: 'Enroll in Software Testing →' });
    }

    async verifyacademyHeading(){
        await this.academyHeading.waitFor({ state: 'visible' });
    }

    async clickTrackCard(){
        await this.trackCard.click();
    }

    async verifyenrollLink(){
        await this.enrollLink.waitFor({ state: 'visible' });
    }
    

    async getTrackCardHeadingText(){
        return {
            heading: await this.trackCardHeading.innerText(),
            enrollLinkText: await this.enrollLink.innerText()
        } 
}
}