import {expect} from "@playwright/test"
import { pageObjects as test } from "../src/fixtures/pageObjects.fixture"
import { EnquiryPage } from "../src/pages/EnquiryPage.js"

test("User is able to navigate to namma qa enquiry page" , async({homePage})=>{

    // home page> enquiry> validate NammaQA - Namma Quality Assistance Enquiry Form & Email: enquiry@nammaqa.com
    homePage.goTowebsiteWithoutPopUp();
    homePage.verifyNammaQaLogo();
    const [enquiryTab] = await Promise.all([
        homePage.page.context().waitForEvent('page'),
        homePage.navigateToEnquiry()
    ])

const enquiryPage = new EnquiryPage(enquiryTab);
await expect(enquiryPage.signInHeader).toBeVisible();
await enquiryPage.navigateSignInLink();
await expect(enquiryPage.useGoogleAccount).toHaveText('Use your Google Account');


})