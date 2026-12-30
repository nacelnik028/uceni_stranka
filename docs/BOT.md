# Bot na testy

## Co dělá

Každý den kolem 16:30 (v létě 17:30) projde v Notionu databázi „Testy & úkoly“:

| Kdy | Co přijde na Discord |
|---|---|
| test je za 5 dní | nová stránka: tahák, otázky, kartičky, zkušební test |
| další dny | odkaz na Dnešní dávku: 10 otázek, nejdřív ty zkažené |
| den předem | odkaz na Moje chyby a zkušební test |
| přibyly nové zápisy | kolik je z nich nových otázek a odkaz na ně |
| do 5 dnů jsou dva a víc testů | místo samostatných dávek jedna společná: 15 otázek, nejvíc z nejbližšího testu |
| zítra má termín úkol nebo projekt | seznam těch, které nejsou `Hotovo` |
| k testu nejsou zápisy | upozornění, bot si nic nevymýšlí |

Testy jsou položky se štítkem `Test`, úkoly se štítkem `Úkol` nebo `Projekt`, vždy jen ty, které nejsou `Hotovo`. Názvy úkolů uvidí každý, kdo vidí ten kanál na Discordu. Předmět pozná podle propojení `Předmět`, jinak podle zkratky v názvu („Test z HW“). Téma bere z názvu a z textu ve stránce testu. Když téma chybí, použije zápisy vytvořené od minulého testu z předmětu.

Když bot dělá stránku na procvičování, přidá zároveň na konec stránky testu v Notionu odkazy na zápisy, které k tématu patří (test na VLANy → stránka o VLANech). Vybírá je Gemini ve stejném dotazu jako témata, takže to z limitu nebere nic navíc. Když později přibude zápis, ze kterého bot dodělá otázky, přidá i odkaz na něj. Co už na stránce je, podruhé nepřidá.

Otázky píše Gemini jen ze zápisů a u každé je na zápis odkaz. Otázky s jasnou odpovědí pak Gemini znovu vyřeší bez klíče a ty, kde se odpovědi neshodnou, bot zahodí. Chyba se přesto může objevit, proto ty odkazy.

## Nastavení (jednou)

Na GitHubu v repozitáři otevři **Settings → Secrets and variables → Actions → New repository secret** a přidej čtyři položky. Klíče nikdy nepatří do souborů v repozitáři, je veřejný.

1. **`NOTION_TOKEN`**: na <https://www.notion.so/profile/integrations> vytvoř interní integraci a povol jí číst obsah a **Insert content** (odkazy na zápisy ve stránce testu; bez něj vznikne jen procvičování). Pak v Notionu otevři „Testy & úkoly“ a „Zápisy 2.D“ a u obou dej **••• → Connections** a integraci přidej. Informace o uživatelích ani komentáře bot nepotřebuje, nech je vypnuté (**No user information**). Token z aplikace Školní plánovač funguje taky, pokud má přístup k oběma.
2. **`GEMINI_API_KEY`**: na <https://aistudio.google.com/apikey> vytvoř klíč. Platební kartu nepřidávej, zůstaneš v bezplatné verzi.
3. **`DISCORD_WEBHOOK`**: na vlastním serveru otevři **Upravit kanál → Integrace → Webhooky → Nový webhook → Kopírovat URL**.
4. **`DISCORD_WEBHOOK_CHYBY`**: totéž u kanálu pro chyby (#errors). Píše do něj i [Discord bot](../discord_bot/README.md). Bez něj se chyby na Discord neposílají vůbec.

Vyzkoušení: **Actions → Bot na testy → Run workflow**. Ručně spuštěný bot hledá testy 14 dní dopředu a na Discord se ozve, i když žádný nenajde.

## Dobré vědět

- Stránka je veřejná jako celý web. Je na ní učivo a název testu. Výsledky zůstávají v prohlížeči, takže na mobilu a na počítači jsou zvlášť.
- Google smí texty z bezplatné verze Gemini používat ke zlepšování svých produktů. Neposílej přes bota zápisy, u kterých by to vadilo.
- Hotovou stránku bot nepředělává, jen na konec přidá téma z nových nebo změněných řádků v zápisech. Uložené chyby proto zůstávají. Co už viděl, si pamatuje v `bot/videno.json` jako otisky řádků, ne jako text.
- Doplňuje jednou denně. Když si zápis dopíšeš večer před testem, spusť bota ručně.
- Stránky od bota ručně neupravuj, při dalším běhu je přepíše podle šablony. Úplně nové vytvoření: smaž soubor `test-….html` i jeho záznam v `data/test_prep_auto.js`.
- Když se v Notionu změní datum testu, bot ho na stránce opraví.
- Když dojde denní limit Gemini, bot to napíše do kanálu pro chyby a pokračuje další den. V oznámení na test upozorní i tak, jen bez otázek.
- GitHub plánované spouštění vypne, když se v repozitáři 60 dní nic nezmění (typicky po prázdninách). Zapneš ho v záložce **Actions → Bot na testy → Enable workflow**.
- Obrázky a tabulky vložené jako databáze bot nečte, jen text.

## Co bot píše

Znění oznámení změníš v editoru: dvojklik na `upravit-texty.cmd` v hlavní složce ([popis](../README.md#úprava-zpráv-bota)). Projeví se při příštím denním odeslání.

## Když něco nejde

Bot napíše do kanálu pro chyby, co je špatně nastavené nebo ke kterému testu se nepovedly otázky, nikam jinam chyby nepíše. Upozornění na chybějící zápisy a nepoznaný předmět zůstávají v oznámení. Podrobnosti jsou v záložce **Actions** u posledního běhu.

## Soubory

- `bot/nastaveni.json`: adresa webu, ID databází, kolik dní dopředu a jaké modely.
- `bot/index.mjs`: denní běh. `notion.mjs`, `gemini.mjs`, `discord.mjs`: služby. `vyber.mjs`: výběr testů a předmětů. `otazky.mjs`: tvorba a kontrola otázek. `zmeny.mjs`: co v zápisech přibylo. `stranka.mjs` + `sablona.html`: stránka testu.
- Nový školní rok: v `nastaveni.json` změň `zapisy` na ID nové databáze zápisů.
- Testy: `node --test "bot/testy/*.test.mjs"`.
