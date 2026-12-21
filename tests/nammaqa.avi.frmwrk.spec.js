import { test, expect } from '@playwright/test';
import { HomePage } from '../src/pages/HomePage';
import {AcademyPage} from '../src/pages/AcademyPage';  
import { LoginPage } from '../src/pages/LoginPage';
import { ProgramComplierPage } from '../src/pages/ProgramComplierPage';

test('learner can view software testing track details on  NAcademy framework', async ({ page }) => {
    //Arrange
    const expected = {
        heading: 'Software Testing',
        enrollLinkText: 'Enroll in Software Testing →'
    }
    
    const homePage = new HomePage(page);
    const academyPage = new AcademyPage(page);

    //ACT
    //await page.goto('https://www.nammaqa.com/');
   await homePage.navigateToNammaQA();
    await homePage.dismissPopup();
    await homePage.navigateToAcademy();
    await academyPage.verifyacademyHeading();
    await academyPage.clickTrackCard(); 
    await academyPage.verifyenrollLink();



    //Assertion
    expect(await academyPage.getTrackCardHeadingText()).toEqual(expected);

})



test('@welcome Verify NammaQA home page framework', async ({ page }) => {
    //Arrange
    const expectedTitle = /NammaQA/;

    const homePage = new HomePage(page);

    //Act
    await homePage.navigateToNammaQA();

    //Assertion
    await expect(page).toHaveTitle(expectedTitle);
    await expect(homePage.getNammaQaLogo()).toBeVisible();
});


test('@loginpage Verify NammaQA login page framework', async ({ page }) => {
    //Arrange
    const expectedTitle = /NammaQA/;
    const expectedButtonName = "Log in";
        const expectedLoginHeadText = {
        heading: "Log in",
        loginInfo: "Sign in with your mobile number, user ID or email to access NammaQA apps."
    }

const homePage = new HomePage(page);
const loginPage = new LoginPage(page);
    //Act
await homePage.navigateToNammaQA();
await homePage.dismissPopup();
await homePage.verifyNammaQaLogo();

    await loginPage.navigateToLoginPage();
    // await loginPage.dismissPopup(); 

    //Assertion
    await expect(page).toHaveTitle(expectedTitle);
    await expect(loginPage.getloginHeader()).toBeVisible();
    await expect(loginPage.getIdTextField()).toBeVisible();
    //to access the element directly from the page object,if it is not declared as private in the page object class, we can access it directly using the page object instance.
    await expect(loginPage.passwordField).toBeVisible();
    await expect(loginPage.getLoginButton()).toBeVisible();
    expect(await loginPage.getLoginButtonText()).toBe(expectedButtonName);
    expect(await loginPage.getLoginPageText()).toEqual(expectedLoginHeadText);

});


test('@programcompilerpage Navigate to Program Compiler page framework', async ({ page }) => {

    //Arrange
    const programCompUrl = /programming-compiler/;

    const homePage = new HomePage(page);
    const programComplierPage = new ProgramComplierPage(page);  

    //Act
   await homePage.navigateToNammaQA();
    await homePage.dismissPopup();
    await homePage.verifyNammaQaLogo();
    await homePage.hoverAbhyasaLink();
    await homePage.clickProgramCompLink();

    //Assertion
    await expect(page).toHaveURL(programCompUrl);
    //await expect(programComplierPage.progCompRunButton()).toBeVisible();
    //or use the locator directly from the page object, if it is not declared as private in the page object class, we can access it directly using the page object instance.
    await expect(programComplierPage.progCompRun).toBeVisible();
})