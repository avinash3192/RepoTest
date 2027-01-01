export class ProgramCompilerPage {
        /** @param {import('@playwright/test').Page} page */
     constructor(page) {
        this.page = page;
        this.compilerFrame = page.frameLocator("[title='Online Programming Compiler']");
        this.progCompRun = this.compilerFrame.getByRole('button', { name: 'Run' });
    }

    progCompRunButton() {
        return this.progCompRun;
    }
}

