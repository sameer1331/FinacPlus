
class BookStorePage {

    constructor(page) {
        this.page = page;
        this.searchBox = page.getByRole('textbox', { name: 'Type to search' });
    }

    async searchBook(bookName) {
        await this.searchBox.fill(bookName);
    }

    async getBookDetails(bookName) {
        const bookRow = this.page.locator('tr', { hasText: bookName }).first();

        if (await bookRow.count() === 0) {
            throw new Error(`Book row not found for "${bookName}"`);
        }

        const cells = bookRow.locator('td');
        const title = await cells.nth(1).innerText();
        const author = await cells.nth(2).innerText();
        const publisher = await cells.nth(3).innerText();

        return {
            title,
            author,
            publisher
        };
    }
}

module.exports = BookStorePage;
