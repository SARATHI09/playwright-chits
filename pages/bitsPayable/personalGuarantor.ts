
import { Page, expect } from "@playwright/test";
import { Selectors } from "../../selectors/index";
import moment from 'moment';
import { CommonPage } from "../common/common";
import { CustomerInformationPage } from "./customerInformation";
import { SuritiesPage } from "../bitsPayable/surities";
export class PersonalGuarantorPage {

  constructor(private page: Page, private selectors: Selectors, private commonpage: CommonPage, private customerInformation: CustomerInformationPage, private suritiespage: SuritiesPage) {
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
    await this.commonpage.subscriberParticularSelection(particulars);
    await this.commonpage.categorySelection();
    const selectSubCategory = await this.commonpage.subCategorySelection();
    console.log(selectSubCategory)
    if (Aadhar) {
      await this.commonpage.uploadAadhaarforSubs();
      await this.commonpage.submitButton();
    }
    await this.commonpage.panNumberField(panNumber);
    const maritalStatus = await this.commonpage.maritalStatusSelection();
    const Relation = await this.page.locator(this.selectors.individualSelectors.subscriberRelation)
    const isVisibleRelation = await Relation.isVisible().catch(() => true)
    if (isVisibleRelation) {
      await Relation.click();
      const relationOptions = await this.commonpage.dropdownSelectionWithCount();
    }
    await this.commonpage.mobileNumberField(mobile);
    await this.commonpage.checkBoxforWhatsappAdress(mobile);
    await this.commonpage.communicationAddressDropDown();
    await this.commonpage.languagesPreferredSelection();
    await this.commonpage.nameField(name);
    await this.commonpage.addressField(address);
    const selectState = await this.commonpage.stateSelection();
    await this.commonpage.stateBasedPincode(selectState, statePincodeMap);
    const selectedCity = await this.commonpage.citySelection();
    const isVisibleBankDetails = await this.page.getByText(this.selectors.homePageSelectors.bankDetails).isVisible().catch(() => true);
    if (isVisibleBankDetails) {
      await this.commonpage.bankDetailsVerification(accountNumber, ifscCode);
    }
    await this.commonpage.checkBoxSelectionforPresentAddress();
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

    await this.commonpage.natureOfOrganization();
    await this.commonpage.currentEmpPerMonth(phoneStart);
    await this.commonpage.currentEmpperYear(phoneStart);
    await this.commonpage.radioContractBasedEmployee(randomRadio, phoneStart);
    const selecteddesign = await this.commonpage.designationDropdownSelection();
    if (selecteddesign?.trim() === "Others") {
      const isvisibleOtherDesignation = await this.page.locator(this.selectors.suritytypesSelectors.otherDesignation).isVisible().catch(() => true);
      if (isvisibleOtherDesignation) {
        const otherDesignation = await this.commonpage.othersDesignationField(name);
      }
    }
    const fiveYearslater = await this.commonpage.fiveYearsLaterDate();
    await this.commonpage.addressField(address);
    const selectState = await this.commonpage.stateSelection();
    await this.commonpage.stateBasedPincode(selectState, statePincodeMap);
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






}

