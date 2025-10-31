import { Selectors } from "../../selectors";
import { test, expect } from "@playwright/test";
import { CommonPage } from "../../pages/common/common";
import { ChitPledgePage } from "../../pages/bitsPayable/chitPleadge";
import {CustomerInformationFlow} from "../../pages/bitsPayable/customerInformation";
import { generatedData } from "../../utils/generatedData";
import {PersonalGuarantorPage } from "../../pages/bitsPayable/personalGuarantor";
import { bitsPayableFlow } from "../../flows/bitsPayable/bitsPayable";
test.describe('Additional Surities', () => {

    let customerInformation: CustomerInformationFlow;
    let commonpage: CommonPage;
    let personalGuarantor: PersonalGuarantorPage;
    let chitPledgePage: ChitPledgePage;
    let bitsPayableflow: bitsPayableFlow;
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        commonpage = new CommonPage(page, new Selectors);
        customerInformation = new CustomerInformationFlow(page, new Selectors,personalGuarantor,commonpage);
        personalGuarantor = new PersonalGuarantorPage(page, new Selectors,commonpage,customerInformation);
        chitPledgePage = new ChitPledgePage(page, new Selectors,personalGuarantor,commonpage,customerInformation);
        bitsPayableflow = new bitsPayableFlow(page,new Selectors,personalGuarantor,customerInformation);
    })
    test('required Documents', async ({ page }) => {
        const bitsPayable = require('../../testData/bitsPayable.json');
        let data = bitsPayable.FT014VAN22[0];
        await commonpage.loginAs('bpe', 'an');
        await customerInformation.uploadRequiredDocuments(data)
    })
        test('make Adjustment', async ({ page }) => {
        await commonpage.loginAs('bpe', 'an');
        const bitsPayable = require('../../testData/bitsPayable.json');
        let data = bitsPayable.FT014VAN22[0];
        await customerInformation.makeAdjustmentSurities(data)
    })
    test('Personal Guarantor', async ({ page }) => {
        await commonpage.loginAs('bpe', 'an');
        const bitsPayable = require('../../testData/bitsPayable.json');
        let data = bitsPayable.FT014VAN22[0];
        const random = generatedData();
        await personalGuarantor.handlePersonalGuarantor(data, random)
    })
    test('chit pledge', async ({ page }) => {
        await commonpage.loginAs('bpe', 'an');
        const bitsPayable = require('../../testData/bitsPayable.json');
        let data = bitsPayable.FT014VAN22[0];
        await chitPledgePage.chitPledgeFlow(data)
    })
    test('basic Details', async ({ page }) => {
        await commonpage.loginAs('bpe', 'an');
        const bitsPayable = require('../../testData/bitsPayable.json');
        let data = bitsPayable.FT014VAN22[0];
        const random = generatedData();
        await bitsPayableflow.basicDetails(data,random)
    })

});