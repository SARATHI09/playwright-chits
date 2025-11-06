import { Page } from '@playwright/test';
import { Selectors } from '../../selectors/index.ts';
import { CommonPage } from '../common/common.ts';
export class SuritiesPage {

    constructor(private page: Page, private selectors: Selectors, private commonpage: CommonPage) {
    }

    async subscriberParticularSelection(particulars: any) {
    await this.page.locator(this.selectors.individualSelectors.particular).click();
    await this.page.getByRole('option', { name: particulars }).click();
    }
    async categorySelection() {
        await this.page.locator(this.selectors.individualSelectors.category).click();
        const selectedCategory = await this.page.getByRole('option', { name: "Salaried" }).textContent();
        await this.page.getByRole('option', { name: "Salaried" }).click();
    }
    async subCategorySelection() {
        await this.page.locator(this.selectors.individualSelectors.subCategory).click();
        const selectedSubCategory = await this.commonpage.dropdownSelectionWithCount();
        return selectedSubCategory;
    }
    async panNumberField(panNumber: any) {
        await this.page.locator(this.selectors.individualSelectors.panNumber).fill(panNumber);
    }
    async maritalStatusSelection() {
        await this.page.locator(this.selectors.individualSelectors.maritalStatus).click();
        const selectedMaritalStatus = await this.commonpage.dropdownSelectionWithCount();
        return selectedMaritalStatus;
    }

}





