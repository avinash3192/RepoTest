import {expect} from '@playwright/test';
import { pageObjects as test } from '../src/fixtures/pageObjects.fixture.js';

test('visitor can reach success stories throught the community menu', async ({ homePage, successStoriesPage }) => {
    //homepage - Community menu - success stories
    homePage.goTowebsiteWithoutPopUp();
    await homePage.openSuccessStoriesLinkFromCommunity();
    await expect(successStoriesPage.successStoriesHeader).toHaveText('Stories that inspire');
    expect(await successStoriesPage.getSuccessStories()).toBeGreaterThan(0);
})