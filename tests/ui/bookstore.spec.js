
const { test, expect } = require('@playwright/test');

const LoginPage = require('../../pages/LoginPage');
const BookStorePage = require('../../pages/BookStorePage');
const { writeBookDetails } = require('../../utils/fileUtil');

const testData = require('../../utils/testData');

test('Book Store Validation', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await page.goto('/');
    await loginPage.navigateToLoginPage();

    await loginPage.login(testData.username,testData.password);

    await expect(page.getByText('testuser@003')).toContainText(testData.username);

    await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();

    await page.getByRole('button', { name: 'Go To Book Store' }).click();

    const bookStore = new BookStorePage(page);

    await bookStore.searchBook(
        testData.bookName
    );

    const details =
        await bookStore.getBookDetails(
            testData.bookName
        );

    expect(details.title)
        .toContain(testData.bookName);

    const output =
        `
         Title      : ${details.title}
         Author     : ${details.author}
         Publisher  : ${details.publisher}
       `;

    writeBookDetails(output);
});