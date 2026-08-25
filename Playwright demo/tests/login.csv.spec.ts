import { expect, test } from "@playwright/test";
import { LoginPage } from "./pages/LoginPage";
//fixture - global variable - page,browser, context
import { readCSV } from "./test-data/utils/csvReader"; //returns array of test data objects from csv file

const csvData = readCSV('./tests/test-data/loginData.csv'); //load all test rows into memory

 csvData.forEach((data:any) => {
// for (const data of csvData) {
    if(data.run!=='true') return;

//dynamically create a test for each row in the csv file where run column is true

test(`login test ${data.username}`, async ({ page }) => {
const loginpage=new LoginPage(page);
await loginpage.gotoLoginPage();
await loginpage.login(data.username, data.password);

if(data.expected=="success"){
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
} else {
    await expect(loginpage.errorMessage).toBeVisible();
}

});
});