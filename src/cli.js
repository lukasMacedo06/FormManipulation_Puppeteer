#!/usr/bin/env node
const path = require('node:path');
const fs = require('node:fs/promises');
const { parseArgs } = require('node:util');
const { withPage } = require('./browser');
const { fillForm, savePdf } = require('./commands/form');
const { screenshot } = require('./commands/screenshot');
const { listBooks, firstBook } = require('./commands/books');

const FORMS = {
    sincre: require('./forms/sincre'),
    sinarm: require('./forms/sinarm'),
};

const USAGE = `Uso:
  npm start -- screenshot <url>
  npm start -- form <${Object.keys(FORMS).join('|')}> [url] [--client client.json]
  npm start -- books [--first]

Opções:
  --headed   mostra a janela do navegador`;

async function main() {
    const { values, positionals } = parseArgs({
        allowPositionals: true,
        options: {
            client: { type: 'string', default: 'client.json' },
            first: { type: 'boolean', default: false },
            headed: { type: 'boolean', default: false },
        },
    });
    const [command, ...args] = positionals;
    const options = { headless: !values.headed };

    if (command === 'screenshot' && args[0]) {
        const file = path.join('output', 'screenshot.png');
        await withPage((page) => screenshot(page, args[0], file), options);
        console.log(`Screenshot salvo em ${file}`);
    } else if (command === 'form' && Object.hasOwn(FORMS, args[0])) {
        const form = FORMS[args[0]];
        const client = form.fields.length
            ? JSON.parse(await fs.readFile(values.client, 'utf8'))
            : {};
        await withPage(async (page) => {
            await page.goto(args[1] ?? form.url);
            await fillForm(page, form.fields, client);
            const file = path.join('output', form.pdf ?? `${args[0]}.pdf`);
            await savePdf(page, file);
            console.log(`PDF salvo em ${file}`);
        }, options);
    } else if (command === 'books') {
        const scrape = values.first ? firstBook : listBooks;
        console.log(await withPage((page) => scrape(page), options));
    } else {
        console.error(USAGE);
        process.exitCode = 1;
    }
}

main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});
