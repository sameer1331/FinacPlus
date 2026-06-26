
class LoginPage {

    constructor(page) {
        this.page = page;
        this.username = page.getByRole('textbox', { name: 'UserName' });
        this.password = page.getByRole('textbox', { name: 'Password' });
        this.loginBtn = page.getByRole('button', { name: 'Login' });
        this.userLabel = page.locator('#userName-value');
    }

    async navigateToLoginPage() {
        await this.page.getByRole('link', { name: 'Book Store Application' }).click();
        await this.page.getByRole('button', { name: 'Login' }).click();
    }

    async login(username, password) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginBtn.click();
    }

    async getLoggedInUser() {
        return await this.userLabel.textContent();
    }
}

module.exports = LoginPage;
