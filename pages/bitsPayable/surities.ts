import { Page } from '@playwright/test';
import { Selectors } from '../../selectors/index.ts';
import { CommonPage } from '../common/common.ts';

export class SuritiesPage {

    constructor(private page: Page, private selectors: Selectors, private commonpage: CommonPage) {
    }
    async requiredDocumentButtom() {
        await this.page.getByRole('button', { name: this.selectors.requiredDocumentsSelectors.requiredDocumentButton }).click();
    }


}





