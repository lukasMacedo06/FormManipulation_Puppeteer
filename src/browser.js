const puppeteer = require('puppeteer');

async function withPage(fn, { headless = true } = {}) {
    const browser = await puppeteer.launch({ headless });
    try {
        const page = await browser.newPage();
        return await fn(page);
    } finally {
        await browser.close();
    }
}

module.exports = { withPage };
