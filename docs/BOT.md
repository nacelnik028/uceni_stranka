# Bot na testy

## Co dělá

Každý den kolem 16:30 (v létě 17:30) projde v Notionu databázi „Testy & úkoly“:

| Kdy | Co přijde na Discord |
|---|---|
| test je za 5 dní | nová stránka: tahák, otázky, kartičky, zkušební test |
| další dny | odkaz na Dnešní dávku: 10 otázek, nejdřív ty zkažené |
| den předem | odkaz na Moje chyby a zkušební test |
| k testu nejsou zápisy | upozornění, bot si nic nevymýšlí |

Bere položky se štítkem `Test`, které nejsou `Hotovo`. Předmět pozná podle propojení `Předmět`, jinak podle zkratky v názvu („Test z HW“). Téma bere z názvu a z textu ve stránce testu. Když téma chybí, použije zápisy vytvořené od minulého testu z předmětu.

Otázky píše Gemini jen ze zápisů a u každé je na zápis odkaz. Otázky s jasnou odpovědí pak Gemini znovu vyřeší bez klíče a ty, kde se odpovědi neshodnou, bot zahodí. Chyba se přesto může objevit, proto ty odkazy.

## Nastavení (jednou)

Na GitHubu v repozitáři otevři **Settings → Secrets and variables → Actions → New repository secret** a přidej tři položky. Klíče nikdy nepatří do souborů v repozitáři, je veřejný.

1. **`NOTION_TOKEN`**: na <https://www.notion.so/profile/integrations> vytvoř interní integraci, stačí jí číst obsah. Pak v Notionu otevři „Testy & úkoly“ a „Zápisy 2.D“ a u obou dej **••• → Connections** a integraci přidej. Token z aplikace Školní plánovač funguje taky, pokud má přístup k oběma.
2. **`GEMINI_API_KEY`**: na <https://aistudio.google.com/apikey> vytvoř klíč. Platební kartu nepřidávej, zůstaneš v bezplatné verzi.
3. **`DISCORD_WEBHOOK`**: na vlastním serveru otevři **Upravit kanál → Integrace → Webhooky → Nový webhook → Kopírovat URL**.

Vyzkoušení: **Actions → Bot na testy → Run workflow**. Ručně spuštěný bot hledá testy 14 dní dopředu a na Discord se ozve, i když žádný nenajde.

## Dobré vědět

- Stránka je veřejná jako celý web. Je na ní učivo a název testu. Výsledky zůstávají v prohlížeči, takže na mobilu a na počítači jsou zvlášť.
- Google smí texty z bezplatné verze Gemini používat ke zlepšování svých produktů. Neposílej přes bota zápisy, u kterých by to vadilo.
- Stránka se tvoří jen jednou, aby zůstal uložený postup. Nové vytvoření: smaž soubor `test-….html` i jeho záznam v `data/test_prep_auto.js`.
- Když se v Notionu změní datum testu, bot ho na stránce opraví.
- Když dojde denní limit Gemini, bot to napíše a pokračuje další den.
- GitHub plánované spouštění vypne, když se v repozitáři 60 dní nic nezmění (typicky po prázdninách). Zapneš ho v záložce **Actions → Bot na testy → Enable workflow**.
- Obrázky a tabulky vložené jako databáze bot nečte, jen text.

## Když něco nejde

Bot napíše na Discord, co je špatně nastavené. Podrobnosti jsou v záložce **Actions** u posledního běhu.

## Soubory

- `bot/nastaveni.json`: adresa webu, ID databází, kolik dní dopředu a jaké modely.
- `bot/index.mjs`: denní běh. `notion.mjs`, `gemini.mjs`, `discord.mjs`: služby. `vyber.mjs`: výběr testů a předmětů. `otazky.mjs`: tvorba a kontrola otázek. `stranka.mjs` + `sablona.html`: stránka testu.
- Nový školní rok: v `nastaveni.json` změň `zapisy` na ID nové databáze zápisů.
- Testy: `node --test "bot/testy/*.test.mjs"`.
