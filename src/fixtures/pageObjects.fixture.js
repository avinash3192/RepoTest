import {test} from '@playwright/test';
import  {HomePage} from '../pages/HomePage.js';
import {AcademyPage} from  '../pages/AcademyPage.js'
import {LoginPage} from '../pages/LoginPage.js'
import {ProgramCompilerPage} from '../pages/ProgramCompilerPage.js'
import {SuccessStoriesPage} from '../pages/SuccessStoriesPage.js'
import {BoWizzyPage} from '../pages/BoWizzyPage.js'
import { EnquiryPage } from '../pages/EnquiryPage.js';
import academyData from '../../testdata/academyData.json' with {type: 'json'};
import loginPageData from '../../testdata/loginPageData.json' with {type: 'json'};
import programCompilerData from '../../testdata/programCompilerData.json' with {type: 'json'};
import homePageData from '../../testdata/homePageData.json' with {type: 'json'};
import boWizzyData from '../../testdata/boWizzyData.json' with {type: 'json'};
import enquiryData from '../../testdata/enquiryData.json' with  {type: 'json'};

/**
 * @typedef {Object} CustomFixtures
 * @property {HomePage} homePage
 * @property {AcademyPage} academyPage
 * @property {LoginPage} loginPage
 * @property {ProgramCompilerPage} programCompilerPage
 * @property {SuccessStoriesPage} successStoriesPage
 * @property {BoWizzyPage} boWizzyPage
 */

/**
 * @type {import('@playwright/test').TestType<CustomFixtures,import('@playwright/test').PlaywrightTestOptions & import('@playwright/test').PlaywrightWorkerOptions>}
 */

export const pageObjects = test.extend({
    homePage: async ({page},use)=>{
        await use(new HomePage(page));
    },

    academyPage: async ({page},use)=> {
        await use(new AcademyPage(page));
    },

    loginPage: async ({page},use)=> {
        await use(new LoginPage(page));
    },

    programCompilerPage: async ({page},use)=> {
        await use(new ProgramCompilerPage(page));
    },

    successStoriesPage: async ({page},use)=> {
        await use(new SuccessStoriesPage(page));
    },

    boWizzyPage: async ({page},use)=> {
        await use(new BoWizzyPage(page));
    },
    
    enquiryPage: async ({page},use)=>{
        await use(new EnquiryPage(page))
    },

    testData: async({}, use) => {
        await use({academyData,loginPageData,programCompilerData,homePageData,boWizzyData,enquiryData});
    }
});
