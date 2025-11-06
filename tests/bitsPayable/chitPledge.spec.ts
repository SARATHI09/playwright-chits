import { Selectors } from "../../selectors";
import { test, expect } from "@playwright/test";
import { CommonPage } from "../../pages/common/common";
import { ChitPledgePage } from "../../pages/bitsPayable/chitPleadge";
import {CustomerInformationFlow} from "../../pages/bitsPayable/customerInformation";
import { generatedData } from "../../utils/generatedData";
import {PersonalGuarantorPage } from "../../pages/bitsPayable/personalGuarantor";
import { bitsPayableFlow } from "../../flows/bitsPayable/bitsPayable";
import { SuritiesPage } from "../../pages/bitsPayable/surities";
import { base } from "@faker-js/faker";
test.describe('Additional Surities', () => {
    const baseUrl = process.env.BaseUrl;
    let customerInformation: CustomerInformationFlow;
    let commonpage: CommonPage;
    let personalGuarantor: PersonalGuarantorPage;
    let chitPledgePage: ChitPledgePage;
    let bitsPayableflow: bitsPayableFlow;
    let suritiesPage: SuritiesPage;
    test.beforeEach(async ({ page }) => {
        await page.goto(baseUrl!);
        console.log(baseUrl);
        commonpage = new CommonPage(page, new Selectors);
        customerInformation = new CustomerInformationFlow(page, new Selectors,personalGuarantor,commonpage);
        personalGuarantor = new PersonalGuarantorPage(page, new Selectors,commonpage,customerInformation,suritiesPage);
        chitPledgePage = new ChitPledgePage(page, new Selectors,personalGuarantor,commonpage,customerInformation);
        bitsPayableflow = new bitsPayableFlow(page,new Selectors,personalGuarantor,customerInformation);
        suritiesPage = new SuritiesPage(page, new Selectors, commonpage);
    })
    test('required Documents', async ({ page }) => {
        const bitsPayable = require('../../testData/bitsPayable.json');
        let data = bitsPayable.FT009DKR35[0];
        await commonpage.loginAs('bpe', 'kr');
        await customerInformation.uploadRequiredDocuments(data)
    })
        test('make Adjustment', async ({ page }) => {
        await commonpage.loginAs('bpe', 'kr');
        const bitsPayable = require('../../testData/bitsPayable.json');
        let data = bitsPayable.FT009DKR35[0];
        await customerInformation.makeAdjustmentSurities(data)
    })
    test('Personal Guarkrtor', async ({ page }) => {
        await commonpage.loginAs('bpe', 'kr');
        const bitsPayable = require('../../testData/bitsPayable.json');
        let data = bitsPayable.FT009DKR35[0];
        const rkrdom = generatedData();
        await personalGuarantor.handlePersonalGuarantor(data, rkrdom)
    })
    test('chit pledge', async ({ page }) => {
        await commonpage.loginAs('bpe', 'kr');
        const bitsPayable = require('../../testData/bitsPayable.json');
        let data = bitsPayable.FT009DKR35[0];
        await chitPledgePage.chitPledgeFlow(data)
    })
    test('basic Details', async ({ page }) => {
        await commonpage.loginAs('bpe', 'kr');
        const bitsPayable = require('../../testData/bitsPayable.json');
        let data = bitsPayable.FT009DKR35[0];
        const rkrdom = generatedData();
        await bitsPayableflow.basicDetails(data,rkrdom)
    })

});