const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { withPage } = require('../src/browser');
const { fillForm, savePdf } = require('../src/commands/form');
const { listBooks, firstBook } = require('../src/commands/books');
const sincre = require('../src/forms/sincre');
const client = require('../client.example.json');

const fixture = (name) => pathToFileURL(path.join(__dirname, 'fixtures', name)).href;

test('preenche o formulário, inclusive a lista dependente, e salva PDF', async () => {
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'form-'));
    const file = path.join(dir, 'form.pdf');
    await withPage(async (page) => {
        await page.goto(fixture('form.html'));
        await fillForm(page, sincre.fields, client);
        const values = await page.$$eval('input, select', (els) =>
            els.map((el) => (el.type === 'checkbox' ? el.checked : el.value)),
        );
        assert.deepEqual(values, [client.nome, client.nome, 'BA', '42', client.nomePai, true]);
        await savePdf(page, file);
    });
    assert.ok((await fs.stat(file)).size > 0);
    await fs.rm(dir, { recursive: true });
});

test('lista os livros e abre o primeiro', async () => {
    await withPage(async (page) => {
        assert.deepEqual(await listBooks(page, fixture('books.html')), [
            { title: 'Livro Um', price: '£10.00' },
            { title: 'Livro Dois', price: '£20.00' },
        ]);
        assert.deepEqual(await firstBook(page, fixture('books.html')), {
            title: 'Livro Um',
            price: '£10.00',
        });
    });
});
