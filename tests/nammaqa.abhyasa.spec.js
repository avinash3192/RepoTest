import { expect } from '@playwright/test';
import { pageObjects as test } from '../src/fixtures/pageObjects.fixture.js';


test('@programcompilerpage Navigate to Program Compiler page framework', async ({ page, homePage, programCompilerPage, testData }) => {
    //Act
    await homePage.goTowebsiteWithoutPopUp();
    await homePage.verifyNammaQaLogo();
    await homePage.hoverAbhyasaLink();
    await homePage.clickProgramCompLink();

    //Assertion
    await expect(page).toHaveURL(new RegExp(testData.programCompilerData.programCompUrl));
    //await expect(programCompilerPage.progCompRunButton()).toBeVisible();
    //or use the locator directly from the page object, if it is not declared as private in the page object class, we can access it directly using the page object instance.
    await expect(programCompilerPage.progCompRun).toBeVisible();    
})