/* Ukázkové zprávy pro editor. Skládá je stejný kód, kterým píšou boti, takže náhled sedí. */
import { buildErrors, buildMessage, statusMessage } from '../bot/discord.mjs';
import { calendarMessage } from '../discord_bot/src/kalendar.mjs';
import { preview } from '../discord_bot/src/nahled.mjs';
import { help } from '../discord_bot/src/prikazy.mjs';
import * as odpovedi from '../discord_bot/src/zpravy.mjs';
import { KONEC, nastav, PRVNI, t, UPRAVENE, VYCHOZI, ZACATEK } from './texty.mjs';

const WEB = 'https://nacelnik028.github.io/uceni_stranka/';
const ODKAZ = 'https://app.notion.com/';
const NYNI = Date.UTC(2027, 0, 4, 15); // pondělí 4. 1. 2027, 16:00
const stav = { now: '2027-01-04T16:00', picks: [] };
const VETA = 'další hodinu PSI píšu test z DHCP';

const polozka = (kind, code, title, daysLeft, dalsi) => ({ kind, code, title, daysLeft, date: `2027-01-${String(4 + daysLeft).padStart(2, '0')}`, file: 'test.html', questions: 60, ...dalsi });
const ukol = title => ({ kind: 'ukol', title, url: ODKAZ });
const oznameni = (...items) => () => buildMessage(items, WEB);
const vNotionu = (title, start, test, practice) => ({ title, url: ODKAZ, start, test, practice });
const zapis = (title, ...path) => ({ title, url: ODKAZ, path });
const naTest = subject => ({ tags: ['Test'], subject, today: '2027-01-04' });
const PSI = { predmet: 'PSI' };
const chyba = Object.assign(new Error('Notion vrátil chybu 502.'), { status: 502 });
const zakaz = Object.assign(new Error('Notion vrátil chybu 403.'), { status: 403 });

const otazka = { subject: 'Hardware', scenario: 'Počítač se pokouší startovat z připojeného USB média místo interního systémového disku.', text: 'Které nastavení je třeba nejprve zkontrolovat?', choices: ['Jas obrazovky', 'Pořadí bootování', 'Barevný profil tiskárny', 'Citlivost mikrofonu'], right: 1, why: 'Volba zaváděcího zařízení souvisí s pořadím bootování nebo jednorázovou boot nabídkou.' };
const hrac = (id, name, right, total, streak) => ({ id, name, right, total, streak });
const hraci = [hrac('1', 'Petr', 12, 14, 5), hrac('2', 'Jana', 11, 14, 0), hrac('3', 'Adam', 9, 10, 2), hrac('4', 'Eva', 7, 14, 1)];

const skupina = (nazev, ...sceny) => sceny.map(([id, jmeno, zprava, prikaz]) => ({ id, skupina: nazev, nazev: jmeno, zprava, prikaz }));

export const SCENY = [
  ...skupina('Denní oznámení',
    ['nova', 'Nová stránka na test', oznameni(polozka('nova', 'PSI', 'Test z PSI – VLANy', 5))],
    ['davka', 'Běžný den před testem', oznameni(polozka('davka', 'PSI', 'Test z PSI – VLANy', 3))],
    ['zitra', 'Test je zítra', oznameni(polozka('davka', 'PSI', 'Test z PSI – VLANy', 1))],
    ['pribylo', 'Přibyly otázky z nových zápisů', oznameni(polozka('davka', 'PSI', 'Test z PSI – VLANy', 2, { added: 6, topic: 't2' }), polozka('davka', 'HW', 'Test z HW – procesory', 3, { added: 3, topic: 't2' }), polozka('davka', 'OSY', 'Test z OSY – UEFI', 4, { added: 1, topic: 't2' }))],
    ['spolecna', 'Víc testů najednou', oznameni(polozka('davka', 'PSI', 'Test z PSI – VLANy', 2), polozka('nova', 'VWA', 'Test z VWA – formuláře', 5))],
    ['rucni', 'Test s ručně dělanou stránkou', oznameni(polozka('rucni', 'KYB', 'Test z KYB – hesla', 4))],
    ['ukol', 'Na zítra je úkol', oznameni(ukol('DÚ z NEJ – cvičení 5'))],
    ['ukoly', 'Na zítra je víc úkolů', oznameni(...['DÚ z NEJ – cvičení 5', 'Referát z OBN', 'Projekt z PRG', 'DÚ z MAT', 'DÚ z ANJ', 'DÚ z ČJL', 'Projekt z PGR', 'DÚ z ZDB', 'DÚ z EKO', 'DÚ z CIT'].map(ukol))],
    ['bez-zapisu', 'K testu chybí zápisy', oznameni(polozka('bezZapisu', 'ELE', 'Test z ELE', 3))],
    ['neznamy', 'Neznámý předmět', oznameni(polozka('neznamy', null, 'Velký test', 3))],
    ['bezi', 'Ruční spuštění, žádný test', () => statusMessage(t('stav.bezi', { pocet: 14 }))]),
  ...skupina('Kanál pro chyby',
    ['potize', 'Otázky nejdou připravit', () => buildErrors([polozka('davka', 'PSI', 'Test z PSI – VLANy', 2, { failed: true }), polozka('limit', 'HW', 'Test z HW', 4), polozka('chyba', 'OSY', 'Test z OSY', 5)])],
    ['zastavil', 'Bot na testy se zastavil', () => statusMessage(t('stav.zastavil', { duvod: 'Notion odmítl token. Zkontroluj secret NOTION_TOKEN.' }))],
    ['prikaz-selhal', 'Příkaz se nepovedl', () => odpovedi.commandFailed('kdy', chyba)],
    ['pridej-pravo', 'Bot nesmí zapisovat', () => odpovedi.commandFailed('pridej', zakaz, 'pridej.bez_prava')],
    ['smaz-pravo', 'Bot nesmí mazat', () => odpovedi.commandFailed('smaz', zakaz, 'smaz.bez_prava')],
    ['role-pravo', 'Bot nesmí měnit role', () => odpovedi.commandFailed('role', zakaz, 'role.bez_prava')],
    ['prichod-pravo', 'Bot nesmí psát do kanálu', () => odpovedi.commandFailed('prichod', zakaz, 'prichod.bez_prava')],
    ['role-clenove', 'Bot nevidí členy', () => odpovedi.commandFailed('novacek', zakaz, 'role.bez_clenu')]),
  ...skupina('Kanál #kalendář',
    ['kalendar', 'Kalendář', () => calendarMessage([vNotionu('Test z PSI – DHCP', '2027-01-06T08:50:00+01:00', true, `${WEB}test.html`), vNotionu('DÚ z NEJ – cvičení 5', '2027-01-08', false), vNotionu('Test z HW – procesory', '2027-01-12', true), vNotionu('Projekt z PRG', '2027-02-03', false)], NYNI)],
    ['kalendar-prazdny', 'Nic nečeká', () => calendarMessage([], NYNI)],
    ['kalendar-plny', 'Všechno se nevejde', () => calendarMessage(Array.from({ length: 30 }, (_, i) => vNotionu(`Test číslo ${i + 1}`, new Date(NYNI + i * 86400000).toISOString().slice(0, 10), true, `${WEB}test.html`)), NYNI)]),
  ...skupina('/zapis',
    ['zapis', 'Našlo se hodně zápisů', () => odpovedi.noteLinks({ found: [zapis('Porty a sockety – služby', 'PSI'), zapis('VLAN a porty – access, trunk', 'PSI', 'Switche'), zapis('Diagnostika portů', 'PSI'), zapis('Porty na základní desce', 'HW'), zapis('Otevřené porty', 'KYB'), zapis('Další')] }), '/zapis porty'],
    ['zapis-nic', 'Nic se nenašlo', () => odpovedi.noteLinks({ found: [] }), '/zapis kvantová fyzika'],
    ['zapis-nic-predmet', 'Nic se nenašlo v předmětu', () => odpovedi.noteLinks({ subject: 'PSI', found: [] }), '/zapis PSI sinus'],
    ['zapis-predmet', 'Předmět bez zápisů', () => odpovedi.noteLinks({ subject: 'MAT', missing: true, found: [] }), '/zapis MAT funkce'],
    ['zapis-prazdny', 'Není jasné, co hledat', () => odpovedi.askForNote(), '/zapis o']),
  ...skupina('/pridej',
    ['pridej', 'Návrh k uložení', () => preview(VETA, stav), `/pridej ${VETA}`],
    ['pridej-predmet', 'Chybí předmět', () => preview('v pátek test', stav), '/pridej v pátek test'],
    ['pridej-termin', 'Den neodpovídá rozvrhu', () => preview('zítra test z HW', stav), '/pridej zítra test z HW'],
    ['pridej-datum', 'Chybí datum', () => preview('projekt', { ...stav, picks: [{ predmet: '' }] }), '/pridej projekt'],
    ['pridej-ukladam', 'Ukládá se', () => odpovedi.saving(VETA)],
    ['pridej-ulozeno', 'Uloženo', () => odpovedi.savedMessage(VETA, true, [{ title: 'Test z PSI – DHCP', url: ODKAZ }])],
    ['pridej-uz-je', 'Už to tam je', () => odpovedi.savedMessage(VETA, false, [{ title: 'Test z PSI – DHCP', url: ODKAZ }])],
    ['pridej-podobne', 'Ten den už něco je', () => odpovedi.askSimilar(VETA, 'Písemka z PSI', '')],
    ['pridej-selhalo', 'Neuložilo se', () => odpovedi.saveFailed(VETA, 'u')]),
  ...skupina('/kdy',
    ['kdy', 'Co se píše', () => odpovedi.upcomingMessage([{ title: 'Test z PSI', url: ODKAZ, start: '2027-01-06T08:50:00+01:00', test: true, topic: 'DHCP' }, { title: 'Test z PSI', url: ODKAZ, start: '2027-01-13', test: true, topic: '' }], naTest(PSI)), '/kdy píšeme ze PSI'],
    ['kdy-nic', 'Žádný test z předmětu', () => odpovedi.nothing(naTest(PSI)), '/kdy píšeme ze PSI'],
    ['kdy-ukol', 'Žádný úkol', () => odpovedi.nothing({ tags: ['Úkol', 'Projekt'] }), '/kdy je úkol'],
    ['kdy-vse', 'Nečeká vůbec nic', () => odpovedi.nothing({ tags: ['Test', 'Úkol', 'Projekt'] }), '/kdy']),
  ...skupina('/smaz',
    ['smaz', 'Potvrzení', () => odpovedi.confirmRemoval('1', 'Test z MAT – rovnice', 'pá 8. 1.'), '/smaz test z MAT'],
    ['smaz-vyber', 'Výběr z víc věcí', () => odpovedi.offerMessage([{ value: '1', label: 'Test z MAT – rovnice', description: 'pá 8. 1.' }, { value: '2', label: 'Test z MAT – funkce', description: 'pá 15. 1.' }], naTest()), '/smaz test z MAT'],
    ['smaz-mazu', 'Maže se', () => odpovedi.removing()],
    ['smaz-hotovo', 'Smazáno', () => odpovedi.removed('Test z MAT – rovnice')],
    ['smaz-selhalo', 'Nesmazalo se', () => odpovedi.removeFailed('1')]),
  ...skupina('/role a /novacek',
    ['role', 'Role vyměněná', () => odpovedi.roleChanged('1', '2', { removed: ['3'], kept: [] }), '/role @Petr @Žák'],
    ['role-zustala', 'Stará role zůstala', () => odpovedi.roleChanged('1', '2', { removed: [], kept: ['3'] }), '/role @Petr @Žák'],
    ['role-selhalo', 'Role se nezměnila', () => odpovedi.roleFailed(), '/role @Petr @Žák'],
    ['role-neni', 'Člověk na serveru není', () => odpovedi.notHere('1'), '/role @Petr @Žák'],
    ['novacek', 'Role po připojení nastavená', () => odpovedi.newcomerSet('2'), '/novacek @Nováček'],
    ['novacek-vypnuto', 'Role po připojení vypnutá', () => odpovedi.newcomerSet(), '/novacek'],
    ['novacek-nejde', 'Roli nejde rozdávat', () => odpovedi.roleRefused('role.nejde'), '/novacek @Bot'],
    ['novacek-spravce', 'Role má správcovská práva', () => odpovedi.roleRefused('role.spravcovska'), '/novacek @Moderátor']),
  ...skupina('/prichod',
    ['prichod-zprava', 'Někdo se připojil', () => odpovedi.arrived('1', { ping: '2', role: '3', name: 'Žák' })],
    ['prichod-hotovo', 'Po kliknutí na tlačítko', () => odpovedi.arrivalDone(odpovedi.arrived('1', { ping: '2' }).content, odpovedi.roleChanged('1', '3', { removed: ['4'], kept: [] }))],
    ['prichod-zkouska', 'První zpráva v kanálu', () => odpovedi.channelTest()],
    ['prichod', 'Nastaveno', () => odpovedi.arrivalsSet('3', { ping: '2', loud: true, role: '4' }), '/prichod #oznameni @Třída @Žák'],
    ['prichod-tise', 'Nastaveno bez označení role', () => odpovedi.arrivalsSet('3'), '/prichod #oznameni'],
    ['prichod-bez-pingu', 'Roli označit nesmí', () => odpovedi.arrivalsSet('3', { ping: '2', loud: false }), '/prichod #oznameni @Žák'],
    ['prichod-vypnuto', 'Vypnuto', () => odpovedi.arrivalsSet(), '/prichod'],
    ['prichod-kanal', 'Chybí kanál', () => odpovedi.arrivalsNeedChannel(), '/prichod @Žák'],
    ['prichod-selhalo', 'Nenastavilo se', () => odpovedi.arrivalsFailed(), '/prichod #oznameni @Žák']),
  ...skupina('Denní kvíz',
    ['kviz', 'Otázka v kanálu', () => odpovedi.quizQuestion(1, otazka)],
    ['kviz-spravne', 'Správná odpověď', () => odpovedi.quizResult({ question: otazka, correct: true, streak: 5, right: 12, total: 14 })],
    ['kviz-spatne', 'Špatná odpověď', () => odpovedi.quizResult({ question: otazka, correct: false, streak: 0, right: 11, total: 14 })],
    ['kviz-znovu', 'Druhé kliknutí', () => odpovedi.quizResult({ question: otazka, repeated: true, correct: true, streak: 5, right: 12, total: 14 })],
    ['kviz-stara', 'Kliknutí na starou otázku', () => odpovedi.quizResult({ late: true })],
    ['zebricek', 'Žebříček', () => odpovedi.quizBoard(hraci), '/zebricek'],
    ['zebricek-prazdny', 'Žebříček, když nikdo neodpověděl', () => odpovedi.quizBoard([]), '/zebricek'],
    ['kviz-uvod', 'První zpráva v kanálu', () => odpovedi.quizIntro(7)],
    ['kviz-zapnuto', 'Zapnuto', () => odpovedi.quizSet('3', 7), '/kviz #kviz'],
    ['kviz-vypnuto', 'Vypnuto', () => odpovedi.quizSet(), '/kviz'],
    ['zebricek-rano', 'Ranní žebříček v kanálu', () => odpovedi.boardPost(hraci)],
    ['zebricek-zapnuto', 'Ranní žebříček zapnutý', () => odpovedi.boardsSet('3', 7), '/zebricek_kanal #kviz'],
    ['zebricek-vypnuto', 'Ranní žebříček vypnutý', () => odpovedi.boardsSet(), '/zebricek_kanal'],
    ['serie', 'Někdo dosáhl série', () => odpovedi.streakReached('1', 5)],
    ['serie-uvod', 'První zpráva v kanálu se sériemi', () => odpovedi.streaksIntro(5)],
    ['serie-zapnuto', 'Oznamování sérií zapnuté', () => odpovedi.streaksSet('3', 5), '/serie #kviz'],
    ['serie-vypnuto', 'Oznamování sérií vypnuté', () => odpovedi.streaksSet(), '/serie'],
    ['kviz-nenastaveno', 'Nenastavilo se', () => odpovedi.quizNotSet(), '/kviz #kviz'],
    ['kviz-selhalo', 'Body teď nejdou uložit', () => odpovedi.quizDown()]),
  ...skupina('Ostatní',
    ['help', 'Nápověda', () => help(), '/help'],
    ['help-kanal', 'Nápověda v kanálu, kde jde jen /pridej', () => help(undefined, ['pridej']), '/help'],
    ['help-nic', 'Nápověda v kanálu, kde nejde nic', () => help(undefined, []), '/help'],
    ['zruseno', 'Zrušeno', () => odpovedi.canceled()],
    ['notion', 'Notion neodpovídá', () => odpovedi.notionDown(), '/kdy'],
    ['cizi-smaz', 'Mazat nebo měnit role zkusí někdo jiný', () => odpovedi.ownerOnly(), '/smaz test z MAT'],
    ['cizi-server', 'Příkaz mimo tvůj server', () => odpovedi.serverOnly(), '/kdy'],
    ['cizi-tlacitko', 'Klik na cizí tlačítko', () => odpovedi.notYours()],
    ['moc-prikazu', 'Moc příkazů za minutu', () => odpovedi.tooMany(), '/zapis porty']),
];

const KLICE = Object.keys(VYCHOZI);
const OZNACENE = new RegExp(`${ZACATEK}(.)`, 'gu');

/* Všechny ukázky s danými úpravami. Texty jsou ve zprávách označené, klice = které to jsou, v pořadí na obrazovce. */
export function ukazky(upravy) {
  nastav(upravy, { znackovat: true });
  try {
    return SCENY.map(({ zprava, ...scena }) => {
      const hotova = zprava();
      const klice = [...new Set(Array.from(JSON.stringify(hotova).matchAll(OZNACENE), ([, znak]) => KLICE[znak.charCodeAt(0) - PRVNI]))];
      return { ...scena, zprava: hotova, klice };
    });
  } finally {
    nastav(UPRAVENE);
  }
}

export const bezZnacek = text => text.replace(OZNACENE, '').replaceAll(KONEC, '');
