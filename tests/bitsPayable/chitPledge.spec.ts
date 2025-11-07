import { Selectors } from "../../selectors";
import { test, expect } from "@playwright/test";
import { CommonPage } from "../../pages/common/common";
import { ChitPledgePage } from "../../pages/bitsPayable/chitPleadge";
import { CustomerInformationPage} from "../../pages/bitsPayable/customerInformation";
import { generatedData } from "../../utils/generatedData";
import { PersonalGuarantorPage } from "../../pages/bitsPayable/personalGuarantor";
import { bitsPayableFlow } from "../../flows/bitsPayable/bitsPayable";
import { SuritiesPage } from "../../pages/bitsPayable/surities";

test.describe('Additional Surities', () => {
    const baseUrl = process.env.BaseUrl;
    let selectors ;
    let customerInformation: CustomerInformationPage;
    let commonpage: CommonPage;
    let personalGuarantor: PersonalGuarantorPage;
    let chitPledgePage: ChitPledgePage;
    let bitsPayableflow: bitsPayableFlow;
    let suritiespage: SuritiesPage;

    test.beforeEach(async ({ page }) => {
        await page.goto(baseUrl!);
        console.log(baseUrl);
        selectors = new Selectors();
        commonpage = new CommonPage(page, selectors);
        suritiespage = new SuritiesPage(page, selectors, commonpage);
        customerInformation = new CustomerInformationPage(page, selectors,commonpage,suritiespage);
        personalGuarantor = new PersonalGuarantorPage(page, selectors, commonpage, customerInformation, suritiespage);
        chitPledgePage = new ChitPledgePage(page, selectors, personalGuarantor, commonpage, customerInformation);
        bitsPayableflow = new bitsPayableFlow(page, selectors, personalGuarantor, customerInformation);
    })
    test('required Documents', async ({ page }) => {
        const bitsPayable = require('../../testData/bitsPayable.json');
        let data = bitsPayable.FT005VVAN13[0];
        await commonpage.loginAs('bpe', 'an');
        await customerInformation.uploadRequiredDocuments(data)
    })
    test('make Adjustment', async ({ page }) => {
        await commonpage.loginAs('bpe', 'an');
        const bitsPayable = require('../../testData/bitsPayable.json');
        let data = bitsPayable.FT005VVAN13[0];
        await customerInformation.makeAdjustmentSurities(data)
    })
    test('Personal Guarkrtor', async ({ page }) => {
        await commonpage.loginAs('bpe', 'an');
        const bitsPayable = require('../../testData/bitsPayable.json');
        let data = bitsPayable.FT005VVAN13[0];
        const rkrdom = generatedData();
        await personalGuarantor.handlePersonalGuarantor(data, rkrdom)
    })
    test('chit pledge', async ({ page }) => {
        await commonpage.loginAs('bpe', 'an');
        const bitsPayable = require('../../testData/bitsPayable.json');
        let data = bitsPayable.FT005VVAN13[0];
        await chitPledgePage.chitPledgeFlow(data)
    })
    test('basic Details', async ({ page }) => {
        await commonpage.loginAs('bpe', 'an');
        const bitsPayable = require('../../testData/bitsPayable.json');
        let data = bitsPayable.FT005VVAN13[0];
        const rkrdom = generatedData();
        await bitsPayableflow.basicDetails(data, rkrdom)
    })

});