import { expect } from '@playwright/test';
import { pageObjects as test } from '../src/fixtures/pageObjects.fixture.js';


test('@welcome Validate NammaQA home page navigation', async ({ page,homePage, testData }) => {

    await homePage.goTowebsiteWithoutPopUp();

    //Assertion
    await expect(page).toHaveTitle(new RegExp(testData.homePageData.expectedTitle));
    await expect(homePage.nammaQaLogo).toBeVisible();
});