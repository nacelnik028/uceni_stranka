# Discord bot

| Příkaz | Co udělá |
|---|---|
| `/zapis PSI porty` | pošle odkazy na zápisy z Notionu, které k tomu sedí (nejvýš 5); `/zapis PSI` pošle stránku předmětu |
| `/pridej další hodinu PSI píšu test z DHCP` | ukáže návrh „Test z PSI – DHCP, st 6. 1., 8:50“ a po kliknutí na **Uložit** ho zapíše do „Testy & úkoly“ v Notionu |
| `/kdy píšeme ze PSI` | najde v Notionu nejbližší neodškrtnuté testy a napíše kdy a na co; „úkol z…“ hledá úkoly a projekty, prázdné `/kdy` ukáže všechno |
| `/zebricek` | ukáže deset nejlepších v denním kvízu a k nim toho, kdo se ptá |
| `/smaz test z MAT` | najde nadcházející testy a úkoly, nechá vybrat a po potvrzení je přesune v Notionu do koše |
| `/role @Petr @Žák` | dá Petrovi roli Žák a odebere mu tu, kterou dostal od bota předtím; do pole `stara` jde napsat i roli, kterou nedal bot |
| `/novacek @Nováček` | kdo se odteď připojí, dostane do minuty tuhle roli; prázdné `/novacek` to vypne |
| `/prichod #oznameni @Třída @Žák` | když se někdo připojí, do minuty to napíše do kanálu a označí roli z pole `ping`; pod zprávou je tlačítko, které nováčkovi dá roli z pole `role` a starou od bota odebere. Obě role jdou vynechat, prázdné `/prichod` to celé vypne |
| `/kviz #kviz` | zapne v kanálu denní otázku z IT; prázdné `/kviz` ji vypne, body zůstanou |
| `/serie #kviz` | do kanálu napíše, když má někdo v kvízu sérii 5, 10, 15 a tak dál; prázdné `/serie` to vypne |
| `/zebricek_kanal #kviz` | pošle do kanálu žebříček kvízu a pak znovu každé ráno; prázdné `/zebricek_kanal` to vypne |
| `/help` | vypíše příkazy, které jdou v tom kanálu |

V kanálu **#kalendář** je jedna zpráva s tímhle a příštím měsícem a seznamem všeho, co čeká. Test, ke kterému je na webu stránka (od bota i ruční), má tlačítko **Procvičit**. Bot ji přepisuje po každém uložení a smazání a jinak každých 5 minut, takže se do ní dostanou i změny udělané přímo v Notionu.

Co z věty nejde poznat (předmět, hodina), na to se bot zeptá nabídkou. V jedné větě může být i víc věcí. Když ten den už podobná položka v Notionu je, nejdřív se zeptá. Odpovědi vidí všichni v kanálu.

## Denní kvíz

Každý den v 7:00 přijde do kanálu z `/kviz` jedna otázka s tlačítky. Odpovědět může každý na serveru. Jestli to má dobře a proč, vidí jen ten, kdo klikl.

- **Otázky** jsou ty z webu (`data/`), kde se vybírá jedna z možností, z 9 IT předmětů. Předměty se den po dni střídají a otázka se zopakuje, až když z předmětu dojdou všechny. Nové otázky na webu se do kvízu dostanou samy.
- **Body:** počítá se první kliknutí, za správnou odpověď je bod. Na otázku jde odpovídat, dokud nepřijde další.
- **Série:** kolik otázek po sobě máš správně. Chyba nebo vynechaná otázka ji vrátí na nulu. Když otázku nepošle bot, série nikomu neskončí.
- **Žebříček** řadí podle správných odpovědí, při shodě podle série a pak podle toho, kdo potřeboval míň pokusů. Otevře se tlačítkem pod otázkou (vidí ho jen ten, kdo klikl) nebo přes `/zebricek` (vidí ho všichni). Se `/zebricek_kanal` přijde i každé ráno hned po nové otázce: deset nejlepších po včerejšku. Bez zapnutého kvízu nechodí.
- **Oznámení série:** se `/serie` bot do kanálu napíše, kdo dosáhl série 5, 10, 15 a tak dál. Nikomu to necinkne.

Kanál může být pro všechno stejný, nebo pokaždé jiný. Čas a po kolika se série oznamují, změníš v `src/kviz.mjs` (`HOUR` a `STREAK_STEP`).

## Kdo co smí

| | Majitel bota | Ostatní na jeho serveru | Kdokoliv jinde |
|---|---|---|---|
| `/zapis`, `/kdy`, `/pridej`, `/zebricek`, `/help` | všude | ano | ne |
| odpovídat v denním kvízu | na svém serveru | ano | ne |
| `/smaz`, `/role`, `/novacek`, `/prichod`, `/kviz`, `/serie`, `/zebricek_kanal` | na svém serveru | ne | ne |

Majitel je majitel aplikace na Discordu, server je ten, který vlastní a kam bota přidal. `/smaz`, `/role`, `/novacek`, `/prichod`, `/kviz`, `/serie` a `/zebricek_kanal` v nabídce vidí i správci serveru, bot je ale nikomu jinému neprovede. Tlačítka fungují jen tomu, kdo příkaz napsal, a majiteli. Tlačítko pod zprávou o příchodu jen majiteli, tlačítka pod denní otázkou každému na serveru.

Každý, i majitel, smí za minutu poslat 5 příkazů `/zapis`, `/kdy`, `/pridej`, `/zebricek` a `/help` dohromady. Další bot odmítne zprávou, kterou vidí jen on, a ostatních se to netýká. Tlačítka a příkazy jen pro majitele se nepočítají. Číslo změníš ve `wrangler.jsonc` (`ratelimits`). Počítá to Cloudflare a jen přibližně, takže občas projde i o pár víc.

Kdo má příkazy používat, omezíš v **Nastavení serveru → Integrace → bot** (třeba `/pridej` jen pro jednu roli). Stejně tam omezíš příkazy na kanály a `/help` pak v kanálu ukáže jen to, co v něm jde.

## Co se dá přes bota z Notionu zjistit

- `/zapis`: názvy zápisů ze „Zápisy 2.D“ a odkazy na ně, text zápisů ne.
- `/kdy` a kalendář: název, datum a odkaz u nadcházejících testů a úkolů. Ze stránky testu ostatní uvidí jen řádek „Téma: …“, majitel i první řádek, když téma chybí.
- Nic jiného. Integraci v Notionu nech přidané jen „Testy & úkoly“ a „Zápisy 2.D“, **User capabilities** nastav na **No user information** a komentáře nepovoluj, bot je nepoužívá.
- Kdo odkaz otevře, určuje **Share** u stránky v Notionu, ne bot.

## Zapnutí (jednou)

1. **Discord:** na <https://discord.com/developers/applications> dej **New Application**, vlevo **Bot → Reset Token** a token zkopíruj.
2. **Cloudflare:** na <https://dash.cloudflare.com/profile/api-tokens> dej **Create Token** a u šablony **Edit Cloudflare Workers** klikni na **Use template**. Vyber svůj účet a **All zones**, vytvoř token a zkopíruj ho.
3. **GitHub:** v **Settings → Secrets and variables → Actions** přidej `DISCORD_TOKEN` a `CLOUDFLARE_API_TOKEN`. `NOTION_TOKEN`, `GEMINI_API_KEY` a `DISCORD_WEBHOOK_CHYBY` už tam jsou z [bota na testy](../docs/BOT.md).
4. **Notion:** na <https://www.notion.so/profile/integrations> otevři integraci a zapni jí **Insert content** (zápis) a **Update content** (mazání).
5. **GitHub:** spusť **Actions → Discord bot → Run workflow**. Na konci protokolu je odkaz, kterým si bota přidáš ke svému účtu, a druhý, kterým ho přidáš na svůj server. Tam si s právy z odkazu založí kanál #kalendář.
6. **GitHub:** po přidání na server pusť **Run workflow** ještě jednou, teprve teď může kanál vzniknout. Totéž pomůže, když kanál nebo zprávu s kalendářem smažeš.
7. **Role na Discordu:** v **Nastavení serveru → Role** přetáhni roli bota nad všechny role, které má rozdávat. Když jsi bota přidal, než uměl role, zapni mu tam i **Spravovat role**. Pak nastav `/novacek`.
8. **Zpráva o příchodu:** do zamčeného kanálu bota nejdřív přidej (**Upravit kanál → Oprávnění**, Zobrazit kanál a Posílat zprávy). Aby role opravdu cinkla, zapni roli bota právo zmiňovat @everyone, @here a všechny role (anglicky **Mention @everyone, @here, and All Roles**). Pak nastav `/prichod`, bot do kanálu hned napíše zkušební zprávu.
9. **Denní kvíz:** založ kanál (třeba #kviz) a napiš `/kviz #kviz`. Bot se v něm hned představí, a když už je po sedmé ráno, pošle i první otázku. Podle chuti přidej `/serie` a `/zebricek_kanal`. Do zamčeného kanálu ho nejdřív přidej jako u zprávy o příchodu.

Každá další změna ve složkách `discord_bot/` a `texty/` a v otázkách v `data/` se nasadí sama.

## Co bot píše

Znění odpovědí, kalendáře i nápovědy změníš v editoru: dvojklik na `upravit-texty.cmd` v hlavní složce ([popis](../README.md#úprava-zpráv-bota)).

## Dobré vědět

- Když se příkaz nepovede, odpověď řekne jen to, že to nejde. Důvod jde do kanálu pro chyby (#errors). Když se nepovede přepsat kalendář nebo poslat denní otázka, je to jen v protokolu na Cloudflare, zkouší se to každých 5 minut znovu. Stejně tak role a zpráva po připojení, tam každou minutu. Když bot nesmí do kanálu psát, ohlásí to v #errors u každého nováčka jednou, u denní otázky a ranního žebříčku jednou za den a u série pokaždé, když ji nemohl oznámit.
- U `/zapis` vybírá Gemini podle názvů zápisů v „Zápisy 2.D“, text zápisů nedostane. Jedno hledání je jeden dotaz na lehčí model, který má vlastní denní limit. Když limit dojde nebo Gemini neodpoví, bot porovná hledaná slova s názvy sám (háčky, velikost písmen a koncovky nevadí). Úplně nový zápis se může objevit až za chvíli, než si ho Notion zařadí do vyhledávání.
- Běží na Cloudflare Workers zdarma (100 000 zpráv denně, 10 ms výpočtu na zprávu). Kontrola, jestli se někdo připojil, z toho bere 1 440 spuštění a asi 5 800 ze 100 000 čtení úložiště denně. Větu u `/pridej`, `/kdy` a `/smaz` rozebírá za pár milisekund podle pravidel, bez Gemini.
- Téma u `/kdy` je řádek „Téma: …“ ve stránce testu, a když tam není, uvidí majitel první řádek stránky. Odkaz nebo barevný rámeček nahoře se jako téma nebere.
- Body z kvízu jsou na Cloudflare: ID na Discordu, přezdívka na serveru, počet odpovědí a série. Nikam jinam nejdou a v repozitáři nejsou.
- Počítá se stálým rozvrhem a prázdninami, suplování nezná. Proto se před uložením vždycky ukáže termín.
- Cloudflare dostane jen klíč k Notionu a ke Gemini, veřejný klíč aplikace, tvoje ID na Discordu, ID serveru, adresu zprávy s kalendářem, adresu kanálu pro chyby a token Discord bota. Bez tokenu by nemohl měnit role; kdyby unikl, vyměň ho na Discordu (**Bot → Reset Token**) a v GitHub secrets.
- Role po připojení platí pro ty, kdo přijdou po nastavení, a dá se jen jednou. Když ji někomu odebereš ručně, bot ji nevrací. Kdo musí nejdřív potvrdit pravidla serveru, dostane ji až potom. Roli se správcovskými právy `/novacek` odmítne, `/role` ji dá.

## Soubory

- `src/index.mjs`: příkazy a tlačítka. `zpravy.mjs`: podoba odpovědí. `nahled.mjs`: návrh. `kalendar.mjs`: kalendář. `procvicovna.mjs`: stránky k testům (pravidla bere z `bot/vyber.mjs`). `prikazy.mjs`: seznam příkazů pro Discord i `/help`. `notion.mjs`: čtení, zápis a mazání. `gemini.mjs` a `hledani.mjs`: výběr zápisů pro `/zapis` (přes AI a podle názvů). `role.mjs`: nastavení a výměna rolí. `prichod.mjs`: role a zpráva, když se někdo připojí. `kviz.mjs`: denní otázka, body a série. `otazky.mjs` a `okno.mjs`: otázky z webu. `cas.mjs`: pražský čas. `text.mjs`: úpravy textu.
- `src/rozbor.js`: rozbor vět přeložený z aplikace [skolni_pomocnik](https://github.com/nacelnik028/skolni_pomocnik). Ručně se neupravuje. Po změně pravidel, rozvrhu nebo předmětů v aplikaci: `rozbor/sestavit.sh CESTA_K_APLIKACI` (potřebuje `dart`, pustí i testy aplikace).
- Nový školní rok: v `src/notion.mjs` změň `SUBJECTS` na novou databázi zápisů a přelož nový rozvrh.
- `nasadit.mjs` + `.github/workflows/discord-bot.yml`: nasazení.
- Testy: `node --test "discord_bot/testy/*.test.mjs"`.
