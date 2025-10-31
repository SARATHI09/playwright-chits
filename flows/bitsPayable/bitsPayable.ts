import { Page, expect } from "@playwright/test";
import { PersonalGuarantorPage } from "../../pages/bitsPayable/personalGuarantor";
import { CustomerInformationFlow} from "../../pages/bitsPayable/customerInformation";
import { Selectors } from "../../selectors/index";
export class bitsPayableFlow {
    constructor(private page: Page,private selectors :Selectors,private personalGuarantorPage: PersonalGuarantorPage, private customerInformationPage: CustomerInformationFlow) {
}
  async basicDetails(data: any, random: any) {
    await this.customerInformationPage.navigateToSurities(data);
    await this.page.locator(this.selectors.customerInformationSelectors.securityDetails).click();
    const basicDetailsText = await this.page.locator(this.selectors.customerInformationSelectors.basicDetails).isVisible().catch(() => true);
    if (basicDetailsText) {
      await this.page.locator(this.selectors.customerInformationSelectors.tableSecuriyDetails).nth(0).locator(this.selectors.customerInformationSelectors.editimage).click();
      await this.page.waitForLoadState();
      console.log(random)
      await this.personalGuarantorPage.individualMemberGuarantor(random, false, true);
    } else {
      console.log("Basic Details Not Visible");
    }
  }
}