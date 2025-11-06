
import { Page, expect } from "@playwright/test";
import { Selectors } from "../../selectors/index";
import moment from 'moment';
import { CommonPage } from "../common/common";
import { CustomerInformationFlow } from "./customerInformation";
import { SuritiesPage } from "./surities";
export class PersonalGuarantorPage {

  constructor(private page: Page, private selectors: Selectors, private commonpage: CommonPage, private customerInformation: CustomerInformationFlow, private suritiesPage: SuritiesPage) {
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
    const { particulars, panNumber, mobile, name, address, statePincodeMap, accountNumber, ifscCode } = random;
    console.log(particulars);
    
    await this.suritiesPage.subscriberParticularSelection(random);
    await this.suritiesPage.categorySelection();
    const selectSubCategory = await this.suritiesPage.subCategorySelection();
    console.log(selectSubCategory)
    if (Aadhar) {
      await this.commonpage.uploadAadhaarforSubs();
      await this.commonpage.submitButton();
    }
    await this.suritiesPage.panNumberField(panNumber);
    const maritalStatus = await this.suritiesPage.maritalStatusSelection();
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
    const isVisibleaddsourceincome = await this.page.getByText(this.selectors.suritytypesSelectors.addSourceofIncome).isVisible().catch(() => true);
    console.log(isVisibleaddsourceincome)
    if (isVisibleaddsourceincome) {
      await this.page.getByText(this.selectors.suritytypesSelectors.addSourceofIncome).click();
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

    await this.natureOfOrganization();
    await this.currentEmpPerMonth(phoneStart);
    await this.currentEmpperYear(phoneStart);
    await this.radioContractBasedEmployee(randomRadio, phoneStart);
    const selecteddesign = await this.designationDropdownSelection();
    if (selecteddesign?.trim() === "Others") {
      const isvisibleOtherDesignation = await this.page.locator(this.selectors.suritytypesSelectors.otherDesignation).isVisible().catch(() => true);
      if (isvisibleOtherDesignation) {
        const otherDesignation = await this.othersDesignationField(name);

      }
    }
    const fiveYearslater = await this.fiveYearsLaterDate();
    await this.addressField(address);
    const selectState = await this.stateSelection();
    await this.stateBasedPincode(selectState, statePincodeMap);
    const selectedCity = await this.commonpage.citySelection();
    if (randomRadio === 'Yes') {
      await this.commonpage.basicPay(basicPay);
    } else {
      await this.commonpage.basicPay(basicPay);
      await this.commonpage.dearanceAllowance(dearnessAllowance);
      await this.commonpage.othersDeductions(otherDeduction);
      await this.commonpage.deductions(deduction);
    }
    await this.commonpage.saveAsDraft();
    await this.commonpage.saveandNext();
    await this.commonpage.uploadDocumentforEmp();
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
  async fiveYearsLaterDate() {
    const today = moment();
    const fiveYearslater = today.add(5, 'years').format('DD MMM YYYY');
    const retiredCal = await this.page.locator(this.selectors.suritytypesSelectors.retirementCal);
    await retiredCal.click({ force: true });
    await retiredCal.fill('');
    await retiredCal.type(fiveYearslater, { delay: 100 });
    await retiredCal.press("Tab");
    return fiveYearslater;
  }
  async natureOfOrganization() {
    await this.page.locator(this.selectors.suritytypesSelectors.organisationNature).click();
    const organisationNature = await this.commonpage.dropdownSelectionWithLength();
    console.log("Organisation Nature Selected:", organisationNature);
  }
  async currentEmpPerMonth(phoneStart: any) {
    await this.page.locator(this.selectors.suritytypesSelectors.curEmpPerYear).fill(phoneStart);
  }
  async currentEmpperYear(phoneStart: any) {
    await this.page.locator(this.selectors.suritytypesSelectors.curEmpPerMonth).fill(phoneStart);

  }
  async radioContractBasedEmployee(randomRadio: any, phoneStart: any) {
    await this.page.getByRole('radio', { name: randomRadio }).click();
    if (randomRadio === 'Yes') {
      console.log(phoneStart)
      await this.page.locator(this.selectors.suritytypesSelectors.contractPeriod).fill(phoneStart);
    }
  }
  async addressField(address: any) {
    await this.page.locator(this.selectors.individualSelectors.address).first().fill(address);
  }
  async stateSelection() {
    await this.page.locator(this.selectors.individualSelectors.state).first().click();
    const selectedState = await this.page.getByRole('option', { name: "Tamil Nadu" }).textContent();
    await this.page.getByRole('option', { name: "Tamil Nadu" }).click();
    // const stateCount = await this.page.getByRole('option').count();
    // const stateOption = Math.floor(Math.random()*stateCount);
    // const selectedState = await this.page.getByRole('option').nth(stateOption).textContent();
    // await this.page.getByRole('option').nth(stateOption).click();
    return selectedState;
  }
  async stateBasedPincode(selectedState: any, statePincodeMap: any) {
    const state = selectedState ? selectedState.trim() : '';
    const pincode = statePincodeMap[state];
    await this.page.locator(this.selectors.individualSelectors.pinCode).first().fill(pincode);
  }
  async designationDropdownSelection() {
    await this.page.locator(this.selectors.suritytypesSelectors.designation).click();
    const designCount = await this.commonpage.dropdownSelectionWithCount();
    return designCount;
  }
  async othersDesignationField(name: any) {
    await this.page.locator(this.selectors.suritytypesSelectors.otherDesignation).fill(name);

  }

}

