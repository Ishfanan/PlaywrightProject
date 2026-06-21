class AdminPage {

    constructor(page){
        this.page = page;
    }

    async navigateToAdmin(){
        await this.page.getByRole('link', { name: 'Admin' }).click();
    }
}

module.exports = AdminPage;