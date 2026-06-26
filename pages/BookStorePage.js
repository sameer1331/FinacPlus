
export class BookStorePage {

    constructor(page) {

        this.page = page;

        this.searchBox = '#searchBox';
        this.bookRows = '.rt-tr-group';
    }

    async searchBook(bookName) {
        await this.page.fill(this.searchBox, bookName);
    }

    async getBookDetails(bookName) {

        const row = this.page.locator(this.bookRows)
            .filter({ hasText: bookName });

        const title =
            await row.locator('a').textContent();

        const author =
            await row.locator('div').nth(3).textContent();

        const publisher =
            await row.locator('div').nth(4).textContent();

        return {
            title,
            author,
            publisher
        };
    }
}
    