import { test, expect } from '@playwright/test';

test('learner can view software testing track details on  NAcademy', async ({ page }) => {
    //Arrange
    const trackName = 'Software Testing';
    const expected = {
        heading: 'Software Testing',
        enrollLinkText: 'Enroll in Software Testing →'
    }
    const academyLink = page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'nAcademy' });
    const closeBtn = page.getByRole('button', { name: 'Close' });
    const academyHeading = page.getByRole('heading', { name: 'Multiple Career Paths. One' });
    const trackCard = page.getByText('Software TestingMaster manual');
    //recomended
    const trackCardHeading = page.getByRole('heading', {
        name: 'Software Testing',
        level: 3
    });

    //Alternative
    //page.locator('div.rounded-2xl').filter({has: this.page.getByRole('heading', { name: soartware Testing, level: 3 })
    // const trackCardHeading = page.getByRole('heading', { level: 3 }).getByText('Software Testing');
    const enrollLink = page.getByRole('link', { name: 'Enroll in Software Testing →' });


    //ACT
    await page.goto('https://www.nammaqa.com/');
    await closeBtn.click();
    await academyLink.click();
    await academyHeading.waitFor({ state: 'visible' });
    await trackCard.click();
    await enrollLink.waitFor({ state: 'visible' });

    const actual = {
        heading: await trackCardHeading.innerText(),
        enrollLinkText: await enrollLink.innerText()
    }

    //Assertion
    expect(actual).toEqual(expected);

})


test('@welcome Verify NammaQA home page', async ({ page }) => {
    //Arrange
    const nammQaLink = "https://www.nammaqa.com/";
    const nammaQaLogo = page.getByRole('link', { name: 'NammaQA' });
    const expectedTitle = /NammaQA/;
    //Act
    await page.goto(nammQaLink);

    //Assertion
    await expect(page).toHaveTitle(expectedTitle);
    await expect(nammaQaLogo).toBeVisible();
});

test('@login Verify NammaQA login page', async ({ page }) => {
    //Arrange
    const nammQaLink = "https://www.nammaqa.com/";
    const expectedTitle = /NammaQA/;
    const nammaQaLogo = page.getByRole('link', { name: 'NammaQA' });
    const login = page.getByRole('link', { name: 'Login' });
    const popupWind = page.locator("svg[class*='lucide lucide-x']");
    const loginHeader = page.getByRole('heading', { name: 'Log in' })
    const loginIdTextField = page.locator("[id='loginId']")
    const passwordField = page.getByPlaceholder('Enter your password');
    const loginButton = page.getByRole('button', { name: 'Log in' });
    const loginInfoText = page.locator("p.lede");
    const expectedButtonName = "Log in";
    const expectedLoginHeadText = {
        heading: "Log in",
        loginInfo: "Sign in with your mobile number, user ID or email to access NammaQA apps."
    }

    //Act
    await page.goto(nammQaLink);

    await nammaQaLogo.waitFor({ state: 'visible' });

    await login.click();
    await popupWind.click();
    const actualButtonName = await loginButton.innerText();
    const actualLoginHeadText = {
        heading: await loginHeader.innerText(),
        loginInfo: await loginInfoText.innerText()
    }

    //Assertion
    await expect(page).toHaveTitle(expectedTitle);
    await expect(loginHeader).toBeVisible();
    await expect(loginIdTextField).toBeVisible();
    await expect(passwordField).toBeVisible();
    await expect(loginButton).toBeVisible();
    expect(actualButtonName).toBe(expectedButtonName);
    expect(actualLoginHeadText).toEqual(expectedLoginHeadText);

});

test('@programcompiler Navigate to Program Compiler page', async ({ page }) => {

    //Arrange
    const nammQaLink = "https://www.nammaqa.com/";
    // const expectedTitle = /NammaQA/;
    const nammaQaLogo = page.getByRole('link', { name: 'NammaQA' });
    const popupWind = page.locator("svg[class*='lucide lucide-x']");
    const abhyasaLink = page.getByRole('button', { name: 'Abhyasa ' });
    const programCompLink = page.getByRole('link', { name: 'Programming Compiler' });
    const programCompUrl = /programming-compiler/;
    const compilerFrame = page.frameLocator("[title='Online Programming Compiler']");
    const progCompRun = compilerFrame.getByRole('button', { name: 'Run' })

    //Act
    await page.goto(nammQaLink);
    await nammaQaLogo.waitFor({ state: 'visible' });
    await popupWind.click();
    await abhyasaLink.hover();
    await programCompLink.click();

    //Assertion
    await expect(page).toHaveURL(programCompUrl);
    await expect(progCompRun).toBeVisible();
})