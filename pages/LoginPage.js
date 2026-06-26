
 export class LoginPage {

    constructor(page) {
        this.page = page;

        this.username = '#userName';
        this.password = '#password';
        this.loginBtn = '#login';
        this.logoutBtn = '#submit';
        this.userLabel = '#userName-value';
    }

    async login(username, password) {

        await this.page.fill(this.username, username);
        await this.page.fill(this.password, password);
        await this.page.click(this.loginBtn);
    }

    async getLoggedInUser() {
        return await this.page.textContent(this.userLabel);
    }
}
