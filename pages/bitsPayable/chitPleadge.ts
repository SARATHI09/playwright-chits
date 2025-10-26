import { Page, expect } from "@playwright/test";
import { Selectors } from "../../selectors/index";
import { personalGuarantorFlow } from "../bitsPayable/personalGuarantor";
import { customerInformationFlow } from "./customerInformation";
export class ChitPledgePage {
  private personalguarantor;
  private customerInformation;
  constructor(private page: Page, private selectors: Selectors) {
    this.selectors.loginSelectors
    this.selectors.homePageSelectors
    this.personalguarantor = new personalGuarantorFlow(page,selectors)
    this.customerInformation = new customerInformationFlow(page,selectors)
  }
  async chitPledgeFlow(data,random) {
    await this.navigateToSurities(data);
    await this.customerInformation.securityDetailsVerification();
    const isReAuction = await this.page.getByText(this.selectors.reAuctionSelectors.isReAuctionError).isVisible().catch(() => true);
    if (isReAuction) {
      const errorText = await this.page.locator(this.selectors.reAuctionSelectors.errorTextReAction).textContent();
      console.log("Re-Auction")
      console.log(errorText)
    } else {
      await this.makeAdjustment();

      await this.personalguarantor.handlePersonalGuarantor(random);
      // await this.handleChitPledge({ selectNoRadio: Math.random() > 0.5 });
    }
  }

  async navigateToSurities(data: any) {
    const { id, chitRef } = data;
    await this.page.getByPlaceholder(this.selectors.homePageSelectors.homeSearch).fill(this.selectors.homePageSelectors.inSurities);
    await this.page.locator(this.selectors.homePageSelectors.surities).click();
    const search = await this.page.locator(this.selectors.homePageSelectors.search);
    await search.fill(chitRef);
    await search.press('Enter');
    await this.page.locator(this.selectors.homePageSelectors.cardBody).first().click();

  }
  async handleChitPledge(optionType: { selectNoRadio: boolean }) {
    await this.page.getByRole('button', { name: this.selectors.suritiesPageSelectors.collectDocument }).click();
    await this.page.getByRole('dialog').getByText(this.selectors.suritiesPageSelectors.chitPledge).click();
    if (optionType?.selectNoRadio) {
      await this.page.getByRole('radio', { name: this.selectors.chitPledgeSelectors.selfChit }).check();
      console.log("Self Chit Selected");
    } else {
      await this.page.getByRole('radio', { name: this.selectors.chitPledgeSelectors.thirdPartyChit }).check();
      console.log("Third Party Chit Selected");
    }
    const errorLocator = this.page.locator(this.selectors.chitPledgeSelectors.errorMessageChitPledge);
    const dropdownLocator = this.page.locator(this.selectors.chitPledgeSelectors.chitDropdown);
    const isErrorVisible = await errorLocator.isVisible().catch(() => true);
    const isDropdownEnabled = await dropdownLocator.isEnabled().catch(() => true);
    if (isErrorVisible) {
      console.log('Chit pledge not available');
    } else if (isDropdownEnabled) {
      await dropdownLocator.click();
      const chitRefs = await this.page.getByRole('option').allTextContents();
      console.log(`chit list:`, chitRefs);
      for (const chitRef of chitRefs) {
        await this.page.getByRole('option', { name: chitRef }).click();
        console.log(`Trying chit ref: ${chitRef}`);
        await this.page.waitForTimeout(1000);
        const isPledgedApproval = await this.page.getByText(this.selectors.chitPledgeSelectors.ispleadgeApproval).isVisible().catch(() => true);
        const isAlreadyPledged = await this.page
          .getByText(this.selectors.chitPledgeSelectors.alreadyPledgedError)
          .isVisible()
          .catch(() => true);

        if (isAlreadyPledged) {
          console.log(`${chitRef} is already pledged, trying next one...`);
          continue;
        } else if (isPledgedApproval) {
          console.log(`${chitRef} cannot be pledged due to net investment amount, Is On Approval`);
          await dropdownLocator.click();
          continue;
        } else {
          console.log(` Successfully selected chit ref: ${chitRef}`);
          const filePath = "fixtures/uploadFile/image.png";
          console.log("??", filePath)
          await this.page.setInputFiles(this.selectors.chitPledgeSelectors.fileInput, filePath);
          await this.page.locator(this.selectors.loginSelectors.button).getByText(this.selectors.chitPledgeSelectors.generatePDF).click();
          await this.page.locator(this.selectors.loginSelectors.button).getByText(this.selectors.loginSelectors.save).click();
          await this.page.getByRole('button', { name: this.selectors.loginSelectors.logOutYes }).click();
          return chitRef;

        }
      }
    }
  }

  async makeAdjustment() {
    const isAdjustmentVisible = await this.page.getByText(this.selectors.makeAdjustmentSelectors.isAdjustmentError).isVisible().catch(() => true);
    if (isAdjustmentVisible) {
      await this.page.getByRole('button', { name: this.selectors.makeAdjustmentSelectors.makeAdjustmentButton }).click();
      const isAttachmentVisible = await this.page.locator(this.selectors.makeAdjustmentSelectors.attachDocument).isVisible().catch(() => true);
      if (isAttachmentVisible) {
        const filePath = "fixtures/uploadFile/image.png";
        console.log("??", filePath)
        await this.page.setInputFiles(this.selectors.chitPledgeSelectors.fileInput, filePath);
      } else {
        console.log("Attachment Not Available . Because Unavailable of Other Chits")
      }
        await this.page.locator(this.selectors.loginSelectors.button).getByText(this.selectors.loginSelectors.submit).click();
        await this.page.getByRole('button', { name: this.selectors.loginSelectors.logOutYes }).click();

    } else {
      console.log("Make Adjustment Already Done");
    }
  }
 
}
