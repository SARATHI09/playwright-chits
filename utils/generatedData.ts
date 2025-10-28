import { faker } from '@faker-js/faker';
import * as fs from "fs";
import * as path from "path";


export function writeJSON(filePath: string, data: any) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}


export function generatedData() {
  let name = faker.person.firstName();
  let address = faker.location.streetAddress();
  let particularOptions = ['Individual']
  const particulars = particularOptions[Math.floor(Math.random() * particularOptions.length)]
  const panNumber = "BHGFY0987J";
  let phoneStart = faker.helpers.arrayElement(['6', '7', '8', '9']);
  const mobile = phoneStart + faker.string.numeric(9);
  const yesNoOptions = ['Yes', 'No'];
  const randomRadio = yesNoOptions[Math.floor(Math.random() * yesNoOptions.length)];
    const basicPay = faker.number.int({ min: 200000, max: 800000 });
  const dearnessAllowance = Math.floor(basicPay * faker.number.float({ min: 0.1, max: 0.3 }));
  const deduction = faker.number.int({ min: 1000, max: 5000 });
  const otherDeduction = faker.number.int({ min: 500, max: deduction - 200 }); 
  const accountNumber = faker.finance.accountNumber({ length: 12 });
  const ifscCode = faker.finance.iban();
  const statePincodeMap: Record<string, string> = {
    "Andhra Pradesh": "520001",
    "Telangana": "500001",
    "Karnataka": "560001",
    "Tamil Nadu": "600001",
    "Puducherry": "605001",
    "Chhattisgarh": "492001",
    "Arunachal Pradesh": "791111",
    "Assam": "781001",
    "Bihar": "800001",
    "Goa": "403001",
    "Gujarat": "380001",
    "Haryana": "121001",
    "Himachal Pradesh": "171001",
    "Jharkhand": "834001",
    "Kerala": "695001",
    "Madhya Pradesh": "462001",
    "Maharashtra": "400001",
    "Manipur": "795001",
    "Meghalaya": "793001",
    "Mizoram": "796001",
    "Nagaland": "797001",
    "Odisha": "751001",
    "Punjab": "160017",
    "Rajasthan": "302001",
    "Sikkim": "737101",
    "Tripura": "799001",
    "Uttar Pradesh": "226001",
    "Uttarakhand": "248001",
    "West Bengal": "700001",
    "Delhi": "110052"
  };
  return {
    phoneStart,
    particulars,
    panNumber,
    mobile,
    name,
    address,
    statePincodeMap,
    randomRadio,
    basicPay,
    dearnessAllowance,
    deduction,
    otherDeduction,
    accountNumber,
    ifscCode
  }


}