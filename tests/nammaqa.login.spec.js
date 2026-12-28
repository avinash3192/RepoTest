import { expect } from '@playwright/test';
import { pageObjects as test } from '../src/fixtures/pageObjects.fixture.js';



test('@loginpage Verify NammaQA login page', async ({ page, homePage, loginPage, testData }) => {

    //Act
    await homePage.goTowebsiteWithoutPopUp();
    await homePage.verifyNammaQaLogo();

    await loginPage.navigateToLoginPage();

    //Assertion
    await expect(page).toHaveTitle(new RegExp(testData.loginPageData.expectedTitle));
    await expect(loginPage.loginHeader).toBeVisible();
    await expect(loginPage.loginIdTextField).toBeVisible();
    //to access the element directly from the page object,
    // if it is not declared as private in the page object class, we can access it directly using the page object instance.
    await expect(loginPage.passwordField).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    expect(await loginPage.getLoginButtonText()).toBe(testData.loginPageData.expectedButtonName);
    expect(await loginPage.getLoginPageText()).toEqual(testData.loginPageData.expectedLoginHeadText);

});