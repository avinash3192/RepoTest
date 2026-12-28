import { expect } from '@playwright/test';
import { pageObjects as test } from '../src/fixtures/pageObjects.fixture.js';



test('@welcome Verify NammaQA home page framework', async ({ page, homePage, testData }) => {


    //Act
    // await homePage.navigateToNammaQA();
    await page.goto('https://www.nammaqa.com/');

    //Assertion
    await expect(page).toHaveTitle(new RegExp(testData.homePageData.expectedTitle));
    await expect(homePage.nammaQaLogo).toBeVisible();
});


test('@loginpage Verify NammaQA login page framework', async ({ page, homePage, loginPage, testData }) => {

    //Act
    await homePage.navigateToNammaQA();
    await homePage.dismissPopup();
    await homePage.verifyNammaQaLogo();

    await loginPage.navigateToLoginPage();
    // await loginPage.dismissPopup(); 

    //Assertion
    await expect(page).toHaveTitle(new RegExp(testData.loginPageData.expectedTitle));
    await expect(loginPage.getloginHeader()).toBeVisible();
    await expect(loginPage.getIdTextField()).toBeVisible();
    //to access the element directly from the page object,
    // if it is not declared as private in the page object class, we can access it directly using the page object instance.
    await expect(loginPage.passwordField).toBeVisible();
    await expect(loginPage.getLoginButton()).toBeVisible();
    expect(await loginPage.getLoginButtonText()).toBe(testData.loginPageData.expectedButtonName);
    expect(await loginPage.getLoginPageText()).toEqual(testData.loginPageData.expectedLoginHeadText);

});


test('@programcompilerpage Navigate to Program Compiler page framework', async ({ page, homePage, programCompilerPage, testData }) => {
    //Act
    await homePage.navigateToNammaQA();
    await homePage.dismissPopup();
    await homePage.verifyNammaQaLogo();
    await homePage.hoverAbhyasaLink();
    await homePage.clickProgramCompLink();

    //Assertion
    await expect(page).toHaveURL(new RegExp(testData.programCompilerData.programCompUrl));
    //await expect(programCompilerPage.progCompRunButton()).toBeVisible();
    //or use the locator directly from the page object, if it is not declared as private in the page object class, we can access it directly using the page object instance.
    await expect(programCompilerPage.progCompRun).toBeVisible();
})