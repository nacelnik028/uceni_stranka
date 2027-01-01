# Procvičovna

Statická webová aplikace pro procvičování školních materiálů. GitHub Pages ji spouští přímo z kořene repozitáře, takže **`index.html` musí zůstat v kořeni**.

## Aktuální předměty

- Programování
- Vývoj webových aplikací
- Databáze
- Počítačové sítě
- Literatura
- Číslicová technika
- Počítačová grafika
- elektrotechnika
- Kybernetická bezpečnost
- Hardware
- Operační systémy
- Němčina
- Anglický jazyk
- Ekonomika
- Občanská nauka
- Godot (samostudium GDScriptu)

## Godot – samostudium GDScriptu

Modul **Godot** (`data/godot_exercises.js`, ID `godot-001`–`godot-207`) slouží k naučení psaní kódu v GDScriptu (Godot 4). Nejde o školní zápisy ani o teorii o editoru: skoro každá úloha pracuje s kódem. Podklad a zásady modulu jsou v `materialy/godot/zdroj/gdscript-godot4.md` (shrnutí oficiální dokumentace Godotu 4 s odkazy).

- **207 úloh ve 12 tématech (63 typu „Napiš kód“):** proměnné a typy, operátory, podmínky a `match`, cykly, funkce, pole, slovníky, řetězce, skript uzlu, vstup a pohyb, signály a `await`, scény a třídy.
- **Typy úloh:**
  - Co vypíše kód (výběr, číslo, krátká odpověď).
  - Doplň kód (`cloze` přímo v bloku kódu).
  - Najdi chybu (`spot` po řádcích).
  - Seřaď řádky (`order`).
  - Napiš kód (`text` s `codeAnswer: true`): Tab odsazuje a **Porovnat s řešením** ukáže tvůj kód vedle vzorového.
- **Zápisy z Godotu 3** (`onready`, `yield`, `move_and_slide(velocity)`…) se objevují jen jako chyby k nalezení.
- **12 studijních přehledů** (`godot-*` v `data/study_guides.js`) s ukázkami kódu.

## Zápisy 2. ročníku z Notionu

Otázky ze zápisů v Notionu (databáze Zápisy 2.D, 2026/2027) jsou v samostatných souborech `data/*_2_rocnik_*.js` a dalších, aby se nemíchaly se staršími moduly. Každý soubor má podklad a mapu stránek → témat v `materialy/<předmět>/zdroj/notion-*.md`:

| Předmět | Soubor | Úloh | Témata |
|---|---|---|---|
| Počítačové sítě | `site_2_rocnik_exercises.js` | 118 | Ethernet, ARP, zapouzdření a ping, DHCP, domácí síť a vzdálená pomoc, adaptéry ve Windows, porty a sockety, switche a VLAN |
| Anglický jazyk | `anglictina_exercises.js` | 132 | předpony, první podmínka, spojovací výrazy, svět práce, žádost o zaměstnání |
| Vývoj webových aplikací | `vwa_2_rocnik_exercises.js` | 62 | HTTP kódy, jednostránkový web a formuláře, programovací jazyky, SWOT/TOWS, GitHub Desktop a Render |
| Operační systémy | `osy_2_rocnik_exercises.js` | 50 | CMD, místní a doménové účty, net user a PowerShell, PowerShell v praxi, hromadné účty, Mark of the Web |
| Občanská nauka | `obcanska_nauka_exercises.js` | 36 | osobnost, motivace, učení |
| Ekonomika | `ekonomika_exercises.js` | 32 | výroba a výrobní činitelé, reprodukční proces a trh |
| Počítačová grafika | `pgr_letak_exercises.js` | 18 | tiskový leták v Affinity |
| Databáze | `zdb_sql_server_exercises.js` | 18 | MS SQL Server |
| Programování | `programovani_specifikace_exercises.js` | 18 | specifikace počítače |
| Němčina | `nemcina_doplneni_exercises.js` | 15 | doplnění předložek, časových intervalů a předpon do stávajících témat |

Stránky, které už stránka pokrývala (ČJL – literární období, CIT – číselné soustavy, ZDB – základy SQL, VWA – osobnosti), se nezdvojovaly. V Notionu zatím nejsou zápisy z HW, KYB, ELE, MAT, TVZ a PRA.

## Procvičování na konkrétní test

Pro přípravu na konkrétní písemku vzniká samostatná stránka v kořeni (`test-<předměty>-<datum>.html`): jeden HTML soubor s CSS i JS uvnitř, bez frameworků a bez instalace. Funguje offline na PC i na mobilu.

**Pravidlo: procvičování na test obsahuje vždy kartičky a kvíz** a k tomu všechno další, co se k látce hodí. Standardní výbava:

- **Tahák** ke každému tématu: stručné shrnutí v odrážkách a tabulkách.
- **Kvíz** ke každému tématu: výběr ze 4 možností, doplňování s tolerantní kontrolou (viz pravidlo „Kontrola psaných odpovědí“ níže) a otevřené otázky se sebehodnocením. Hned po odpovědi správně / špatně, správná odpověď a vysvětlení proč. Na konci skóre, seznam chyb, „Zopakovat chyby“ a „Znovu“.
- **Kartičky**: otočení kliknutím nebo mezerníkem, „Umím“ / „Ještě ne“, neznámé karty se vrací na konec.
- **Zkušební test** napříč tématy (asi 25 otázek, váha podle toho, co bude v testu nejvíc), volitelně ostrý režim bez průběžné kontroly.
- **Moje chyby**: špatně zodpovězené otázky se ukládají a dají se procvičit znovu.
- Nejlepší skóre v `localStorage`, ovládání klávesnicí (1–4, Enter, mezerník, šipky), funguje od šířky 360 px.
- Obsah jen ze zápisů v Notionu (u literatury nic navíc z učebnic, u gramatiky jen to, co v zápisech je). Látku mimo zápisy přidávat jen na výslovné přání (u testu 19. 11. will / going to). Před stavbou stránky zápisy zkontrolovat přímo v Notionu. U gramatiky má každá otázka jedinou správnou možnost.

**Pravidlo: každý test se přidá do sekce „Procvičování na testy“ na hlavní stránce.** Sekce je na úvodu hned pod úvodním panelem. Řadí nadcházející testy podle data, u nejbližších ukazuje „dnes“ / „zítra“. Proběhlý test zůstane mezi kartami (se štítkem „proběhl“) ještě **týden po termínu**, pak se schová pod rozbalovací „Starší testy“. Stránka testu zůstává na webu a ze „Starších testů“ se na ni dá pořád proklik. Když žádný test nečeká, sekce ukáže „Teď žádný test nečeká“. Délku týdne mění konstanta `HIDE_AFTER_DAYS` v `test-prep.js`.

- Seznam testů: `data/test_prep.js` (pole `window.TEST_PREP`). Nový test = nový záznam s poli `soubor`, `nazev`, `datum` (`RRRR-MM-DD`), `predmety` (názvy přesně jako v Procvičovně, určují barvu), `popis`, `otazek`, `karticek`.
- Stránky od bota: `data/test_prep_auto.js`. Soubor přepisuje bot, ručně se neupravuje (viz „Bot na testy“).
- Vykreslení: `test-prep.js`, vzhled v `appearance.css` (sekce „Procvičování na testy“).
- Po změně `data/test_prep.js` nebo `appearance.css` zvyš `?v=` u odkazu v `index.html`, jinak prohlížeč může držet starou verzi.

**Pravidlo: stránka na test má stejný design jako hlavní stránka.** Styl jde z hlavní stránky na stránku testu, ne naopak:

- stejné tokeny jako `appearance.css` (vzhled „Aurora“): barvy, písma Geist / Bricolage Grotesque / JetBrains Mono, pozadí s aurorou, karty, tlačítka, ukazatel průběhu;
- světlý i tmavý motiv se stejným klíčem `procvicovna-theme` v `localStorage`, takže přepnutí platí pro obě stránky;
- barvy předmětů stejné jako na hlavní stránce (např. Literatura, Anglický jazyk);
- v hlavičce logo „Procvičovna“ a drobečková navigace s odkazem zpět na `index.html`;
- **favikona na každé stránce**: stejná ikona jako `favicon.svg`. Ve stránce testu je vložená přímo do `<head>` jako `data:` URI, aby fungovala i offline a bez dalších souborů;
- CSS je kvůli offline použití zkopírované přímo do stránky. Když se změní tokeny v `appearance.css`, uprav je i ve stránkách testů a v šabloně bota `bot/sablona.html`.

**Pravidlo: procvičování na test se počítá do denní série.** Každá odpověď v kvízu i každá kartička („Umím“ / „Ještě ne“) přičte 1 k dnešku v `procvicovna-activity:v1` v `localStorage`, stejně jako odpověď na hlavní stránce. Ta z toho počítá „dní v řadě“ i graf týdne. Klávesy `1`–`4` se berou podle fyzické klávesy (`e.code`), takže fungují i na české klávesnici (`+ ě š č`).

**Pravidlo: zvuky na stránce testu.** Krátké tóny skládá prohlížeč sám (Web Audio API, modul `Sound` ve stránce), žádné zvukové soubory. Otočení kartičky = jemný švih, Umím / správně = „ding-ding“, Ještě ne / špatně = měkký nižší tón, všechny kartičky hotové nebo výsledek od 90 % = fanfára, výsledek 50–89 % = krátký tón, pod 50 % ticho. V ostrém režimu testu je během testu ticho. Přepínač 🔊 je v hlavičce vedle motivu, klávesa `M`; stav se pamatuje v `procvicovna-sound` v `localStorage` (výchozí zapnuto, při omezení pohybu v systému vypnuto). Každá nová stránka testu má zvuky taky.

**Pravidlo: kontrola psaných odpovědí (doplňovačky).** Kontrolu dělá `Norm.check()` ve stránce testu. Správnou odpověď nesmí shodit drobnost v zápisu, špatná ale projít nesmí.

- **Vždy:** nezáleží na velikosti písmen, diakritice, interpunkci, uvozovkách, mezerách ani na typu apostrofu (`’` = `'`).
- **Čeština:** u odpovědí od 6 znaků se uzná překlep o jeden znak a stránka ukáže správný tvar. U jmen (`name: 1`) stačí příjmení.
- **Angličtina** se kontroluje ve dvou krocích:
  1. **Přesně:** zkratky se rozepíšou a porovnají (`don't` = `do not`, `won't` = `will not`, `'ll` = `will`, `'s` = `is` / `has`, `'d` = `would` / `had`). Podmět na začátku nevadí (`I don't get` = `don't get`).
  2. **Bez apostrofů**, když přesná shoda nevyjde: zkratka napsaná bez apostrofu se doplní (`dont`, `doesnt`, `isnt`, `arent`, `wont`, `cant`, `Im`, `Ive`, `youre`, `theyre`, `shes`, `thats`, `ll get` …). „ill“, „hell“ a „shell“ se doplní na I'll / he'll / she'll jen na začátku odpovědi, „Ill“ s velkým I kdekoli. Pak se porovná i se správnou odpovědí bez apostrofů. Odpověď se uzná a pod ní se ukáže *„Uznáno – jen se píše s apostrofem: don't get.“*
- **Nedoplňují se** slova, která bez apostrofu znamenají něco jiného: `its`, `were`, `well`, `id`, `wed` a uprostřed věty ani malé `ill` (nemocný), `hell`, `shell`. Otázka, která zkouší právě rozdíl `its` × `it's` nebo `were` × `we're`, by proto potřebovala výběr z možností, ne doplňovačku.
- **Jiný tvar dál neprojde:** „doesnt get“ ani „wont get“ se za „don't get“ neuzná.
- **Uvádět všechny správné tvary:** když je víc správných odpovědí (`are going to have | are having`, `isn't | there isn't`, `résumé | resume`), musí být všechny v poli odpovědí.

**Pravidlo: před nahráním stránky testu zkontrolovat všechny otázky a odpovědi.**

- Přečíst všechny otázky, odpovědi, vysvětlení i kartičky: odpověď je správná a podle zápisů. U výběru z možností nesmí být žádná špatná možnost obhajitelná jako správná (např. „Nosticovo → Stavovské → Tylovo“ byla historicky napůl pravda, proto byla vyměněna).
- U každé doplňovačky skriptem (Node) ověřit, že projde každá uvedená odpověď: přesně, velkými písmeny, s tečkou na konci a v angličtině i bez apostrofů a rozepsaná. Zároveň ověřit, že neprojde odpověď z jiné otázky stejného předmětu.

| Stránka | Test | Obsah |
|---|---|---|
| [`test-cj-aj-2026-11-19.html`](test-cj-aj-2026-11-19.html) | ČJ a AJ, čt 19. 11. 2026 | ČJ: romantismus, 6 témat, 148 otázek jen ze zápisů. AJ: 5 témat, 189 otázek, nejvíc will / going to (53) a první podmínková věta (46). U obou i „Všechna témata“ (kvíz ze všech otázek, celý tahák, všechny kartičky) |
| [`test-eko-zdb-2026-12-11.html`](test-eko-zdb-2026-12-11.html) | EKO a ZDB, pá 11. 12. 2026 | EKO (nabídka, poptávka, trh, cena): 5 témat, 110 otázek a 44 kartiček, nejvíc rovnovážná cena (22, v taháku graf nabídky a poptávky) a typy trhu a konkurence (38). Prostá / rozšířená / zúžená reprodukce a rozdělování jsou jen „Souvislost“ a do zkušebního testu nejdou. ZDB (MS SQL Server – klíčové komponenty, systémové databáze): 6 témat, 141 otázek a 63 kartiček, nejvíc služby Engine / Agent / Browser (28) a systémové databáze (35); edice jsou doplňující. Doplňovačky s čísly portů mají `exact: 1` (bez tolerance překlepu, aby TCP 1434 neprošlo za 1433) |
| [`test-hw-kyb-2026-12-14.html`](test-hw-kyb-2026-12-14.html) | HW a KYB po 14. 12. 2026, OSY přesunuté na st 16. 12. 2026 (na hlavní stránce samostatná karta s odkazem `#/osy`, datum testu u předmětu v `DATA.osy.when`) | Zdroj: prezentace v OrgPadu („Hardware 2. ročník“, „KYBEZ 2. ročník“, „OSY - 2. ročník“) – obsah z celé mapy k daným tématům, včetně tabulek, které jsou v OrgPadu jen jako obrázky. HW: 6 témat (Wi-Fi, NFC, RFID, parametry monitorů, LCD / LED / OLED, grafická karta), 157 otázek a 91 kartiček. KYB: 6 témat (služba a SCM, typy spouštění a stavy, účty služeb, systémové a síťové služby, bezpečnostní a aktualizační služby, oprávnění NTFS), 140 otázek a 81 kartiček; ve zkušebním testu nejvíc NTFS (6). Frekvence, rozlišení a zkratky v doplňovačkách mají `exact: 1`. OSY (UEFI, i podle zápisu UEFI v Notionu): 5 témat (pojmy, čip a jeho obsah, fáze SEC/PEI/DXE/BDS, zavádění Windows/Linuxu a BCD, Secure Boot PK/KEK/db/dbx), 129 otázek a 69 kartiček |
| [`test-psi-2026-12-16.html`](test-psi-2026-12-16.html) | PSI, st 16. 12. 2026 | Zdroj jen OrgPad mapy „Počítačové sítě - 2. ročník 26/27“ a „Počítačové sítě - 1. ročník“ (tabulky portů a PoE jsou v OrgPadu jen obrázky). Všechno v jedné záložce, 7 témat podle zadání testu: switch (i z 1. ročníku – aktivní prvek, linková vrstva, PoE switch, rámec), MAC / CAM tabulka, bezpečnost switche (port security, DHCP snooping, DAI, 802.1X), access × trunk a VLAN, konfigurace switche (CLI), porty, sockety; 239 otázek a 118 kartiček. Ve zkušebním testu nejvíc MAC / CAM tabulka (5) a bezpečnost (5). Čísla portů a rozsahy v doplňovačkách mají `exact: 1`. Zápis na písemku je i v Notionu (stránka „Test z PSI“) |
## Studijní přehledy

Na úvodu je odkaz **Nejdřív si připomenout učivo**, během režimu Učení také **Připomenout učivo**. Knihovna obsahuje 46 stručných přehledů pokrývajících všech šestnáct předmětů. Není úplnou učebnicí všech témat. Obsahuje výklad, příklady, časté chyby a odkaz na podklad. Lze filtrovat podle předmětu a vyhledávat i bez diakritiky.

**Procvičit téma** otevře novou sadu v režimu Učení pro konkrétní předmět a téma, s vymazaným hledáním a filtry typu a obtížnosti. Velikost sady odpovídá aktuální volbě. Při pouhém otevření přehledů ze studia se odpovědi nemění; **Zpět k rozpracované sadě** obnoví původní obrazovku bez překreslení otázek.

Obsah se upravuje v `data/study_guides.js`, rozhraní v `study-guides.js` a styly v `study-guides.css`. Soubory se načítají přímo z HTML; nevyžadují backend, build ani externí službu. Podklady Pythonu a sítí zahrnují aktivní katalog úloh; ostatní přehledy využívají dodané studijní materiály.

Kontrola zdrojových cest, unikátních ID, pokrytí předmětů a vazeb na otázky:

```bash
node scripts/validate_study_guides.js
```

## Výběr témat a mobilní ovládání

Kliknutí na předmět otevře karty jeho témat, včetně volby Všechna témata. Karty předmětů mají vlastní popisy. Rychlé procvičování na úvodu vytváří pět otázek ze všech předmětů. Procvičit chyby vychází z lokální historie a posledních kontrol; opravené chyby se vyřazují.

Na mobilu je výchozí zobrazení **Jedna otázka**, na desktopu **Celá sada**. Volbu lze změnit u průběhu sady a ukládá se v tomto prohlížeči. Předchozí/Další mění viditelnost otázky bez překreslení, takže zůstávají odpovědi, kód i pořadí položek. Dokončit test / Zobrazit shrnutí sady jsou dostupné vedle průběhu mimo sbalené Nastavení sady.

**Pokračovat v sadě** obnoví poslední rozpracovanou sadu včetně filtrů, režimu, aktuální otázky, odpovědí, rozepsaného kódu, párování, řazení a třídění. Ukládání používá `localStorage`, bez backendu nebo účtu. Platí pro tento prohlížeč; po smazání jeho dat nebo při nedostupném úložišti nelze sadu obnovit. Nová sada nahradí předchozí rozpracovanou sadu. Dokončený test se již nenabízí k pokračování.

Rozhraní a ukládání spravují `study-ux.js` a `study-ux.css`. Doporučení k obsahu úloh jsou v `docs/OTAZKY_DOPORUCENI.md`.

Společný vzhled je v `appearance.css`, načítaném za styly jednotlivých modulů. Obsahuje barvy obou motivů, karty s SVG ikonami, typografii, zvýraznění vybrané odpovědi a mobilní rozložení. Úvod zdůrazňuje jednu hlavní akci: rychlou sadu, nebo pokračování v rozpracované sadě. Pokračování a procvičení chyb se zobrazují, když jsou dostupné.

Než se stáhnou data (přes 1 MB skriptů v `data/`), ukazuje úvod načítací kostry (skeleton): šedé bloky místo statistik, pokroku, karty testu, pásu témat a karet předmětů. Kostry jsou přímo v `index.html` uvnitř kontejnerů `#testCards`, `#topicMarquee` a `#subjectCards` a skripty je samy přepíšou skutečným obsahem; styly jsou v `appearance.css` (sekce „Načítání: kostry“). Když se změní vzhled karet, uprav podle nich i kostry. Motiv se nastavuje hned v `<head>`, aby kostry neblikly v tmavém motivu.

Aktuální runtime obsahuje 1811 úloh v 16 předmětech, z toho 280 v Němčině, 499 ze zápisů 2. ročníku v Notionu a 207 v modulu Godot. Přesné rozdělení podle předmětu a typu vypíše `node scripts/validate_questions.js`; počty na webu se odvozují přímo z aktivních dat.

Modul **elektrotechnika** pokrývá elektrický proud, Ohmův zákon, rezistivitu a odpor vodiče a závislost odporu na teplotě. Obsahuje výběr odpovědí, přiřazování, výpočty, třídění, scénář a krátké vysvětlení s vlastní kontrolou. Přepis dodaných poznámek je v `materialy/elektrotechnika/zdroj/elektrotechnika.md`. U neúplného příkladu s měděným vinutím je pro výpočet výslovně zadáno zaokrouhlení α = 0,004 K⁻¹; tato hodnota na fotografii chybí.

V elektrotechnice tlačítko **Generovat nové příklady** vytváří šest výpočtů s náhodnými hodnotami podle zvoleného tématu a obtížnosti. Je dostupné pro typ Všechny typy nebo Výpočet a podtéma Všechna podtémata nebo Výpočty. Nová sada obsahuje generované příklady; velikost omezuje aktuální volba velikosti sady. Zadání zahrnují všechny potřebné hodnoty a řešení s dosazením. Kontrola generátoru: `node scripts/test_elektrotechnika_generator.js`.

## Bot na testy

Bot každý den odpoledne přečte databázi „Testy & úkoly“ v Notionu. Pro test do 5 dnů vytvoří ze zápisů stejnou stránku, jako jsou ty ručně dělané, přidá ji do sekce „Procvičování na testy“ a pošle odkaz na Discord. Další dny posílá odkaz na **Dnešní dávku** (10 otázek, nejdřív ty zkažené), den před testem na Moje chyby a zkušební test. Ručně vytvořenou stránku nikdy nepřepíše, jen na ni pošle odkaz.

Běží na GitHub Actions a otázky píše Gemini, obojí zdarma. Nastavení, limity a řešení potíží: [`docs/BOT.md`](docs/BOT.md). Kontrola: `node --test "bot/testy/*.test.mjs"`.

Testy a úkoly jde do Notionu zapisovat i z Discordu (`/pridej zítra test z matiky`), zeptat se, kdy se píše (`/kdy píšeme ze PSI`), mazat (`/smaz test z matiky`) a nechat si poslat odkaz na zápis (`/zapis PSI porty`). Bot navíc drží kanál s kalendářem a každý den dá otázku z IT předmětů z tohohle webu, i s žebříčkem a sérií (`/kviz`, `/zebricek`, `/serie`). Zapnutí a popis: [`discord_bot/README.md`](discord_bot/README.md).

### Úprava zpráv bota

Všechno, co bot píše na Discord (oznámení, kalendář, odpovědi na příkazy, nápověda), se dá přepsat v editoru: dvojklik na `upravit-texty.cmd`. Otevře se stránka s náhledem, která běží jen na tvém počítači (potřebuje Node.js 24 a Git).

- Klikneš na větu v náhledu a přepíšeš ji. Ukládá se to samo do `texty/upravene.json`, **Vrátit původní** vrátí výchozí znění.
- Věci ve složených závorkách, třeba `{pocet}`, doplňuje bot sám. Text s neznámou závorkou, prázdný nebo moc dlouhý se neuloží a editor řekne proč.
- **Nasadit** pošle na GitHub jen změněné texty. Odpovědi na příkazy a kalendář se změní asi za minutu, denní oznámení při příštím odeslání.

Výchozí znění je v `texty/vychozi.json`. Nový text do něj přidej s popisem, v kódu ho použij přes `t('klíč', { hodnoty })` a ukázku přidej do `texty/sceny.mjs`. Kontrola: `node --test "texty/testy/*.test.mjs"`.

## Struktura projektu

```text
procvicovna-github/
│
├── index.html                         # vstupní stránka GitHub Pages + CSS
├── app.js                             # UI, filtry, session, kontrola odpovědí
├── appearance.css                     # vzhled „Aurora“ (barvy, typografie, animace, světlý/tmavý motiv)
├── effects.js                         # efekty, osobní pokrok, denní série, rychlý start a paleta Ctrl+K
├── test-prep.js                       # sekce „Procvičování na testy“ na úvodu
├── test-*.html                        # samostatné stránky na konkrétní testy (stejný design jako úvod)
├── data/                              # AKTIVNÍ runtime data (načítá index.html)
│   ├── exercises.js
│   ├── network_exercises.js
│   ├── literature_exercises.js
│   ├── cislicova_technika_exercises.js
│   ├── pocitacova_grafika_exercises.js
│   ├── elektrotechnika_exercises.js
│   ├── kyberneticka_bezpecnost_exercises.js
│   ├── hardware_exercises.js
│   ├── operacni_systemy_exercises.js
│   ├── nemcina_exercises.js
│   ├── site_2_rocnik_exercises.js       # 2. ročník z Notionu (PSI)
│   ├── vwa_2_rocnik_exercises.js        # VWA
│   ├── pgr_letak_exercises.js           # PGR
│   ├── osy_2_rocnik_exercises.js        # OSY
│   ├── zdb_sql_server_exercises.js      # ZDB
│   ├── programovani_specifikace_exercises.js  # PRG
│   ├── nemcina_doplneni_exercises.js    # NEJ
│   ├── anglictina_exercises.js          # ANJ
│   ├── ekonomika_exercises.js           # EKO
│   ├── obcanska_nauka_exercises.js      # OBN
│   ├── godot_exercises.js               # Godot – samostudium GDScriptu
│   ├── study_guides.js
│   ├── test_prep.js                     # seznam stránek na testy pro úvod
│   └── test_prep_auto.js                # totéž pro stránky od bota (přepisuje bot)
│
├── bot/                               # bot, který z Notionu připraví stránku na test (docs/BOT.md)
├── .github/workflows/bot-na-testy.yml # denní spouštění bota
├── discord_bot/                       # zapisování do Notionu a denní kvíz na Discordu (discord_bot/README.md)
├── .github/workflows/discord-bot.yml  # jeho nasazení na Cloudflare
├── texty/                             # znění všech zpráv obou botů a editor na ně
├── upravit-texty.cmd                  # spustí editor zpráv
│
├── scripts/
│   └── validate_questions.js          # validace všech aktivních dat
│
├── materialy/                         # ZDROJOVÉ MATERIÁLY A GENERÁTORY
│   ├── programovani/
│   │   └── zdroj/seznam_osobnosti.txt
│   ├── literatura/
│   │   └── zdroj/literatura.md
│   ├── cislicova-technika/
│   │   └── zdroj/ciselne_soustavy.md
│   ├── pocitacove-site/
│       ├── zdroj/
│       │   ├── pocitacove-site-1-rocnik.canvas
│       │   └── zpracovani/
│       │       ├── canvas_dump.txt
│       │       ├── canvas_clean_nodes.txt
│       │       ├── nodes_json.json
│       │       └── nodes_summary.txt
│       ├── generatory/
│       │   ├── build_part1.js
│       │   ├── build_part2.js
│       │   ├── build_part3.js
│       │   ├── build_part4.js
│       │   └── build_part5.js
│       └── vystupy/
│           ├── exercises_part1.json
│           ├── exercises_part2.json
│           ├── exercises_part3.json
│           ├── exercises_part4.json
│           └── exercises_part5.json
│   └── pocitacova-grafika/
│       └── zdroj/
│           ├── rastrová-vektorová-grafika.md
│           └── media/
│               ├── export-grafiky-affinity.png
│               └── rastrová-vektorová-grafika.png
│
├── archiv/                            # pomocné/legacy kopie, NENÍ to runtime
│   └── puvodni-koren/
│       ├── README.txt
│       ├── README_upravena_verze.md
│       ├── ...
│       ├── generatory/
│       └── vystupy/
│
├── favicon.svg                        # ikona webu; musí ji mít každá HTML stránka (stránky testů vloženou jako data URI)
├── .nojekyll
├── README.md
└── docs/
    ├── STRUKTURA.md
    └── TYPY_OTAZEK.md
```

### Co je aktivní

Aktivní web tvoří `index.html`, `app.js`, moduly `study-ux.js` a `study-guides.js`, styly a soubory v `data/`. Kontroly jsou v `scripts/`. `index.html` načítá otázky v tomto pořadí:

```html
<script src="data/exercises.js"></script>
<script src="data/network_exercises.js"></script>
<script src="data/literature_exercises.js"></script>
<script src="data/cislicova_technika_exercises.js"></script>
<script src="data/pocitacova_grafika_exercises.js"></script>
<script src="data/elektrotechnika_exercises.js"></script>
<script src="data/kyberneticka_bezpecnost_exercises.js"></script>
<script src="data/hardware_exercises.js"></script>
<script src="data/operacni_systemy_exercises.js"></script>
<script src="data/nemcina_exercises.js"></script>
<script src="app.js"></script>
```

`app.js` pak spojí globální pole `EXERCISES`, `NETWORK_EXERCISES`, `LITERATURE_EXERCISES`, `DIGITAL_TECHNICS_EXERCISES`, `PC_GRAPHICS_EXERCISES`, `ELECTROTECHNICS_EXERCISES`, `CYBERSECURITY_EXERCISES`, `HARDWARE_EXERCISES`, `OPERATING_SYSTEMS_EXERCISES` a `GERMAN_EXERCISES` do jednoho seznamu.

Modul **Kybernetická bezpečnost** obsahuje 110 otázek v 11 tématech z OrgPadu KYBEZ 2. ročník: výběr, praktické scénáře, více odpovědí, přiřazování a otevřená vysvětlení s vlastní kontrolou. Každá otázka má řešení a obtížnost. Zdrojový export a vymezení pokrytí jsou v `materialy/kyberneticka-bezpecnost/zdroj/`.

Modul **Hardware** obsahuje 150 otázek v 15 tématech z OrgPadu Hardware 2. ročník. Vedle výběru, scénářů, více odpovědí, přiřazování a otevřených vysvětlení zahrnuje výpočty a řazení navazujících kroků. Podklad a obsahová zpřesnění jsou v `materialy/hardware/zdroj/`, dvě stručná opakování v knihovně učiva.

Modul **Operační systémy** obsahuje 100 otázek v 10 tématech z OrgPadu OSY 2. ročník: souborové systémy, ACL, EFS, kvóty, VSS a práce s PowerShellem. Zdroj a zpřesnění jsou v `materialy/operacni-systemy/zdroj/`; knihovna doplňuje dva přehledy k NTFS ACL a pipeline.

Modul **Němčina** vychází z obou dodaných stránek Notion pro lekci 6 – Mein Tagesablauf. Obsahuje **265 úloh v 7 tématech**, včetně samostatné otázky pro všech **133 položek slovníčku** (strany 74–83, doplňkové výrazy i šest zkratek do zpráv). Další úlohy procvičují členy, množné číslo, čas, slovesa, slovosled, zájmena a domlouvání schůzky. Používá výběr, více odpovědí, přiřazování, doplňování, scénáře a vlastní vyjádření. Otevřené překlady a vlastní věty jsou self-check; jednoznačné tvary mají automatickou kontrolu včetně přehlásek. Slovní zásoba má vlastní kartu tématu, takže ji lze procvičovat odděleně od gramatiky. Čtyři studijní přehledy jsou v knihovně učiva. Úplnost slovníčku proti uloženému podkladu ověřuje `node scripts/test_nemcina.js`.

### Co je v `archiv/`

V archivu jsou ponechány starší kořenové generátory, dílčí JSON a diagnostické výpisy, aby se nic podstatného ze vstupního balíku neztratilo. **Na web se nenačítají.**

Duplicitní `.canvas` kopie byly záměrně sloučeny: všech osm kopií ve vstupním ZIPu mělo stejné binární SHA-256. Zachována je jedna čistě pojmenovaná kopie:

```text
materialy/pocitacove-site/zdroj/pocitacove-site-1-rocnik.canvas
```

## UI a ovládání

Úvodní stránka zachovává barevné rozlišení sedmi předmětů: Programování, Vývoj webových aplikací, Databáze, Počítačové sítě, Literatura, Číslicová technika a Počítačová grafika. Výchozí motiv je tmavý; tlačítkem **Světlý motiv** lze přepnout světlé barvy a volba se ukládá lokálně.

Ve studiu je vyhledávání, pět filtrů a volba velikosti sady seskupena do sbalitelného panelu **Nastavení sady**. Panel je při vstupu standardně zavřený. Průběh sady je na desktopu sticky, na mobilu zůstává běžnou součástí stránky a v zobrazení Jedna otázka se při scrollování připíná menší navigace Předchozí / Další. Nová sada, řešení a generování jsou v Nastavení sady; shrnutí a dokončení testu jsou přímo u průběhu.

U kódových úloh jsou čísla řádků, zvýraznění syntaxe a klávesa **Tab** vkládající 4 mezery; **Shift+Tab** odebírá jedno odsazení. Na mobilu je tlačítko **Zkontrolovat** připnuté dole a toastové hlášky se zobrazují nad touto lištou, aby se navzájem nezakrývaly. Po dokončení sady lze vytvořit novou sadu pouze z úloh, které byly skutečně zodpovězené špatně.

## Datový formát úloh

Každá úloha musí mít:

```js
{
  subject: 'Číslicová technika',
  topic: 'Číselné soustavy',
  subtopic: 'Základy',
  id: 'ct-zaklady-001',
  type: 'choice',
  title: '...',
  question: '...'
}
```

Povinná pole: `subject`, `topic`, `subtopic`, `id`, `type`, `title`, `question`.

Typy aktuálně podporované aplikací:

- `choice` – jedna správná možnost (`choices` + `answer`)
- `multi` – více správných možností (`choices` + `answers`)
- `match` – párování (`pairs: [{ left, right }]`)
- `order` – řazení (`order: [...]`)
- `text` – otevřená odpověď / self-check; `codeAnswer: true` dá pole pro psaní kódu (neproporcionální písmo, Tab odsazuje) a vzorové řešení se zobrazí jako blok kódu
- `fill` – krátké doplnění (`answer`); s `autoGrade: true` nezáleží na velikosti písmen ani počtu mezer, další uznávané tvary jdou do `accept: [...]`
- `number` – číselná odpověď (`answer`)
- `code` – spuštění Pythonu (`starterCode`, `solution`, `expectedOutput`)
- `conversion` – převod mezi číselnými soustavami (`value`, `fromBase`, `toBase`, `answer`)
- `scenario` – praktický scénář + jedna správná volba (`scenario`, `choices`, `answer`)
- `diagnostic` – označení všech chybných položek (`items`, `answerIds`)
- `classification` – zařazení více položek do kategorií (`categories`, `items`)
- `compare` – porovnání dvou stran podle více kritérií (`leftLabel`, `rightLabel`, `criteria`)
- `image-choice` – obrazová otázka s výběrem (`image`, `imageAlt`, `choices`, `answer`)

Podrobně popsané principy, datové struktury, validace a ukázky jsou v [`docs/TYPY_OTAZEK.md`](docs/TYPY_OTAZEK.md).

### `conversion` – nový typ úlohy

Používá se pro úlohy z číslicové techniky, kde se převádí číslo mezi základy.

```js
{
  subject: 'Číslicová technika',
  topic: 'Převody mezi soustavami',
  subtopic: 'Do dvojkové soustavy',
  id: 'ct-prevody-001',
  type: 'conversion',
  title: 'Převod z desítkové do dvojkové',
  question: 'Převeď číslo 45 z desítkové do dvojkové soustavy.',
  value: '45',
  fromBase: 10,
  toBase: 2,
  answer: '101101',
  solution: '45₁₀ = 101101₂; lze ověřit Hornerovým schématem nebo postupným dělením dvěma.',
  hint: 'Postupuj od dělení základem 2 a čti zbytky odspodu.'
}
```

Aplikace při kontrole ignoruje mezery a velikost písmen, takže `2a`, `2A` i `2 A` se pro hexadecimální výsledek chovají stejně.

## Obsah číslicové techniky

Modul `data/cislicova_technika_exercises.js` vychází z dodaných poznámek o:

- základech číselných soustav,
- binární, čtyřkové, osmičkové, desítkové a šestnáctkové soustavě,
- symbolech A–F v hexadecimální soustavě,
- převodu do dekadické soustavy,
- Hornerově schématu,
- převodu z dekadické do dvojkové soustavy,
- postupném dělení základem a čtení zbytků,
- kontrole výsledku převodu.

Nové úlohy jsou záměrně rozdělené mezi `choice`, `multi`, `match`, `order`, `number` a `conversion`, aby procvičování nebylo jen výběr z možností.

## Kontrola dat

Z kořene projektu:

```bash
node scripts/validate_questions.js
```

Regrese pravidla pro řazení podle materiálu:

```bash
node scripts/test_question_rules.js
```

Validator kontroluje mimo jiné:

- unikátní ID v celém projektu,
- povolené typy úloh,
- povinná pole,
- správné vazby u `choice`, `multi`, `match`, `order` a `conversion`,
- číselné odpovědi u `number`,
- `expectedOutput` a `solution` u `code`.

## Kontrola syntaxe

```bash
node --check app.js
node --check data/exercises.js
node --check data/network_exercises.js
node --check data/literature_exercises.js
node --check data/cislicova_technika_exercises.js
node --check scripts/validate_questions.js
```

Generátory lze kontrolovat stejně:

```bash
node --check materialy/pocitacove-site/generatory/build_part1.js
# … až build_part5.js
```

## Ověření webu

Web je statický. Pro lokální test je lepší použít HTTP server než `file://`:

```bash
python -m http.server 8000
```

Potom otevři `http://localhost:8000/`.

Zkontroluj alespoň:

1. Úvodní stránka a všechny předměty.
2. Filtry předmětu, tématu, podtématu a typu úlohy.
3. Náhodné sady 5 / 10 / 15 / vše.
4. `choice`, `multi`, `match`, `order`, `text`, `fill`, `number`, `code` a `conversion`.
5. Enter jako zkratku pro kontrolu (u `code` musí Enter zůstat nový řádek).
6. Reset odpovědí a řešení.
7. `×` v řadicích úlohách – odstraní konkrétní vybranou položku a znovu ji zpřístupní v paletě.
8. Mobilní šířky 320, 375 a 390 px bez horizontálního přetečení.

## Režimy procvičování a nové funkce

Aplikace je určená pro sdílení více lidmi. Osobní výsledky proto nejsou spojeny s účtem ani posílány na server.

### Filtry

V režimu procvičování lze kombinovat:

- předmět,
- téma,
- podtéma,
- typ úlohy,
- obtížnost 1–5.

Úlohy z existujících dat bez explicitního `difficulty` dostanou při načtení automaticky odvozenou obtížnost. Pokud je `difficulty` uvedeno přímo v datu, musí být celé číslo 1–5.

### Učení vs. Test

**Učení** vyhodnocuje jednotlivé odpovědi ihned a dovoluje zobrazit řešení. V záhlaví je také tlačítko **Zobrazit shrnutí sady**, takže lze průběžné výsledky zobrazit i před dokončením všech úloh. Po zodpovězení celé sady se shrnutí zobrazí automaticky.

**Test** schová nápovědy a řešení, průběžně neukazuje správnost a odpovědi pouze zaznamenává. Výsledek se zobrazí po tlačítku **Dokončit test**. U kódových úloh je potřeba program před dokončením spustit, aby ho bylo možné zahrnout do výsledku.

### Generované úlohy

V předmětu **Číslicová technika** lze tlačítkem **Generovat nové příklady** vytvořit nové varianty zejména pro převody soustav a Hornerovo schéma. Tyto úlohy jsou vytvořené pouze v runtime pro aktuální relaci, nepřepisují zdrojová data a mají označení `generováno`.

Generování respektuje vybranou obtížnost, pokud je filtr nastavený konkrétně. Nové příklady se zapojují do aktuálního poolu a mohou být součástí běžné náhodné sady.

### Lokální statistika konkrétní sady

Po dokončení celé sady se zobrazí. V režimu **Učení** lze stejné shrnutí zobrazit také ručně tlačítkem **Zobrazit shrnutí sady**, i když ještě nejsou zodpovězené všechny úlohy. Při další odpovědi se staré shrnutí obnoví až podle aktuálního stavu sady.

Shrnutí obsahuje:

- celkové skóre z hodnotitelných úloh,
- počet zodpovězených úloh,
- počet otevřených `text` self-checků,
- rozpad výsledku podle témat.

Výsledky posledních sad se ukládají pouze do `localStorage` v konkrétním prohlížeči. Server, GitHub Pages ani ostatní návštěvníci k nim nemají přístup. Aplikace nevyžaduje přihlášení.

## UI a ovládání

UI je navržené jako sdílená školní procvičovna: bez přihlášení, bez osobního účtu a bez serverového ukládání výsledků. Novější rozhraní používá prvky, které zrychlují orientaci a zlepšují používání na mobilu.

### Režim Učení / Test

Přepínač režimu je zobrazen jako dvě výrazné volby **📘 Učení** a **📝 Test**. Druhý řádek každé volby stručně vysvětluje rozdíl mezi režimy. Tlačítko `finishSet` mění podle režimu text na **Zobrazit shrnutí sady** nebo **Dokončit test**.

### Mobilní filtry

Na šířce do 760 px jsou filtry zabalené do rozbalovacího panelu **⚙ Filtry**, aby na telefonu nezabíraly většinu obrazovky ještě před první otázkou. Panel se po změně filtru na mobilu automaticky zavře. Na desktopu zůstává otevřený.

Krátký text vedle názvu panelu zobrazuje aktivní výběr, například `Literatura · Antika +1`.

### Průběh sady

Pod volbou velikosti sady je progress bar s počtem zodpovězených úloh. Stav se přepočítává po kontrole odpovědi, u kódových úloh po spuštění programu, při změně sady a po resetu.

### Shrnutí sady

Shrnutí používá výraznější skóre a kruhový indikátor, rozpad podle témat a dvě rychlé akce: **🔁 Opakovat tuto sadu** a **🎲 Nová náhodná sada**. Výsledky zůstávají lokální.

Tyto UI změny nemění datový formát existujících úloh.

## Vzhled „Aurora“ a efekty (17. 11. 2026)

- **Úvod:** animované pozadí, velký nadpis s přechodem barev, střídající se návrh tématu (klikem se hned spustí) a počítadla úloh, předmětů a témat.
- **Karta pokroku:** prstenec „zvládnuto“ (podíl správně vyřešených úloh), **denní série**, počet správně vyřešených úloh a aktivita za posledních 7 dní. Vše se počítá z dat v tomto prohlížeči (`procvicovna-outcomes:v1`, `procvicovna-activity:v1`).
- **Rychlý start:** běžící pás všech témat – klik na téma rovnou otevře sadu. Při najetí myší se zastaví.
- **Karty předmětů a témat:** barva podle předmětu, světlo a jemný náklon pod kurzorem, ukazatel zvládnutí.
- **Paleta příkazů:** `Ctrl+K` (nebo `/`, případně ikona lupy) hledá předměty, témata a studijní přehledy i bez diakritiky; šipky a Enter.
- **Odezva při Učení:** správná odpověď = konfety, „combo“ za odpovědi v řadě a zelené zvýraznění; chyba = krátké zatřesení. V režimu **Test** se žádné efekty nezobrazují, aby neprozradily správnost. Shrnutí sady nad 80 % spustí velkou oslavu.
- `effects.js` jen naslouchá událostem `procvicovna:result` a `procvicovna:set-complete` z `app.js` a volá veřejné funkce `window.studyUX` a `window.studyGuides`. Hodnocení odpovědí nemění.
- Při zapnutém omezení pohybu (`prefers-reduced-motion`) se animace, konfety i běžící pás vypnou.

## Nové typy otázek a přepracování (17. 11. 2026)

- **Doplňovačka (`cloze`)** – doplňování pojmů do souvislého textu z nabídky nebo vpisováním.
- **Najdi chybu (`spot`)** – kliknutí na chybné slovo, tvrzení nebo řádek kódu.
- Oba typy fungují v Učení i Testu, ve filtru typu, ve statistikách, v rozpracované sadě i na mobilu (spodní tlačítko Zkontrolovat). Datový formát je popsaný v `docs/TYPY_OTAZEK.md`.
- Přepracované byly otázky, kde šlo správnou odpověď uhodnout podle délky nebo podle nesmyslných možností (144 → 10). Podrobnosti v `docs/TYPY_OTAZEK.md`, kap. 14.

## Přidávání nových předmětů

Pro nový předmět vytvoř vlastní runtime soubor v `data/`, přidej jeho `<script>` do `index.html` **před `app.js`** a přidej odpovídající globální pole do `state.exercises` v `app.js`.

Zdroj materiálu drž v `materialy/<predmet>/zdroj/`. Generátory a pomocné výstupy drž u konkrétního materiálu. Nic pracovního nenechávej v kořeni, pokud to není skutečný runtime soubor.

## Pravidla pro obsah

### Povinná pravidla při tvorbě a úpravě úloh

- **Nedávat k úlohám tagy, které přímo tvoří správnou odpověď úlohy.** Tag nesmí prozrazovat řešení ani být jen jinou podobou správné odpovědi. Tagy používej pouze jako neutrální tematické/kategoriální metadata, která nepomáhají odpověď uhodnout.
- **Nikdy se neodkazovat na přesné pořadí informací v materiálu.** Otázka nesmí vyžadovat znalost toho, co bylo v materiálu uvedeno jako první, druhé, třetí apod., ani formulace typu „podle pořadí v materiálu“, „co bylo uvedeno jako první“ nebo jinou znalost struktury či pořadí podkladového textu.
- Úlohy musí být řešitelné z pochopení tématu a z běžné znalosti pojmů, pravidel, postupů nebo konkrétního obsahu, nikoli z mechanického zapamatování pořadí v podkladech.
- Při kontrole nových úloh vždy ověř, že tagy neprozrazují správnou odpověď a že zadání není závislé na pořadí informací v žádném materiálu. Validátor toto pravidlo vynucuje jako chybu; porovnání je case-insensitive, bez diakritiky a ignoruje běžné interpunkční/Markdown odlišnosti.

- Otázky tvoř z dodaného studijního materiálu.
- Každé ID je unikátní v celém projektu.
- U `choice` je `answer` přesně jedna hodnota z `choices`.
- U `multi` jsou všechny `answers` uvnitř `choices`.
- U `match` jsou `left` i `right` unikátní v rámci úlohy.
- U `order` nejsou duplicitní položky.
- U `conversion` je základ celé číslo 2–36 a odpověď není prázdná.
- U `number` je odpověď skutečně číselná.
- U `text` je `autoGrade` povinné; `false` znamená self-check, `true` je povoleno jen pro jednoznačnou odpověď.
- U `fill` je `autoGrade` povinné; `true` jen pro jednoznačné doplnění, jinak `false` a self-check.
- **Textová/doplňovací úloha nesmí být automaticky hodnocena, pokud může mít více věcně správných formulací.** U otevřených definic, vysvětlení, důvodů, popisů nebo otázek typu „co to znamená“ nastav `autoGrade: false`. Automatickou kontrolu používej jen tam, kde je správná odpověď objektivně kanonická a jednoznačná (např. jméno konkrétní osobnosti, přesná zkratka, jednoznačný příkaz nebo přesně definovaná hodnota).
- **Příklad:** otázka „Co znamená agregace?“ nesmí automaticky označit odpověď „shromážďování dat“ jako chybnou jen proto, že kanonická odpověď je „dávání dohromady“. Taková úloha musí být self-check.
- U `code` musí existovat `solution` a `expectedOutput`.

## Poznámka k GitHub Pages

`.nojekyll` je v kořeni záměrně. Při nahrávání změn do existujícího Git repozitáře **nepřepisuj `.git`** soubory z tohoto ZIPu. Tento balík obsahuje pouze čistý projektový obsah; Git historie patří do tvého lokálního repozitáře.


## Revize UI – 30. 9. 2026

Do aplikace byly doplněny tyto uživatelské funkce:

- **Světlý motiv s přepínačem** – světlý motiv je výchozí, volba se ukládá lokálně do `localStorage` a lze přepnout na tmavý motiv. Barvy používají CSS proměnné.
- **Vyhledávání v úlohách** – hledá se v názvu, otázce, předmětu, tématu, podtématu, tazích a také v textu kódových úloh a řešení. Počet výsledků se zobrazuje dynamicky podle skutečného runtime poolu.
- **Kódové úlohy** – editor zobrazuje čísla řádků a základní zvýraznění syntaxe pro Python/JavaScript. `Tab` vloží čtyři mezery, `Shift+Tab` odebere odsazení aktuálního řádku/bloku a mimo kódový editor zůstává běžná navigace Tabem. Chyby spuštěného programu se zobrazují jako červený výstup a u Pythonu se uvádí i řádek chyby, pokud ho prostředí vrátí.
- **Sticky kontrola na mobilu** – na šířkách do 760 px je dole připnuté tlačítko **Zkontrolovat**, které kontroluje právě aktivní úlohu; aktivní úloha se určuje podle posledního dotyku/fokusu.
- **Procvičování chyb po sadě** – shrnutí sady nabízí **Procvičit jen chyby**. Tato akce vytvoří novou sadu pouze z hodnocených úloh, které byly označené jako nesprávné; otevřené textové self-checky se mezi chyby nezařazují.

### Ověření po této revizi

Při kontrole 30. 9. 2026 byly ověřeny syntaxe JS, aktivní datový validator a runtime DOM v Chromium na šířkách 320, 375, 390, 768 a 1280 px. Kontrolován byl také horizontální overflow, přepínání motivu, vyhledávání, kódový editor, `Tab`, sticky kontrola a workflow **Procvičit jen chyby**. Prohlížečový test použil self-contained DOM harness; přímá navigace sandboxem na `file://`/lokální HTTP byla blokována prostředím.

**Poznámka k počtu úloh:** validator v dodaném projektu potvrzuje **436 aktivních úloh** a 436 unikátních ID. UI počet bere dynamicky z runtime a nepoužívá pevně zapsanou hodnotu.
