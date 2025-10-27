import { Selectors } from "../../selectors";
import { test, expect } from "@playwright/test";
import { CommonPage } from "../../pages/common/common";
import { ChitPledgePage } from "../../pages/bitsPayable/chitPleadge";
import { customerInformationFlow } from "../../pages/bitsPayable/customerInformation";
import { generatedData } from "../../utils/generatedData";  
import { personalGuarantorFlow } from "../../pages/bitsPayable/personalGuarantor";
test.describe('Additional Surities',()=>{

test('required Documents',async({page})=>{
    await page.goto('/');
    const commonpage = new CommonPage(page,new Selectors);
    const customerInformation = new customerInformationFlow(page,new Selectors);
    await commonpage.loginAs('bpe','an');
    const bitsPayable = require('../../testData/bitsPayable.json');
    let data = bitsPayable.LT023SAN09[0];
    await customerInformation.uploadRequiredDocuments(data)
})

test('make Adjustment',async({page})=>{
    await page.goto('/');
    const commonpage = new CommonPage(page,new Selectors);
    const customerInformation = new customerInformationFlow(page,new Selectors);
    await commonpage.loginAs('bpe','an');
    const bitsPayable = require('../../testData/bitsPayable.json');
    let data = bitsPayable.LT023SAN09[0];
    await customerInformation.makeAdjustmentSurities(data)
})
test('Personal Guarantor',async({page})=>{
    await page.goto('/');
    const commonpage = new CommonPage(page,new Selectors);
    const  personalGuarantor = new personalGuarantorFlow(page,new Selectors);
    await commonpage.loginAs('bpe','an');
    const bitsPayable = require('../../testData/bitsPayable.json');
    let data = bitsPayable.LT023SAN09[0];
    const random = generatedData();
    await personalGuarantor.handlePersonalGuarantor(data,random)
})

test('chit pledge',async({page})=>{
    await page.goto('/');
    const commonpage = new CommonPage(page,new Selectors);
    const chitPledgePage = new ChitPledgePage(page,new Selectors);
    await commonpage.loginAs('bpe','an');
    const bitsPayable = require('../../testData/bitsPayable.json');
    let data = bitsPayable.LT023SAN09[0];
    await chitPledgePage.chitPledgeFlow(data)    
})

})