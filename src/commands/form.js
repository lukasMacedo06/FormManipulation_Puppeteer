const path = require('node:path');
const fs = require('node:fs/promises');

async function selectOption(page, selector, value) {
    // Espera a opção existir (listas dependentes carregam depois)
    const handle = await page.waitForFunction(
        (sel, wanted) => {
            const options = [...(document.querySelector(sel)?.options ?? [])];
            const match = options.find(
                (o) => o.value === wanted || o.text.trim() === wanted,
            );
            return match ? { value: match.value } : null;
        },
        { timeout: 10000 },
        selector,
        value,
    );
    const { value: optionValue } = await handle.jsonValue();
    await page.select(selector, optionValue);
}

async function fillForm(page, fields, client) {
    for (const { type, selector, key } of fields) {
        const value = client[key];
        if (value === undefined) {
            throw new Error(`Campo "${key}" ausente nos dados do cliente`);
        }
        await page.waitForSelector(selector);

        if (type === 'text') {
            await page.type(selector, String(value));
        } else if (type === 'select') {
            await selectOption(page, selector, String(value));
        } else if (type === 'checkbox') {
            const checked = await page.$eval(selector, (el) => el.checked);
            if (checked !== Boolean(value)) await page.click(selector);
        } else {
            throw new Error(`Tipo de campo desconhecido: ${type}`);
        }
    }
}

async function savePdf(page, file) {
    await fs.mkdir(path.dirname(file), { recursive: true });
    await page.emulateMediaType('print');
    await page.pdf({ path: file, format: 'A4' });
}

module.exports = { fillForm, savePdf };
