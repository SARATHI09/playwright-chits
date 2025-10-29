import { Page, expect } from "@playwright/test";
import { Selectors } from "../../selectors/index";
import { personalGuarantorFlow } from "./personalGuarantor";
import { CommonPage } from "../common/common";
import moment from "moment";
export class customerInformationFlow {
  private commonPage;
  private customerInformation;
  private personalGuarantor;
  constructor(private page: Page, private selectors: Selectors) {
    this.selectors.individualSelectors
    this.commonPage = new CommonPage(page, selectors);
    this.customerInformation = new customerInformationFlow(page, selectors);
    this.personalGuarantor = new personalGuarantorFlow(page, selectors)
  }
  async uploadRequiredDocuments(data) {
    await this.navigateToSurities(data);
    const isReAuction = await this.page.getByText(this.selectors.reAuctionSelectors.isReAuctionError).isVisible().catch(() => true);
    if (isReAuction) {
      const errorText = await this.page.locator(this.selectors.reAuctionSelectors.errorTextReAction).textContent();
      console.log("Re-Auction")
      console.log(errorText);
    } else {
      await this.requiredDocuments();
    }
  }
  async makeAdjustmentSurities(data) {
    await this.navigateToSurities(data);
    const isReAuction = await this.page.getByText(this.selectors.reAuctionSelectors.isReAuctionError).isVisible().catch(() => true);
    if (isReAuction) {
      const errorText = await this.page.locator(this.selectors.reAuctionSelectors.errorTextReAction).textContent();
      console.log("Re-Auction")
      console.log(errorText)
    } else {
      await this.makeAdjustment();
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
    const futureLiabilityAmount = await this.page.locator(this.selectors.suritiesPageSelectors.futureLiability).textContent();
    console.log("Future Liability Amount is :", futureLiabilityAmount);
  }
  async securityDetailsVerification(data: any) {
    await this.navigateToSurities(data)
    await this.page.locator(this.selectors.customerInformationSelectors.securityDetails).click();
    const gurantor = await this.page.locator(this.selectors.customerInformationSelectors.guarantorDetails).isVisible().catch(() => true);
    if (gurantor) {
      const isdeleteVisible = await this.page.locator(this.selectors.customerInformationSelectors.deleteicon).isVisible().catch(() => true);
      if (isdeleteVisible) {
        const deleteIcons = await this.page.locator(this.selectors.customerInformationSelectors.deleteicon).all();
        for (const deleteIcon of deleteIcons) {
          await deleteIcon.click();
          await this.page.getByRole('button', { name: this.selectors.loginSelectors.logOutYes }).click();
        }
      } else {
        console.log("Delete icon is not visible");
      }
    } else {
      console.log("Gurantor Details are not visible");
    }
  }
  async requiredDocuments() {
    await this.page.getByRole('button', { name: this.selectors.requiredDocumentsSelectors.requiredDocumentButton }).click();
    await this.commonPage.imageDelete();
    await this.commonPage.uploadDocumentforEmp();
    await this.page.getByRole('button', { name: this.selectors.requiredDocumentsSelectors.submitDocuments }).click();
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
  async basicDetails(data: any, random: any) {
    await this.navigateToSurities(data);
    await this.page.locator(this.selectors.customerInformationSelectors.securityDetails).click();
    const basicDetailsText = await this.page.locator(this.selectors.customerInformationSelectors.basicDetails).isVisible().catch(() => true);
    if (basicDetailsText) {
      await this.page.locator(this.selectors.customerInformationSelectors.tableSecuriyDetails).nth(0).locator(this.selectors.customerInformationSelectors.editimage).click();
      await this.personalGuarantor.individualMemberGuarantor(random, false, true);
    } else {
      console.log("Basic Details Not Visible");
    }
  }

}