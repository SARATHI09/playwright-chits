import { Selectors } from "../../selectors";
import { test, expect } from "@playwright/test";
import { CommonPage } from "../../pages/common/common";
import { ChitPledgePage } from "../../pages/bitsPayable/chitPleadge";
import { generatedData } from "../../utils/generatedData";  
test.describe('Additional Surities',()=>{

test('chit pledge',async({page})=>{
    await page.goto('/');
    const commonpage = new CommonPage(page,new Selectors);
    const chitPledgePage = new ChitPledgePage(page,new Selectors);
    await commonpage.loginAs('bpe','an');
    const bitsPayable = require('../../testData/bitsPayable.json');
    let data = bitsPayable.LT023SAN09[0];
    const random = generatedData();
    await chitPledgePage.chitPledgeFlow(data,random)    
})

})