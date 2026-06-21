const {test,expect} = require('@playwright/test');
const loginpage = require('../pages/loginpage');
console.log(loginpage);

test('Verify successful login to OrangeHRM', async ({ page }) => {

    const loginPage = new loginpage(page);

    await loginPage.login('Admin', 'admin123');

    await expect(page).toHaveURL(/dashboard/);

});