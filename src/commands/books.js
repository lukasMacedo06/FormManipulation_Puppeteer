const BOOKS_URL = 'http://books.toscrape.com/';

async function listBooks(page, url = BOOKS_URL) {
    await page.goto(url);
    return page.$$eval('article.product_pod', (books) =>
        books.map((book) => ({
            title: book.querySelector('h3 a').title,
            price: book.querySelector('.price_color').textContent.trim(),
        })),
    );
}

async function firstBook(page, url = BOOKS_URL) {
    await page.goto(url);
    await Promise.all([
        page.waitForNavigation(),
        page.click('article.product_pod h3 a'),
    ]);
    return page.evaluate(() => ({
        title: document.querySelector('h1').textContent.trim(),
        price: document.querySelector('.price_color').textContent.trim(),
    }));
}

module.exports = { listBooks, firstBook };
