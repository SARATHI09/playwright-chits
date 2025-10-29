  import { Selectors } from "../../selectors";
import { test, expect } from "@playwright/test";
import { CommonPage } from "../../pages/common/common";
import { ChitPledgePage } from "../../pages/bitsPayable/chitPleadge";
import { customerInformationFlow } from "../../pages/bitsPayable/customerInformation";
import { generatedData } from "../../utils/generatedData";
import { personalGuarantorFlow } from "../../pages/bitsPayable/personalGuarantor";

test.describe('Additional Surities', () => {

    let customerInformation: customerInformationFlow;
    let commonpage: CommonPage;
    let personalGuarantor: personalGuarantorFlow;
    let chitPledgePage: ChitPledgePage;

    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        commonpage = new CommonPage(page, new Selectors);
        customerInformation = new customerInformationFlow(page, new Selectors);
        personalGuarantor = new personalGuarantorFlow(page, new Selectors);
        chitPledgePage = new ChitPledgePage(page, new Selectors);

    })
    test('required Documents', async ({ page }) => {
        // const bitsPayable = require('../../testData/bitsPayable.json');
        // let data = bitsPayable.FT004VVAN21[0];
        // await commonpage.loginAs('bpe', 'an');
        // await customerInformation.uploadRequiredDocuments(data)
    })


});