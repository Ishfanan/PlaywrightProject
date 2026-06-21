const { test, expect } = require('@playwright/test');
const loginpage = require('../pages/loginpage');
const AdminPage = require('../pages/AdminPage');

test('Navigate to Admin Module', async ({ page }) => {

    const login = new loginpage(page);
    const admin = new AdminPage(page);

    await login.login('Admin', 'admin123');

    await admin.navigateToAdmin();

    await expect(page).toHaveURL(/admin/);

});