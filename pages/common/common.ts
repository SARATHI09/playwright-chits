import branch from '../../testData/branch.json';
import roles from '../../testData/roles.json';
import { Page } from '@playwright/test';
import { Selectors } from '../../selectors/index';   

export class CommonPage{

    constructor(private page:Page,private selectors:Selectors){
        this.selectors.loginSelectors
    }
    async loginAs(rolekey:string,branchkey?:string){
        let roleObj = roles.roles[rolekey]
        console.log("??",roleObj)
        let branchvar = branchkey?branch.branches[branchkey!]:'';
        let branchObj = branchvar.branchCode;
        console.log("??",branchObj)
        let empId = branchkey ? `${branchObj}${roleObj}` : `${roleObj}`;
        console.log(empId);
        await this.page.getByPlaceholder(this.selectors.loginSelectors.empId).fill(empId);
        await this.page.getByPlaceholder(this.selectors.loginSelectors.password).fill(process.env.Password!);
        await this.page.locator(this.selectors.loginSelectors.loginButton).click();
        await this.page.locator(this.selectors.homePageSelectors.home).click();

    }
    async logOutAs(){
        await this.page.locator(this.selectors.loginSelectors.logOut).click();
        await this.page.getByRole('button', { name: this.selectors.loginSelectors.logOutYes }).click();
    }
}