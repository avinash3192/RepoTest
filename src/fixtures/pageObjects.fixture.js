import {test} from '@playwright/test';
import  {HomePage} from '../pages/HomePage.js';
import {AcademyPage} from  '../pages/AcademyPage.js'
import {LoginPage} from '../pages/LoginPage.js'
import {ProgramCompilerPage} from '../pages/ProgramCompilerPage.js'
import academyData from '../../testdata/academyData.json' with {type: 'json'};
import loginPageData from '../../testdata/loginPageData.json' with {type: 'json'};
import programCompilerData from '../../testdata/programCompilerData.json' with {type: 'json'};
import homePageData from '../../testdata/homePageData.json' with {type: 'json'};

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

    testData: async({}, use) => {
        await use({academyData,loginPageData,programCompilerData,homePageData});
    }
});
