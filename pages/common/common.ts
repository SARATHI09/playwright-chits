import branch from '../../testData/branch.json';
import roles from '../../testData/roles.json';
import { Page } from '@playwright/test';
import { Selectors } from '../../selectors/index.ts';
import moment from 'moment';
export class CommonPage {

    loginSelectors;
    constructor(private page: Page, private selectors: Selectors) {
        this.loginSelectors = this.selectors.loginSelectors

    }

    async homePageNavigation() {
        await this.page.getByPlaceholder(this.selectors.homePageSelectors.homeSearch).fill(this.selectors.homePageSelectors.inSurities);
    }
    async loginAs(rolekey: string, branchkey?: string) {
        let roleObj = roles.roles[rolekey]
        console.log("??", roleObj)
        let branchvar = branchkey ? branch.branches[branchkey!] : '';
        let branchObj = branchvar.branchCode;
        console.log("??", branchObj)
        let empId = branchkey ? `${branchObj}${roleObj}` : `${roleObj}`;
        console.log(empId);
        await this.page.getByPlaceholder(this.loginSelectors.empId).fill(empId);
        await this.page.getByPlaceholder(this.loginSelectors.password).fill(process.env.Password!);
        await this.page.locator(this.loginSelectors.loginButton).click();
        await this.page.locator(this.selectors.homePageSelectors.home).click();

    }
    async logOutAs() {
        await this.page.locator(this.loginSelectors.logOut).click();
        await this.page.getByRole('button', { name: this.loginSelectors.logOutYes }).click();
    }
    async imageDelete() {
        const isImageDeleteVisible = await this.page.locator(this.selectors.suritiesPageSelectors.imageDelete).isVisible().catch(() => true);
        if (isImageDeleteVisible) {
            const deleteIcons = await this.page.locator(this.selectors.suritiesPageSelectors.imageDelete).all();
            for (const deleteIcon of deleteIcons) {
                await deleteIcon.click();
            }
        } else {
            console.log("Image Delete icon is not visible");
        }
    }
    async uploadDocumentforEmp() {
        const filePath = "fixtures/uploadFile/profile1.png";
        const uploadAll = await this.page.locator(this.selectors.chitPledgeSelectors.fileInput).all();
        for (const upload of uploadAll) {
            await upload.setInputFiles(filePath);
        }
    }
    async uploadAadhaarforSubs() {
        const filePath = "fixtures/uploadFile/kartick suresh adhar.png";
        await this.page.setInputFiles(this.selectors.chitPledgeSelectors.fileInput, filePath);
    }
    async submitButton() {
        await this.page.getByRole('button', { name: this.selectors.loginSelectors.submit }).click();

    }
    async saveAsDraft() {
        await this.page.getByRole('button', { name: this.selectors.loginSelectors.saveDraft }).click();
    }
    async saveandNext() {
        await this.page.getByRole('button', { name: this.selectors.loginSelectors.savenext }).click();
    }
    async yesConfirmButton() {
        await this.page.getByRole('button', { name: this.selectors.loginSelectors.logOutYes }).click({ force: true });
    }
    async saveButton() {
        await this.page.getByRole('button', { name: this.selectors.loginSelectors.save }).click({ delay: 1000 });
    }
    async isVisibleSaveandNextButton() {
        await this.page.getByRole('button', { name: this.selectors.loginSelectors.savenext }).isVisible().catch(() => true);
    }
    async basicPay(basicPay: any) {
        await this.page.locator(this.selectors.suritytypesSelectors.consolidatedPay).first().fill(basicPay.toString());
    }
    async dearanceAllowance(dearnessAllowance: any) {
        await this.page.locator(this.selectors.suritytypesSelectors.consolidatedPay).nth(1).fill(dearnessAllowance.toString());
    }
    async othersDeductions(otherDeduction: any) {
        await this.page.locator(this.selectors.suritytypesSelectors.consolidatedPay).nth(2).fill(otherDeduction.toString());
    }
    async deductions(deduction: any) {
        await this.page.locator(this.selectors.suritytypesSelectors.consolidatedPay).last().fill(deduction.toString());
    }
    async citySelection() {
        await this.page.locator(this.selectors.individualSelectors.city).first().click();
        const cityselected = await this.dropdownSelectionWithCount();
        return cityselected;
    }
    async dropdownSelectionWithLength() {
        const allTextContents = await this.page.getByRole('option').allTextContents();
        const randomText = allTextContents[Math.floor(Math.random() * allTextContents.length)];
        await this.page.getByRole('option', { name: randomText }).click();
        return randomText;
    }
    async dropdownSelectionWithCount() {
        const count = await this.page.getByRole('option').count();
        const randomcount = Math.floor(Math.random() * count);
        const randomtext = await this.page.getByRole('option').nth(randomcount).textContent();
        await this.page.getByRole('option').nth(randomcount).click();
        return randomtext;
    }
    async subscriberParticularSelection(particulars) {
        await this.page.locator(this.selectors.individualSelectors.particular).click();
        await this.page.getByRole('option', { name: particulars }).click();
        return particulars;
    }
    async categorySelection() {
        await this.page.locator(this.selectors.individualSelectors.category).click();
        const selectedCategory = await this.page.getByRole('option', { name: "Salaried" }).textContent();
        await this.page.getByRole('option', { name: "Salaried" }).click();
        return selectedCategory;
    }
    async subCategorySelection() {
        await this.page.locator(this.selectors.individualSelectors.subCategory).click();
        const selectedSubCategory = await this.dropdownSelectionWithCount();
        return selectedSubCategory;
    }
    async panNumberField(panNumber: any) {
        await this.page.locator(this.selectors.individualSelectors.panNumber).fill(panNumber);
        return panNumber;
    }
    async maritalStatusSelection() {
        await this.page.locator(this.selectors.individualSelectors.maritalStatus).click();
        const selectedMaritalStatus = await this.dropdownSelectionWithCount();
        return selectedMaritalStatus;
    }
    async nameField(name: any) {
        await this.page.locator(this.selectors.individualSelectors.name).first().fill(name);
        return name;
    }
    async addressField(address: any) {
        await this.page.locator(this.selectors.individualSelectors.address).first().fill(address);
        return address;
    }
    async bankDetailsVerification(accountNumber: any, ifscCode: any) {
        await this.page.locator(this.selectors.homePageSelectors.accountNumber).fill(accountNumber);
        await this.page.locator(this.selectors.homePageSelectors.confirmAccountNumber).fill(accountNumber);
        await this.page.locator(this.selectors.homePageSelectors.ifscCode).fill(ifscCode);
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
    async mobileNumberField(mobile: any) {
        await this.page.locator(this.selectors.individualSelectors.mobileNumber).fill(mobile);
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
        const organisationNature = await this.dropdownSelectionWithLength();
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

    async communicationAddressDropDown() {
        await this.page.locator(this.selectors.individualSelectors.communicationAddress).click();
        const addressOptions = await this.dropdownSelectionWithLength();
        return addressOptions;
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
        const designCount = await this.dropdownSelectionWithCount();
        return designCount;
    }
    async othersDesignationField(name: any) {
        await this.page.locator(this.selectors.suritytypesSelectors.otherDesignation).fill(name);
    }

}