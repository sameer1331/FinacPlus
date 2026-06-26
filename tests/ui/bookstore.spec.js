
const { test, expect } = require('@playwright/test');

const LoginPage = require('../../pages/LoginPage');
const BookStorePage = require('../../pages/BookStorePage');

// const { writeBookDetails } = require('../../utils/fileUtil');

// const testData = require('../../utils/testData');

test('Book Store Validation', async ({ page }) => {

    await page.goto('https://demoqa.com/login');

    const loginPage = new LoginPage(page);

    await loginPage.login(
        testData.username,
        testData.password
    );

    await expect(
        page.locator('#userName-value')
    ).toContainText(testData.username);

    await expect(
        page.locator('#submit')
    ).toBeVisible();

    await page.click('text=Go To Book Store');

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

    await page.click('#submit');
});