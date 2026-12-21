# E-shop demo – automatizované testy

Tento repozitář obsahuje end-to-end testy v [Playwrightu](https://playwright.dev/) pro demonstrační e-shop. Testy ověřují nákupní proces od vložení produktu do košíku až po potvrzení objednávky.

> **Upozornění:** Testy pracují s nasazenou demo aplikací a dokončují testovací objednávky. Nespouštějte je proti produkčnímu obchodu.

## Požadavky

- Node.js (doporučena aktuální LTS verze) a npm
- Přístup k internetu a k demo aplikaci

Testy běží v prohlížeči Chromium. Cílová adresa demo aplikace je nastavená v `playwright.config.ts` a testovacím souboru.

## Instalace

Naklonujte repozitář a přejděte do jeho složky:

```bash
git clone https://github.com/jakubdolezalext-testing/eshop-demo-766125429055.git
cd eshop-demo-766125429055
```

Nainstalujte projektové závislosti a prohlížeč Chromium:

```bash
npm ci
npx playwright install chromium
```

Na Linuxu, pokud v systému chybí knihovny potřebné pro prohlížeč, použijte místo druhého příkazu:

```bash
npx playwright install --with-deps chromium
```

## Spuštění testů

Spusťte všechny testy:

```bash
npm test
```

Testy a jejich vstupní data najdete v `tests/` a `tests/data/happy-path-data.json`.

## Zobrazení HTML reportu

Po běhu Playwright vygeneruje HTML report do `playwright-report/`. Zobrazte jej příkazem:

```bash
npx playwright show-report
```

Report obsahuje výsledek jednotlivých testů a podrobnosti o případných chybách. Při běhu mimo CI se otevře v lokálním prohlížeči.

## Užitečné příkazy

```bash
# Spuštění testů v režimu s viditelným prohlížečem
npx playwright test --headed

# Spuštění konkrétního testu podle části názvu
npx playwright test --grep "happy path"

# Interaktivní režim Playwrightu
npx playwright test --ui
```

## Konfigurace

- `playwright.config.ts` nastavuje složku testů, cílovou adresu aplikace, prohlížeč a HTML reporter.
- `tests/happy-path.spec.ts` obsahuje testovací scénář objednávky.
- `tests/data/happy-path-data.json` obsahuje testovací údaje zákazníků.
