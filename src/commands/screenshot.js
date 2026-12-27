const path = require('node:path');
const fs = require('node:fs/promises');

async function screenshot(page, url, file) {
    await fs.mkdir(path.dirname(file), { recursive: true });
    await page.setViewport({ width: 1000, height: 500 });
    await page.goto(url);
    await page.screenshot({ path: file });
}

module.exports = { screenshot };
