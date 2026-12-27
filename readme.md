# Form Manipulation com Puppeteer

Preenche formulários, tira screenshots, salva páginas em PDF e faz scraping.

## Instalação

Requer Node.js 22.12 ou superior.

```sh
npm install
cp client.example.json client.json   # edite com os dados reais
```

`client.json` fica fora do git por conter dados pessoais.

## Uso

```sh
npm start -- screenshot https://example.com   # output/screenshot.png
npm start -- form sincre                      # preenche e salva output/sincre.pdf
npm start -- form sinarm                      # salva output/page_sinarm.pdf
npm start -- books                            # lista livros de books.toscrape.com
npm start -- books --first                    # só o primeiro livro
```

Use `--headed` para ver a janela do navegador.

Os seletores em `src/forms/` dependem do HTML atual dos sites: se um site mudar, ajuste-os ali.

## Testes

```sh
npm test
```

## Depuração

https://pptr.dev/guides/debugging
