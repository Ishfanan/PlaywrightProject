const { test, expect } = require('@playwright/test');
const loginpage = require('../pages/loginpage');
const AdminPage = require('../pages/AdminPage');
const AddUserPage = require('../pages/AddUserPage');

test('Add New User', async ({ page }) => {

    const login = new loginpage(page);
    const admin = new AdminPage(page);
    const addUser = new AddUserPage(page);

    await login.login('Admin', 'admin123');

    await admin.navigateToAdmin();

    await page.getByRole('button', { name: 'Add' }).click();

    const username = `testuser${Date.now()}`;

    await addUser.addUser(
        'manda user',   // Existing employee name
        
        username,
        'Admin@123'
    );

    await expect(page).toHaveURL(/admin/);
});