import { expect } from '@playwright/test';
import { pageObjects as test } from '../src/fixtures/pageObjects.fixture.js';
import { BoWizzyPage } from '../src/pages/BoWizzyPage.js';

test('Validate BoWizzy Login, validate dashboard & logout', async ({ homePage, testData }) => {

    //homepage - nCareer - BoWizzy Login - Dashboard - Logout
    await homePage.goTowebsiteWithoutPopUp();
    await homePage.navigateToNCareer();

    const [boWizzyTab] = await Promise.all([
        // Wait for the new page to open
        //homePage.page.context() is used to access the browser context associated with the current page.Retrieves the context associated with an existing page.
        homePage.page.context().waitForEvent('page'),
        homePage.navigateToBoWizzy()
    ]);
    const boWizzyPage = new BoWizzyPage(boWizzyTab);
    await expect(boWizzyPage.signIn).toBeVisible();
    await boWizzyPage.loginEmail.fill(testData.boWizzyData.login.email);
    await boWizzyPage.loginPassword.fill(testData.boWizzyData.login.password);
    await boWizzyPage.clickLoginButton();
    //series of validations on boWizzyPage - for practice purpose
    await expect(boWizzyPage.welcomeMessage).toBeVisible();
    await expect(boWizzyPage.welcomeMessage).toHaveText(testData.boWizzyData.expectedWelcomeMessage);
    await expect(boWizzyPage.welcomeMessage).toContainText(testData.boWizzyData.expectedPartialMessage);
    await expect(boWizzyTab).toHaveTitle(new RegExp(testData.loginPageData.expectedWizzyTitle));
    await boWizzyPage.clickLogoutButton();
    await expect(boWizzyPage.signIn).toBeVisible();
})