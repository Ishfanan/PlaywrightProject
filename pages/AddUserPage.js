class AddUserPage {

    constructor(page) {
        this.page = page;

        this.userRole = page.locator('(//div[contains(@class,"oxd-select-text")])[1]');
        this.status = page.locator('(//div[contains(@class,"oxd-select-text")])[1]');
        this.employeeName = page.locator('input[placeholder="Type for hints..."]');
        this.username = page.locator('(//input[contains(@class,"oxd-input")])[2]');
        this.password = page.locator('(//input[@type="password"])[1]');
        this.confirmPassword = page.locator('(//input[@type="password"])[2]');
        this.saveButton = page.locator('button[type="submit"]');
    }

    async addUser(empName, userName, pwd) {

        // Select User Role
        await this.userRole.click();
        await this.page.locator('.oxd-select-dropdown').getByText('Admin').click();

        // Enter Employee Name
        await this.employeeName.fill(empName);
        await this.page.waitForTimeout(2000);
        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('Enter');

        // Select Status
        await this.status.click();
        await this.page.locator('.oxd-select-dropdown').getByText('Enabled').click();

        // Enter Username
        await this.username.fill(userName);

        // Enter Password
        await this.password.fill(pwd);

        // Confirm Password
        await this.confirmPassword.fill(pwd);

        // Click Save
        await this.saveButton.click();
    }
}

module.exports = AddUserPage;