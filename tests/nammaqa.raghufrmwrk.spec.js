import { expect } from '@playwright/test';
import { pageObjects as test } from '../src/fixtures/pageObjects.fixture.js';

test('learner can view software testing track details on  NAcademy framework', async ({homePage,academyPage, page,testData}) => {

    //ACT
    await page.goto('https://www.nammaqa.com/');
//    await homePage.navigateToNammaQA();
    await homePage.dismissPopup();
    await homePage.navigateToAcademy();
    await academyPage.verifyacademyHeading();
    await academyPage.clickTrackCard(); 
    await academyPage.verifyenrollLink();



    //Assertion
    expect(await academyPage.getTrackCardHeadingText()).
    toEqual(testData.academyData.trackerData);

})