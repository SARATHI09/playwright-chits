import { Page, expect } from "@playwright/test";
import { Selectors } from "../../selectors/index";
import { count } from "console";
import moment from 'moment';
export class customerInformationFlow {
  constructor(private page: Page, private selectors: Selectors) {
    this.selectors.individualSelectors
  }

  async securityDetailsVerification() {
    await this.page.reload();
    await this.page.waitForLoadState();
    await this.page.getByText(this.selectors.suritiesPageSelectors.securityDetails).click();
    const gurantor = await this.page.locator(this.selectors.customerInformationSelectors.guarantorDetails).isVisible().catch(()=>true);
    if (gurantor) {
        const isdeleteVisible = await this.page.locator(this.selectors.customerInformationSelectors.deleteicon).isVisible().catch(()=>true);
        if (isdeleteVisible) {
            const deleteIcons = await this.page.locator(this.selectors.customerInformationSelectors.deleteicon).all();
            for(const deleteIcon of deleteIcons){
                await deleteIcon.click();
             }
        } else{
            console.log("Delete icon is not visible");
        }
    }else {
        console.log("Gurantor Details are not visible");
        }

}
}