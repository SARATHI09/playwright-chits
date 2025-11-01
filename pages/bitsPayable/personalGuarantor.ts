
import { Page, expect } from "@playwright/test";
import { Selectors } from "../../selectors/index";
import moment from 'moment';
import { CommonPage } from "../common/common";
import { CustomerInformationFlow } from "./customerInformation";
export class PersonalGuarantorPage {

  constructor(private page: Page, private selectors: Selectors, private commonpage: CommonPage, private customerInformation: CustomerInformationFlow) {
  }
  async handlePersonalGuarantor(data: any, random: any) {
    await this.customerInformation.navigateToSurities(data);
    await this.page.getByRole('button', { name: this.selectors.suritiesPageSelectors.collectDocument }).click();
    const isPgVisible = await this.page.getByRole('dialog').getByText(this.selectors.suritiesPageSelectors.pg).isVisible().catch(() => true);
    if (isPgVisible) {
      await this.page.getByRole('dialog').getByText(this.selectors.suritiesPageSelectors.pg).click();
      await this.individualMemberGuarantor(random, true, true);
    } else {
      await this.page.getByRole('dialog').locator(this.selectors.suritiesPageSelectors.close).click();
      console.log("Personal Guarantor Not Available")
    }
  }
  async individualMemberGuarantor(random: any, Aadhar: boolean, surity: boolean) {
    const { particular, panNumber, mobile, name, address, statePincodeMap, accountNumber, ifscCode } = random;
    await this.page.locator(this.selectors.individualSelectors.particular).click();
    await this.page.getByRole('listbox', { name: particular }).click();
    await this.page.locator(this.selectors.individualSelectors.category).click();
    // const catOptions = await this.page.getByRole('option').allTextContents();
    // const categoryOption = catOptions[Math.floor(Math.random() * catOptions.length)];
    // await this.page.getByRole('option', { name: categoryOption }).click();
    await this.page.getByRole('option', { name: "Salaried" }).click();
    await this.page.locator(this.selectors.individualSelectors.subCategory).click();
    const subOptions = await this.page.getByRole('option').count();
    const subcategoryOption = Math.floor(Math.random() * subOptions);
    const selectSubCategory = await this.page.getByRole('option').nth(subcategoryOption).textContent();
    await this.page.getByRole('option').nth(subcategoryOption).click();
    console.log(selectSubCategory)
    if (Aadhar) {
      await this.commonpage.uploadAadhaarforSubs();
      await this.page.getByRole('button', { name: this.selectors.loginSelectors.submit }).click();

    }
    await this.page.locator(this.selectors.individualSelectors.panNumber).fill(panNumber);
    await this.page.locator(this.selectors.individualSelectors.maritalStatus).click();
    const statusOptions = await this.page.getByRole('option').count();
    const maritalStatusOption = Math.floor(Math.random() * statusOptions);
    const selectMaritalStatus = await this.page.getByRole('option').nth(maritalStatusOption).textContent();
    await this.page.getByRole('option').nth(maritalStatusOption).click();
    const Relation = await this.page.locator(this.selectors.individualSelectors.subscriberRelation)
    const isVisibleRelation = await Relation.isVisible().catch(() => true)
    if (isVisibleRelation) {
      await Relation.click();
      const relationOptions = await this.page.getByRole('option').count();
      const relationStatusOption = Math.floor(Math.random() * relationOptions);
      const selectRelationStatus = await this.page.getByRole('option').nth(relationStatusOption).textContent();
      await this.page.getByRole('option').nth(relationStatusOption).click();
    }

    await this.page.locator(this.selectors.individualSelectors.mobileNumber).fill(mobile);
    await this.checkBoxforWhatsappAdress(mobile);
    await this.page.locator(this.selectors.individualSelectors.communicationAddress).click();
    const addressOptions = await this.page.getByRole('option').allTextContents();
    const selectAddressOptions = addressOptions[Math.floor(Math.random() * (addressOptions.length))];
    await this.page.getByRole('option', { name: selectAddressOptions }).click();
    await this.languagesPreferredSelection();
    await this.page.locator(this.selectors.individualSelectors.name).first().fill(name);
    await this.page.locator(this.selectors.individualSelectors.address).first().fill(address);
    await this.page.locator(this.selectors.individualSelectors.state).first().click();
    const selectedState = await this.page.getByRole('option', { name: "Tamil Nadu" }).textContent();
    await this.page.getByRole('option', { name: "Tamil Nadu" }).click();
    // const stateCount = await this.page.getByRole('option').count();
    // const stateOption = Math.floor(Math.random()*stateCount);
    // const selectedState = await this.page.getByRole('option').nth(stateOption).textContent();
    // await this.page.getByRole('option').nth(stateOption).click();
    await this.page.locator(this.selectors.individualSelectors.city).first().click();
    const allCity = await this.page.getByRole('option').count();
    const selectCity = Math.floor(Math.random() * allCity);
    const cityselected = await this.page.getByRole('option').nth(selectCity).textContent();
    await this.page.getByRole('option').nth(selectCity).click();
    const state = selectedState ? selectedState.trim() : '';
    const pincode = statePincodeMap[state];
    await this.page.locator(this.selectors.individualSelectors.pinCode).first().fill(pincode);
    const isVisibleBankDetails = await this.page.getByText(this.selectors.homePageSelectors.bankDetails).isVisible().catch(() => true);
    if (isVisibleBankDetails) {
      await this.page.locator(this.selectors.homePageSelectors.accountNumber).fill(accountNumber);
      await this.page.locator(this.selectors.homePageSelectors.confirmAccountNumber).fill(accountNumber);
      await this.page.locator(this.selectors.homePageSelectors.ifscCode).fill(ifscCode);
    }
    await this.checkBoxSelectionforPresentAddress();
    await this.page.getByRole('button', { name: this.selectors.loginSelectors.saveDraft }).click();
    await this.page.getByRole('button', { name: this.selectors.loginSelectors.savenext }).click();
    if (surity) {
      await this.surityTypes(random);
    }
  }
  async surityTypes(random: any) {
    const isVisibleaddsourceincome = await this.page.locator(this.selectors.individualSelectors.addSourceofIncome).isVisible().catch(() => true);
    console.log(isVisibleaddsourceincome)
    if (isVisibleaddsourceincome) {
      await this.page.locator(this.selectors.individualSelectors.addSourceofIncome).click();
      const isEmployementDetails = await this.page.getByText(this.selectors.suritytypesSelectors.employementDetailsText).isVisible().catch(() => true);
      if (isEmployementDetails) {
        await this.EmployeementDetails(random);
      }
    } else {
      console.log("No Add Source of Income Button")
      await this.page.getByRole('button', { name: this.selectors.individualSelectors.addSecurity }).click();
      const isSourceIncomeVisible = await this.page.getByRole('dialog').getByText(this.selectors.suritytypesSelectors.sourceIncomeText).isVisible().catch(() => true);
      if (isSourceIncomeVisible) {
        await this.page.getByRole('dialog').getByText(this.selectors.suritytypesSelectors.sourceIncomeText).click();
        await this.page.locator(this.selectors.suritytypesSelectors.closeicon).click();
        const isaddsourceincome = await this.page.getByText(this.selectors.suritytypesSelectors.addSourceofIncome).isVisible().catch(() => true);
        if (isaddsourceincome) {
          await this.page.getByText(this.selectors.suritytypesSelectors.addSourceofIncome).click();
          const isEmployementDetails = await this.page.getByText(this.selectors.suritytypesSelectors.employementDetailsText).isVisible().catch(() => true);
          if (isEmployementDetails) {
            await this.EmployeementDetails(random);
          } else {
            console.log("not employeement")
          }
        } else if (isaddsourceincome) {
          console.log("isaddsourceincome notVisible")
        }
      } else {
        console.log("SourceIncome is Not Available")
        const isPropertyEvidenceVisible = await this.page.getByRole('dialog').getByText(this.selectors.suritytypesSelectors.propertyText).isVisible().catch(() => true);
        if (isPropertyEvidenceVisible) {
          console.log("Property Evidence is Availabe")
        } else {
          console.log("Property Evidence is Not Available")
        }
      }
    }

  }
  async EmployeementDetails(random: any) {
    const { randomRadio, phoneStart, statePincodeMap, address, basicPay, deduction, dearnessAllowance, otherDeduction, name } = random;

    await this.page.locator(this.selectors.suritytypesSelectors.organisationNature).click();
    const jobNature = await this.page.getByRole('option').allTextContents();
    const randomJobNature = jobNature[Math.floor(Math.random() * jobNature.length)];
    await this.page.getByRole('option', { name: randomJobNature }).click();
    await this.page.getByRole('radio', { name: randomRadio }).click();
    await this.page.locator(this.selectors.suritytypesSelectors.curEmpPerYear).fill(phoneStart);
    await this.page.locator(this.selectors.suritytypesSelectors.curEmpPerMonth).fill(phoneStart);
    if (randomRadio === 'Yes') {
      console.log(phoneStart)
      await this.page.locator(this.selectors.suritytypesSelectors.contractPeriod).fill(phoneStart);
    }
    await this.page.locator(this.selectors.suritytypesSelectors.designation).click();
    const designCount = await this.page.getByRole('option').count();
    const designOption = Math.floor(Math.random() * designCount);
    const selecteddesign = await this.page.getByRole('option').nth(designOption).textContent();
    await this.page.getByRole('option').nth(designOption).click();
    if (selecteddesign?.trim() === "Others") {
      const isvisibleOtherDesignation = await this.page.locator(this.selectors.suritytypesSelectors.otherDesignation).isVisible().catch(() => true);
      if (isvisibleOtherDesignation) {
        await this.page.locator(this.selectors.suritytypesSelectors.otherDesignation).fill(name);
      }
    }
    const today = moment();
    const fiveYearslater = today.add(5, 'years').format('DD MMM YYYY');
    const retiredCal = await this.page.locator(this.selectors.suritytypesSelectors.retirementCal);

    await retiredCal.click({ force: true });
    await retiredCal.fill('');
    await retiredCal.type(fiveYearslater, { delay: 100 });
    await retiredCal.press("Tab");
    await this.page.locator(this.selectors.individualSelectors.address).first().fill(address);
    await this.page.locator(this.selectors.individualSelectors.state).first().click();
    const selectedState = await this.page.getByRole('option', { name: "Tamil Nadu" }).textContent();
    await this.page.getByRole('option', { name: "Tamil Nadu" }).click();
    // const stateCount = await this.page.getByRole('option').count();
    // const stateOption = Math.floor(Math.random()*stateCount);
    // const selectedState = await this.page.getByRole('option').nth(stateOption).textContent();
    // await this.page.getByRole('option').nth(stateOption).click();
    await this.page.locator(this.selectors.individualSelectors.city).first().click();
    const allCity = await this.page.getByRole('option').count();
    const selectCity = Math.floor(Math.random() * allCity);
    const cityselected = await this.page.getByRole('option').nth(selectCity).textContent();
    await this.page.getByRole('option').nth(selectCity).click();
    const state = selectedState ? selectedState.trim() : '';
    const pincode = statePincodeMap[state];
    await this.page.locator(this.selectors.individualSelectors.pinCode).first().fill(pincode);
    const commonPay = await this.page.locator(this.selectors.suritytypesSelectors.consolidatedPay)
    if (randomRadio === 'Yes') {
      await commonPay.first().fill(basicPay.toString());
    } else {
      await commonPay.first().fill(basicPay.toString());
      await commonPay.nth(1).fill(dearnessAllowance.toString());
      await commonPay.nth(2).fill(otherDeduction.toString());
      await commonPay.last().fill(deduction.toString());
    }
    await this.commonpage.saveAsDraft();
    await this.commonpage.saveandNext();
    await this.commonpage.uploadDocumentforEmp();
    // await this.page.getByText(this.selectors.suritytypesSelectors.documents).click();
    await this.commonpage.saveButton();
    await this.page.waitForLoadState();
    await this.commonpage.yesConfirmButton();
    const isvisiblesave = await this.page.getByRole('button', { name: this.selectors.loginSelectors.savenext }).isVisible().catch(() => true);
    if (isvisiblesave) {
      await this.commonpage.saveandNext();
      await this.commonpage.uploadDocumentforEmp();
      await this.commonpage.saveandNext();
      await this.commonpage.yesConfirmButton();
    }
  }









  //fields
  async checkBoxSelectionforPresentAddress() {
    const checkbox = this.page.locator(this.selectors.individualSelectors.checkPermenentAddress);
    const isChecked = await checkbox.locator(this.selectors.individualSelectors.checkbox).count();
    console.log("Permanent Address checkbox checked icon count:", isChecked);
    if (isChecked > 0) {
      console.log("Permanent Address is already selected, not clicking.");
    } else {
      console.log("Permanent Address is NOT selected, clicking checkbox.");
      await checkbox.click({ force: true });
      console.log("Checkbox clicked successfully.");
    }
  }
  async checkBoxforWhatsappAdress(value: any) {
    const checkbox = await this.page.locator(this.selectors.individualSelectors.checkwhatsappNumber);
    const ischeckedWhatsappNumber = await checkbox.locator(this.selectors.individualSelectors.checkbox).count();
    console.log(ischeckedWhatsappNumber);
    if (ischeckedWhatsappNumber > 0) {
      console.log("WhatsApp number is already selected, not clicking.");
    } else {
      console.log("WhatsApp number is NOT selected, clicking checkbox.");
      await checkbox.click();
    }
    // expect(this.page.locator(this.selectors.individualSelectors.whatsappNumber)).toHaveValue(value);
  }
  async languagesPreferredSelection() {
    await this.page.locator(this.selectors.individualSelectors.languagePreferred).click();
    const languageOptions = await this.page.getByRole('option').allTextContents();
    const multipleLanguage = languageOptions.sort(() => 0.5 - Math.random()).slice(0, 2);
    console.log(multipleLanguage)
    for (const selectLanguage of multipleLanguage) {
      await this.page.getByRole('option', { name: selectLanguage }).click();
    }
  }


}

