import { Selectors } from "../../selectors";
import { test, expect } from "@playwright/test";
import { CommonPage } from "../../pages/common/common";
import { ChitPledgePage } from "../../pages/bitsPayable/chitPleadge";
import { customerInformationFlow } from "../../pages/bitsPayable/customerInformation";
import { generatedData } from "../../utils/generatedData";
import { personalGuarantorFlow } from "../../pages/bitsPayable/personalGuarantor";
import moment from "moment";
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
        const bitsPayable = require('../../testData/bitsPayable.json');
        let data = bitsPayable.FT004VVAN21[0];
        await commonpage.loginAs('bpe', 'an');
        await customerInformation.uploadRequiredDocuments(data)
    })
    test('make Adjustment', async ({ page }) => {
        await commonpage.loginAs('bpe', 'an');
        const bitsPayable = require('../../testData/bitsPayable.json');
        let data = bitsPayable.FT004VVAN21[0];
        await customerInformation.makeAdjustmentSurities(data)
    })
    test('Personal Guarantor', async ({ page }) => {
        await commonpage.loginAs('bpe', 'an');
        const bitsPayable = require('../../testData/bitsPayable.json');
        let data = bitsPayable.FT004VVAN21[0];
        const random = generatedData();
        await personalGuarantor.handlePersonalGuarantor(data, random)
    })
    test('Subscriber Basic Details', async ({ page }) => {
        await commonpage.loginAs('bpe', 'an');
        const bitsPayable = require('../../testData/bitsPayable.json');
        let data = bitsPayable.FT004VVAN21[0];
        const random = generatedData();
        await customerInformation.basicDetails(data,random)
    })
    test('chit pledge', async ({ page }) => {
        await commonpage.loginAs('bpe', 'an');
        const bitsPayable = require('../../testData/bitsPayable.json');
        let data = bitsPayable.FT004VVAN21[0];
        await chitPledgePage.chitPledgeFlow(data)
    })
    test('Delete the Added Guarantor', async ({ page }) => {
        await commonpage.loginAs('bpe', 'an');
        const bitsPayable = require('../../testData/bitsPayable.json');
        let data = bitsPayable.FT004VVAN21[0];
        await customerInformation.securityDetailsVerification(data)
    })

})