export class HomePage{
    /** @param {import('@playwright/test').Page} page */
    constructor(page){
        this.page = page;  
        this.closeBtn = page.getByRole('button', { name: 'Close' });
        this.academyLink = page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'nAcademy' });
        this.nammaQaLogo = page.getByRole('link', { name: 'NammaQA' });
        this.abhyasaLink = page.getByRole('button', { name: 'Abhyasa ' });
        this.programCompLink = page.getByRole('link', { name: 'Programming Compiler' });
    }


    async navigateToNammaQA(){
        await this.page.goto('https://www.nammaqa.com/');
}

async dismissPopup(){
    await this.closeBtn.click();
}
async navigateToAcademy(){
    await this.academyLink.click();
}

getNammaQaLogo(){
return this.nammaQaLogo;
}

    async verifyNammaQaLogo(){
        await this.nammaQaLogo.waitFor({ state: 'visible' });
    }


async hoverAbhyasaLink(){
    await this.abhyasaLink.hover();
}

async clickProgramCompLink(){
    await this.programCompLink.click();
}
}