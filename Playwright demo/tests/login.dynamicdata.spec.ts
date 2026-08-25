import { expect, test } from "@playwright/test";
import { LoginPage } from "./pages/LoginPage";
//fixture - global variable - page,browser, context
import loginData from "./test-data/loginNewData.json";

loginData.forEach((data) => {
  if (!data.run) return;
  test(`login test ${data.username}`, async ({ page }) => {
    const loginpage = new LoginPage(page);
    await loginpage.gotoLoginPage();
    await loginpage.login(data.username, data.password);

    if (data.expected == "success") {
      await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    } else {
      await expect(loginpage.errorMessage).toBeVisible();
    }
  });
});



