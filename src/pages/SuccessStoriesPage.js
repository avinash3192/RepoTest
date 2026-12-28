export class SuccessStoriesPage {
        /** @param {import('@playwright/test').Page} page */
    constructor(page) {
        this.page = page;
        this.successStoriesHeader = page.getByRole('heading', { name: 'Stories that inspire', level:2});
        this.successStories = page.locator("div.flex.flex-col.rounded-lg");
    }

    async getSuccessStories(){
        await this.successStories.first().waitFor({ state: 'visible', timeout: 5000 });
        return await this.successStories.count();
    }
}