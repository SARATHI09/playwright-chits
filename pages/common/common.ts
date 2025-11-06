import branch from '../../testData/branch.json';
import roles from '../../testData/roles.json';
import { Page } from '@playwright/test';
import { Selectors } from '../../selectors/index.ts';
export class CommonPage {

    loginSelectors;
    constructor(private page: Page, private selectors: Selectors) {
        this.loginSelectors = this.selectors.loginSelectors

    }

    async homePageNavigation() {
        await this.page.getByPlaceholder(this.selectors.homePageSelectors.homeSearch).fill(this.selectors.homePageSelectors.inSurities);
    }
    async loginAs(rolekey: string, branchkey?: string) {
        let roleObj = roles.roles[rolekey]
        console.log("??", roleObj)
        let branchvar = branchkey ? branch.branches[branchkey!] : '';
        let branchObj = branchvar.branchCode;
        console.log("??", branchObj)
        let empId = branchkey ? `${branchObj}${roleObj}` : `${roleObj}`;
        console.log(empId);
        await this.page.getByPlaceholder(this.loginSelectors.empId).fill(empId);
        await this.page.getByPlaceholder(this.loginSelectors.password).fill(process.env.Password!);
        await this.page.locator(this.loginSelectors.loginButton).click();
        await this.page.locator(this.selectors.homePageSelectors.home).click();

    }
    async logOutAs() {
        await this.page.locator(this.loginSelectors.logOut).click();
        await this.page.getByRole('button', { name: this.loginSelectors.logOutYes }).click();
    }
    async imageDelete() {
        const isImageDeleteVisible = await this.page.locator(this.selectors.suritiesPageSelectors.imageDelete).isVisible().catch(() => true);
        if (isImageDeleteVisible) {
            const deleteIcons = await this.page.locator(this.selectors.suritiesPageSelectors.imageDelete).all();
            for (const deleteIcon of deleteIcons) {
                await deleteIcon.click();
            }
        } else {
            console.log("Image Delete icon is not visible");
        }
    }
    async uploadDocumentforEmp() {
        const filePath = "fixtures/uploadFile/profile1.png";
        const uploadAll = await this.page.locator(this.selectors.chitPledgeSelectors.fileInput).all();
        for (const upload of uploadAll) {
            await upload.setInputFiles(filePath);
        }
    }
    async uploadAadhaarforSubs() {
        const filePath = "fixtures/uploadFile/kartick suresh adhar.png";
        await this.page.setInputFiles(this.selectors.chitPledgeSelectors.fileInput, filePath);
    }
    async submitButton() {
        await this.page.getByRole('button', { name: this.selectors.loginSelectors.submit }).click();

    }
    async saveAsDraft() {
        await this.page.getByRole('button', { name: this.selectors.loginSelectors.saveDraft }).click();
    }
    async saveandNext() {
        await this.page.getByRole('button', { name: this.selectors.loginSelectors.savenext }).click();
    }
    async yesConfirmButton() {
        await this.page.getByRole('button', { name: this.selectors.loginSelectors.logOutYes }).click({ force: true });
    }
    async saveButton() {
        await this.page.getByRole('button', { name: this.selectors.loginSelectors.save }).click({ delay: 1000 });
    }
    async isVisibleSaveandNextButton() {
        await this.page.getByRole('button', { name: this.selectors.loginSelectors.savenext }).isVisible().catch(() => true);
    }
    async basicPay(basicPay: any) {
        await this.page.locator(this.selectors.suritytypesSelectors.consolidatedPay).first().fill(basicPay.toString());
    }
    async dearanceAllowance(dearnessAllowance: any) {
        await this.page.locator(this.selectors.suritytypesSelectors.consolidatedPay).nth(1).fill(dearnessAllowance.toString());
    }
    async othersDeductions(otherDeduction: any) {
        await this.page.locator(this.selectors.suritytypesSelectors.consolidatedPay).nth(2).fill(otherDeduction.toString());
    }
    async deductions(deduction: any) {
        await this.page.locator(this.selectors.suritytypesSelectors.consolidatedPay).last().fill(deduction.toString());
    }
    async citySelection() {
        await this.page.locator(this.selectors.individualSelectors.city).first().click();
        const cityselected = await this.dropdownSelectionWithCount();
        return cityselected;
    }
    async dropdownSelectionWithLength() {
        const allTextContents = await this.page.getByRole('option').allTextContents();
        const randomText = allTextContents[Math.floor(Math.random() * allTextContents.length)];
        await this.page.getByRole('option', { name: randomText }).click();
        return randomText;
    }
    async dropdownSelectionWithCount() {
        const count = await this.page.getByRole('option').count();
        const randomcount = Math.floor(Math.random() * count);
        const randomtext = await this.page.getByRole('option').nth(randomcount).textContent();
        await this.page.getByRole('option').nth(randomcount).click();
        return randomtext;
    }

}