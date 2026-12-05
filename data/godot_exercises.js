// Godot – GDScript (Godot 4). Samostudium, ne zápisy ze školy: skoro všechny úlohy jsou nad kódem
// (co vypíše, doplň kód, najdi chybu, seřaď řádky, napiš kód). Podklad: materialy/godot/zdroj/gdscript-godot4.md
// Úryvky bez „func“ běží uvnitř funkce (např. _ready()), protože příkazy v GDScriptu musí být ve funkci.
window.GODOT_EXERCISES = (() => {
  const list = [];
  let topic = '';
  let seq = 0;
  const add = (type, subtopic, title, question, fields, solution, difficulty) => list.push({
    id: `godot-${String(++seq).padStart(3, '0')}`, subject: 'Godot', topic, subtopic,
    type, title, question, ...fields, solution, difficulty, tags: ['GDScript', 'herní vývoj'],
  });
  // Blok kódu do zadání; odsazení se srovná podle nejméně odsazeného řádku.
  const K = (src) => {
    const lines = String(src).replace(/^\n+|\s+$/g, '').split('\n');
    const indent = Math.min(...lines.filter(l => l.trim()).map(l => l.match(/^ */)[0].length));
    return '```\n' + lines.map(l => l.slice(indent)).join('\n') + '\n```';
  };
  const R = 'Co vypíše kód v `_ready()`?';
  const LINES = ' Řádky výstupu jsou v možnostech oddělené čárkou.';
  // Co vypíše – číslo / text (accept = další uznávané tvary) / výběr
  const n = (title, question, answer, solution, d = 2) => add('number', 'Co vypíše kód', title, question, { answer: String(answer) }, solution, d);
  const f = (title, question, answer, solution, d = 2, accept = []) => add('fill', 'Co vypíše kód', title, question, { answer, accept, autoGrade: true }, solution, d);
  const v = (title, question, choices, correct, solution, d = 2) => add('choice', 'Co vypíše kód', title, question, { choices, answer: choices[correct] }, solution, d);
  // Čtení kódu – výběr jedné nebo více možností
  const c = (title, question, choices, correct, solution, d = 2) => add('choice', 'Čtení kódu', title, question, { choices, answer: choices[correct] }, solution, d);
  const m = (title, question, choices, correct, solution, d = 3) => add('multi', 'Čtení kódu', title, question, { choices, answers: correct.map(i => choices[i]) }, solution, d);
  const p = (title, question, pairs, solution, d = 2) => add('match', 'Čtení kódu', title, question, { pairs: pairs.map(([left, right]) => ({ left, right })) }, solution, d);
  const cmp = (title, question, leftLabel, rightLabel, criteria, solution, d = 2) => add('compare', 'Čtení kódu', title, question, { leftLabel, rightLabel, criteria: criteria.map(([text, answer], i) => ({ id: `k${i + 1}`, text, answer })) }, solution, d);
  // Doplň kód (mezery {{id}} v bloku kódu), najdi chybu (řádky kódu), seřaď řádky, napiš kód (porovnání se vzorem)
  const z = (title, question, cloze, gaps, solution, d = 2) => add('cloze', 'Doplň kód', title, question, { cloze, gaps }, solution, d);
  const x = (title, question, segments, wrong, corrections, solution, d = 3) => add('spot', 'Najdi chybu', title, question, { segments, wrong, corrections, layout: 'lines' }, solution, d);
  const o = (title, question, order, solution, d = 3) => add('order', 'Seřaď kód', title, question, { order }, solution, d);
  const w = (title, question, answer, solution, d = 3) => add('text', 'Napiš kód', title, question, { answer, autoGrade: false, codeAnswer: true }, solution, d);

  /* ───────────── 1. Proměnné a typy ───────────── */
  topic = 'Proměnné a typy';
  n('Kopie čísla', R + K(`
    var a = 5
    var b = a
    b += 3
    print(a)
  `), 5, 'Čísla, text i bool se při přiřazení kopírují. `b` je samostatná kopie, takže `a` zůstane 5.', 1);
  c('Statický typ', 'Co se stane při druhém řádku?' + K(`
    var zivoty: int = 3
    zivoty = "tři"
  `), ['Chyba – do proměnné typu int nejde uložit text', 'Proměnná změní typ a bude obsahovat text "tři"', 'Text se sám převede a uloží se číslo 3', 'Uloží se 0 a Godot jen vypíše varování'], 0, 'Zápis `: int` proměnnou natrvalo typuje. Godot chybu ohlásí už v editoru, ještě před spuštěním hry.', 1);
  c('Odvozený typ :=', 'Jaký typ bude mít proměnná `rychlost`?' + K(`
    var rychlost := 250.0
  `), ['float', 'int', 'String', 'bez typu (Variant)'], 0, '`:=` odvodí typ z hodnoty. `250.0` má desetinnou tečku, takže jde o float. Bez tečky (`250`) by to byl int.', 1);
  x('Konstanta', 'Godot ohlásí chybu. Klikni na řádek, který ji způsobí.', [
    'const MAX_ZIVOTY = 5',
    'var zivoty = MAX_ZIVOTY',
    'zivoty -= 1',
    'MAX_ZIVOTY = 10',
  ], [3], {}, 'Konstantu (`const`) nejde po vytvoření změnit. Hodnotu, která se mění, ulož do `var`.', 1);
  f('Text a číslo', R + K(`
    var skore = 7
    print("Skóre: " + str(skore))
  `), 'Skóre: 7', '`str()` převede číslo na text, takže ho jde spojit s jiným textem pomocí `+`.', 1, ['Skore: 7']);
  x('Spojení textu s číslem', 'Hra spadne na posledním řádku. Klikni na něj.', [
    'var zlato = 120',
    'zlato += 30',
    'print("Máš " + zlato + " zlaťáků")',
  ], [2], { 2: 'print("Máš " + str(zlato) + " zlaťáků")' }, 'Text a číslo nejde sečíst přes `+`. Číslo převeď funkcí `str()`, nebo použij `print("Máš ", zlato, " zlaťáků")` – `print` spojí víc argumentů sám.', 2);
  z('Deklarace proměnných', 'Doplň kód tak, aby fungoval.', K(`
    {{k1}} jmeno: String = "Rex"
    jmeno = "Max"
    var vek {{k2}} 3
    const RYCHLOST {{k3}} 200.0
  `), [
    { id: 'k1', options: ['var', 'const', 'let', 'String'], answer: 'var' },
    { id: 'k2', options: [':=', '==', '->', '=>'], answer: ':=' },
    { id: 'k3', options: ['=', '==', '->', ':'], answer: '=' },
  ], 'Hodnota `jmeno` se mění, proto `var`, ne `const`. `:=` vytvoří proměnnou s odvozeným typem. Konstanta se přiřazuje přes `=`.', 2);
  v('Proměnná bez hodnoty', R + K(`
    var cil
    print(cil)
  `), ['<null>', '0', 'prázdný řádek', 'Chyba – proměnná nemá hodnotu'], 0, 'Proměnná bez hodnoty obsahuje `null`. `print` ho vypíše jako `<null>`.', 2);
  n('Převod textu na číslo', R + K(`
    var vstup = "12"
    print(int(vstup) * 2)
  `), 24, '`int("12")` udělá z textu číslo 12, krát 2 je 24. Bez převodu by `"12" * 2` skončilo chybou.', 1);
  n('Převod na celé číslo', R + K(`
    var vzdalenost = 7.9
    print(int(vzdalenost))
  `), 7, '`int()` desetinnou část usekne, nezaokrouhluje. Zaokrouhlit jde funkcí `round()`.', 2);
  c('Zvýšení o jedna', 'Který řádek zvýší hodnotu proměnné `pocet` o 1?', ['pocet++', 'pocet += 1', 'pocet + 1', 'increment(pocet)'], 1, 'GDScript nemá `++`. Používá se `pocet += 1`. Samotné `pocet + 1` jen spočítá výsledek a nikam ho neuloží.', 1);
  m('Platné deklarace', 'Které řádky jsou v GDScriptu platné?', ['var x := 10', 'var y: float = 2.5', 'int z = 3', 'let w = 4', 'const POLOVINA = 0.5', 'var a, b = 1, 2'], [0, 1, 4], 'Proměnná se vždy zakládá slovem `var` (nebo `const`), typ se píše za dvojtečku. GDScript neumí `let` ani víc proměnných na jednom řádku.', 2);
  w('Proměnné hráče', 'Napiš tři řádky: konstantu `MAX_HP` s hodnotou 100, proměnnou `hp` typu int s hodnotou `MAX_HP` a proměnnou `jmeno` s odvozeným typem (`:=`) a textem "Rex".', [
    'const MAX_HP = 100',
    'var hp: int = MAX_HP',
    'var jmeno := "Rex"',
  ].join('\n'), 'Konstanty se píšou VELKÝMI_PÍSMENY, proměnné malými_písmeny s podtržítky (snake_case).', 2);

  /* ───────────── 2. Operátory a výpočty ───────────── */
  topic = 'Operátory a výpočty';
  p('Dělení a zbytek', 'Přiřaď k výrazu jeho výsledek.', [
    ['`7 / 2`', '3'],
    ['`7 % 2`', '1'],
    ['`7 / 2.0`', '3.5'],
    ['`2 ** 3`', '8'],
    ['`10 - 2 * 3`', '4'],
  ], 'Dělení dvou celých čísel dá celé číslo (desetinná část se usekne). Stačí, aby jedno číslo bylo desetinné, a výsledek je float. `%` je zbytek po dělení, `**` mocnina.', 2);
  n('Celočíselné dělení', R + K(`
    var kolace = 17
    var hoste = 5
    print(kolace / hoste)
  `), 3, 'Obě čísla jsou int, takže výsledek je int: 17 / 5 = 3 (zbytek 2 se zahodí). Godot na to v editoru upozorní varováním.', 2);
  n('Zbytek po dělení', 'Kolik koláčů zbude?' + K(`
    var kolace = 17
    var hoste = 5
    print(kolace % hoste)
  `), 2, '`%` vrací zbytek: 17 = 3 · 5 + 2.', 1);
  v('Desetinné dělení', R + K(`
    print(17 / 5.0)
  `), ['3.4', '3', '3.0', '4'], 0, 'Jedno z čísel je float (5.0), takže se dělí přesně.', 1);
  n('Priorita operátorů', R + K(`
    print(2 + 3 * 4)
  `), 14, 'Násobení má přednost před sčítáním: 2 + 12 = 14. Pro jiné pořadí použij závorky: `(2 + 3) * 4`.', 1);
  n('Složené přiřazení', R + K(`
    var hp := 50
    hp -= 20
    hp *= 2
    print(hp)
  `), 60, '50 − 20 = 30, pak 30 · 2 = 60. `x -= 20` je zkratka pro `x = x - 20`.', 1);
  f('Logický výraz', R + K(`
    var hp = 30
    var stit = false
    print(hp > 0 and not stit)
  `), 'true', '`hp > 0` je true a `not stit` je také true, takže `and` dá true. Místo `and`, `or`, `not` jde psát i `&&`, `||`, `!`.', 2);
  f('Porovnání', R + K(`
    print(10 >= 10 and 4 != 4)
  `), 'false', '`10 >= 10` je true, ale `4 != 4` je false. U `and` musí platit obě strany.', 2);
  n('Omezení hodnoty', R + K(`
    var hp = 130
    hp = clamp(hp, 0, 100)
    print(hp)
  `), 100, '`clamp(hodnota, min, max)` hodnotu „zastřihne“ do rozsahu. 130 je víc než 100, takže výsledek je 100.', 2);
  x('Zbytek u desetinného čísla', 'Kód má spočítat zbytek po dělení času, ale Godot ohlásí chybu. Klikni na řádek, kde vznikne.', [
    'var cas: float = 7.5',
    'var kolo: int = 2',
    'var zbytek = cas % kolo',
    'print(zbytek)',
  ], [2], { 2: 'var zbytek = fmod(cas, kolo)' }, 'Operátor `%` funguje jen pro celá čísla. Pro desetinná čísla je funkce `fmod()`.', 3);
  c('Náhodné číslo', 'Který výraz vrátí náhodné celé číslo od 1 do 6 včetně (hod kostkou)?', ['randi_range(1, 6)', 'randi_range(0, 6)', 'randf_range(1, 6)', 'randi() % 6'], 0, '`randi_range(od, do)` vrací celé číslo a obě meze zahrnuje. `randf_range` vrací desetinné číslo, `randi() % 6` dává 0–5.', 2);
  z('Výpočet poškození', 'Poškození je útok minus obrana (nejméně 1). Kritický zásah ho zdvojnásobí. Doplň operátory.', K(`
    var utok = 12
    var obrana = 5
    var poskozeni = max(utok {{op1}} obrana, 1)
    var kriticky = poskozeni {{op2}} 2
  `), [
    { id: 'op1', options: ['-', '+', '*', '/'], answer: '-' },
    { id: 'op2', options: ['*', '**', '+', '%'], answer: '*' },
  ], '`max(a, b)` vrátí větší z hodnot, takže poškození neklesne pod 1. `** 2` by umocnilo, ne zdvojnásobilo.', 2);
  n('Mocnina', R + K(`
    print(2 ** 10)
  `), 1024, '`**` je mocnina: 2 na desátou je 1024.', 1);
  w('Průměr dvou čísel', 'Máš `var a := 7` a `var b := 4`. Napiš řádek, který vypíše jejich průměr jako desetinné číslo (5.5).', 'print((a + b) / 2.0)', 'Kdybys dělil `2`, dělila by se dvě celá čísla a výsledek by byl 5. Dělení `2.0` (nebo `float(a + b) / 2`) dá 5.5. Závorky jsou nutné, jinak by se dělilo jen `b`.', 2);

  /* ───────────── 3. Podmínky a match ───────────── */
  topic = 'Podmínky a match';
  f('if, elif, else', R + K(`
    var hp = 25
    if hp <= 0:
        print("Konec hry")
    elif hp < 30:
        print("Málo života")
    else:
        print("V pořádku")
    `), 'Málo života', 'První podmínka neplatí (25 není ≤ 0), druhá ano (25 < 30). Po první platné větvi se zbytek přeskočí.', 1, ['Malo zivota']);
  n('Známka podle bodů', R + K(`
    var body = 85
    var znamka
    if body >= 90:
        znamka = 1
    elif body >= 75:
        znamka = 2
    elif body >= 50:
        znamka = 3
    else:
        znamka = 5
    print(znamka)
  `), 2, '85 není ≥ 90, ale je ≥ 75 → známka 2. Další `elif` se už nekontrolují.', 1);
  f('Ternární výraz', R + K(`
    var zivoty = 0
    var stav = "živý" if zivoty > 0 else "mrtvý"
    print(stav)
  `), 'mrtvý', 'Zápis `A if podmínka else B` vrátí A, když podmínka platí, jinak B. 0 není > 0, takže „mrtvý“.', 2, ['mrtvy']);
  f('match', R + K(`
    var klavesa = "S"
    match klavesa:
        "W":
            print("nahoru")
        "S":
            print("dolů")
        _:
            print("nic")
  `), 'dolů', '`match` porovná hodnotu s jednotlivými vzory shora dolů. `_` je „cokoli jiného“ (jako default).', 1, ['dolu']);
  f('match s více hodnotami', R + K(`
    var den = 6
    match den:
        1, 2, 3, 4, 5:
            print("škola")
        6, 7:
            print("víkend")
  `), 'víkend', 'Víc hodnot ve vzoru se odděluje čárkou. 6 patří do druhé větve.', 2, ['vikend']);
  x('Chybějící dvojtečka', 'Podmínka s palivem nejde spustit. Klikni na chybný řádek.', [
    'var palivo = 10',
    'if palivo > 0',
    '    print("Letím")',
    'else:',
    '    print("Prázdná nádrž")',
  ], [1], { 1: 'if palivo > 0:' }, 'Za `if`, `elif`, `else`, `for`, `while`, `match` i `func` vždy patří dvojtečka a další řádek je odsazený.', 1);
  x('Porovnání, nebo přiřazení', 'Kontrola stavu hry nejde spustit. Klikni na chybný řádek.', [
    'var stav = "hra"',
    'if stav = "pauza":',
    '    print("Pauza")',
  ], [1], { 1: 'if stav == "pauza":' }, '`=` přiřazuje, `==` porovnává. V podmínce musí být `==`.', 1);
  z('Stavový automat s enum', 'Doplň kód.', K(`
    enum Stav { STOJI, BEZI, SKACE }
    var stav = Stav.BEZI

    func _ready() -> void:
        {{m}} stav:
            Stav.STOJI:
                print("stojí")
            Stav.BEZI:
                print("běží")
            {{w}}:
                print("jiný stav")
  `), [
    { id: 'm', options: ['match', 'switch', 'case', 'if'], answer: 'match' },
    { id: 'w', options: ['_', 'default', 'else', '*'], answer: '_' },
  ], 'GDScript nemá `switch`, místo něj je `match`. Větev pro všechno ostatní je `_`.', 2);
  n('Hodnota v enum', R + K(`
    enum Stav { STOJI, BEZI, SKACE }
    print(Stav.SKACE)
  `), 2, 'Hodnoty v `enum` se číslují od 0: STOJI = 0, BEZI = 1, SKACE = 2.', 2);
  v('Prázdné pole v podmínce', R + K(`
    var inventar = []
    if inventar:
        print("Něco máš")
    else:
        print("Inventář je prázdný")
  `), ['Inventář je prázdný', 'Něco máš', 'Chyba – pole není bool', 'Nic se nevypíše'], 0, 'V podmínce se prázdné pole, prázdný text, 0 a null chovají jako false.', 2);
  m('Hodnoty jako false', 'Které hodnoty se v `if` chovají jako false?', ['0', '""', '[]', 'null', '"0"', '-1'], [0, 1, 2, 3], 'Jako false se berou 0, prázdný text, prázdné pole (i slovník) a null. Text "0" prázdný není a −1 je nenulové číslo.', 3);
  o('Věková kategorie', 'Seřaď řádky tak, aby program vypsal „dospělý“ (18+), „teenager“ (13–17) a jinak „dítě“. Odsazení si domysli.', [
    'if vek >= 18:',
    'print("dospělý")',
    'elif vek >= 13:',
    'print("teenager")',
    'else:',
    'print("dítě")',
  ], 'Nejpřísnější podmínka musí být první. Kdyby byla první `vek >= 13`, platila by i pro dospělé a „dospělý“ by se nevypsal nikdy.', 2);
  w('Sudé, nebo liché', 'Napiš podmínku, která pro proměnnou `cislo` vypíše „sudé“, nebo „liché“.', [
    'if cislo % 2 == 0:',
    '    print("sudé")',
    'else:',
    '    print("liché")',
  ].join('\n'), 'Sudé číslo má po dělení dvěma zbytek 0. Kratší zápis: `print("sudé" if cislo % 2 == 0 else "liché")`.', 2);

  /* ───────────── 4. Cykly ───────────── */
  topic = 'Cykly';
  v('for a range', R + LINES + K(`
    for i in range(3):
        print(i)
  `), ['0, 1, 2', '1, 2, 3', '0, 1, 2, 3', '3, 2, 1'], 0, '`range(3)` dá čísla 0, 1, 2 – začíná nulou a horní mez nezahrnuje. Totéž dělá zkrácený zápis `for i in 3:`.', 1);
  n('Součet v cyklu', R + K(`
    var soucet = 0
    for i in range(1, 5):
        soucet += i
    print(soucet)
  `), 10, '`range(1, 5)` je 1, 2, 3, 4 (pětka ne). Součet je 10.', 1);
  n('Krok v range', R + K(`
    var s = 0
    for i in range(0, 10, 3):
        s += i
    print(s)
  `), 18, 'Třetí číslo je krok: 0, 3, 6, 9. Součet 18.', 2);
  v('Odpočet', R + LINES + K(`
    for i in range(5, 0, -2):
        print(i)
  `), ['5, 3, 1', '5, 3, 1, -1', '4, 2, 0', '5, 4, 3, 2, 1'], 0, 'Záporný krok počítá dolů. Konec (0) se nezahrnuje, takže 5, 3, 1.', 2);
  n('while', R + K(`
    var energie = 10
    var kroky = 0
    while energie > 0:
        energie -= 3
        kroky += 1
    print(kroky)
  `), 4, 'Energie jde 10 → 7 → 4 → 1 → −2. Cyklus proběhne čtyřikrát, pak podmínka neplatí.', 2);
  n('break', R + K(`
    var i = 0
    while true:
        i += 1
        if i == 5:
            break
    print(i)
  `), 5, '`while true` by běžel donekonečna, `break` cyklus ukončí, když i dosáhne 5.', 1);
  v('continue', R + LINES + K(`
    for i in range(6):
        if i % 2 == 0:
            continue
        print(i)
  `), ['1, 3, 5', '0, 2, 4', '0, 1, 2, 3, 4, 5', '1, 3'], 0, '`continue` přeskočí zbytek těla a jde na další číslo. Sudá čísla se proto nevypíšou.', 2);
  n('Vnořené cykly', R + K(`
    var pocet = 0
    for radek in 3:
        for sloupec in 4:
            pocet += 1
    print(pocet)
  `), 12, 'Vnitřní cyklus proběhne 4× pro každý ze 3 řádků: 3 · 4 = 12. `for x in 3` je totéž co `for x in range(3)`.', 2);
  x('Nekonečný cyklus', 'Hra po spuštění zamrzne. Klikni na řádek, který za to může.', [
    'var odpocet = 3',
    'while odpocet > 0:',
    '    print(odpocet)',
    '    odpocet += 1',
    'print("Start!")',
  ], [3], { 3: '    odpocet -= 1' }, 'Hodnota roste, takže podmínka `odpocet > 0` platí pořád a cyklus nikdy neskončí. Hra mezitím nevykreslí jediný snímek.', 2);
  z('Procházení pole', 'Doplň cyklus, který vypíše všechny nepřátele.', K(`
    var nepratele = ["slime", "netopýr", "kostlivec"]
    {{f}} nepritel {{i}} nepratele:
        print(nepritel)
  `), [
    { id: 'f', options: ['for', 'while', 'foreach', 'loop'], answer: 'for' },
    { id: 'i', options: ['in', 'of', 'from', '='], answer: 'in' },
  ], '`for prvek in pole:` projde všechny prvky pole popořadě.', 1);
  f('Cyklus přes text', R + K(`
    var slovo = "abc"
    var otocene = ""
    for znak in slovo:
        otocene = znak + otocene
    print(otocene)
  `), 'cba', 'Cyklus jde po znacích a každý přidá na začátek: „a“, „ba“, „cba“.', 3);
  o('Hledání maxima', 'Seřaď řádky tak, aby program vypsal největší číslo z pole `cisla`. Odsazení si domysli.', [
    'var nejvetsi = cisla[0]',
    'for c in cisla:',
    'if c > nejvetsi:',
    'nejvetsi = c',
    'print(nejvetsi)',
  ], 'Začni prvním prvkem, projdi pole a při větším čísle si ho zapamatuj. Vypisuje se až po cyklu. (Pole má na to i metodu `cisla.max()`.)', 2);
  w('Násobky sedmi', 'Napiš cyklus, který vypíše násobky 7 od 7 do 70, každý na nový řádek.', [
    'for i in range(1, 11):',
    '    print(i * 7)',
  ].join('\n'), 'Jiné správné řešení: `for i in range(7, 71, 7): print(i)`. Pozor, aby horní mez zahrnula i 70.', 2);

  /* ───────────── 5. Funkce ───────────── */
  topic = 'Funkce';
  n('Návratová hodnota', R + K(`
    func secti(a: int, b: int) -> int:
        return a + b

    func _ready() -> void:
        print(secti(3, secti(1, 2)))
  `), 6, 'Nejdřív se spočítá vnitřní volání `secti(1, 2)` = 3, pak `secti(3, 3)` = 6.', 1);
  f('Výchozí parametr', R + K(`
    func pozdrav(jmeno: String = "hráči") -> String:
        return "Ahoj, " + jmeno

    func _ready() -> void:
        print(pozdrav())
  `), 'Ahoj, hráči', 'Když argument chybí, použije se výchozí hodnota za `=`.', 2, ['Ahoj, hraci']);
  z('Hlavička funkce', 'Doplň funkci, která vrátí plochu obdélníku.', K(`
    {{fn}} plocha(sirka: float, vyska: float) {{ar}} float:
        {{ret}} sirka * vyska
  `), [
    { id: 'fn', options: ['func', 'def', 'function', 'fn'], answer: 'func' },
    { id: 'ar', options: ['->', '=>', ':', '=='], answer: '->' },
    { id: 'ret', options: ['return', 'yield', 'give', 'print'], answer: 'return' },
  ], 'Funkce začíná `func`, typ výsledku se píše za `->` a hodnotu vrací `return`.', 1);
  x('void a return', 'Funkce má vrátit dvojnásobek čísla, ale Godot ohlásí chybu. Klikni na chybný řádek.', [
    'func zdvojnasob(x: int) -> void:',
    '    return x * 2',
    'func _ready() -> void:',
    '    print(zdvojnasob(4))',
  ], [0], { 0: 'func zdvojnasob(x: int) -> int:' }, '`-> void` znamená „funkce nic nevrací“. Funkce ale hodnotu vrací, takže typ musí být `int`.', 2);
  x('Proměnná jen ve funkci', 'Přičítání bodů ve druhé funkci skončí chybou. Klikni na řádek, kde vznikne.', [
    'func _ready() -> void:',
    '    var skore = 10',
    '    pridej_body()',
    'func pridej_body() -> void:',
    '    skore += 5',
  ], [4], {}, 'Proměnná založená uvnitř funkce existuje jen v ní. Aby ji viděly obě funkce, založ ji mimo funkce, na začátku skriptu: `var skore = 10`.', 3);
  n('Rekurze', R + K(`
    func faktorial(n: int) -> int:
        if n <= 1:
            return 1
        return n * faktorial(n - 1)

    func _ready() -> void:
        print(faktorial(4))
  `), 24, '4 · 3 · 2 · 1 = 24. Funkce volá sama sebe s menším číslem, dokud nedojde k 1.', 3);
  n('Lambda', R + K(`
    var dvakrat = func(x): return x * 2
    print(dvakrat.call(21))
  `), 42, 'Funkci jde uložit do proměnné (lambda). Zavolá se metodou `call()`.', 3);
  v('Pořadí volání', R + LINES + K(`
    func a() -> void:
        print("A")
        b()
        print("C")

    func b() -> void:
        print("B")

    func _ready() -> void:
        a()
  `), ['A, B, C', 'A, C, B', 'B, A, C', 'A, C'], 0, 'Volání `b()` se provede celé a teprve pak funkce `a()` pokračuje dál.', 1);
  n('Pole předané do funkce', R + K(`
    func pridej(seznam: Array) -> void:
        seznam.append(99)

    func _ready() -> void:
        var cisla = [1, 2]
        pridej(cisla)
        print(cisla.size())
  `), 3, 'Pole (i slovník) se předává odkazem: funkce mění to samé pole, takže má 3 prvky.', 3);
  n('Číslo předané do funkce', R + K(`
    func zvys(x: int) -> void:
        x += 10

    func _ready() -> void:
        var hodnota = 5
        zvys(hodnota)
        print(hodnota)
  `), 5, 'Číslo se předá jako kopie. Funkce mění jen svou kopii `x`. Aby to fungovalo, musí výsledek vrátit: `hodnota = zvys(hodnota)`.', 2);
  c('Chybné volání', 'Máš funkci níže. Které volání skončí chybou?' + K(`
    func utok(sila: int, kriticky: bool = false) -> int:
        return sila * 2 if kriticky else sila
  `), ['utok(10)', 'utok(10, true)', 'utok()', 'utok(5, false)'], 2, '`sila` nemá výchozí hodnotu, takže je povinná. `kriticky` se vynechat dá.', 1);
  w('Je číslo sudé?', 'Napiš funkci `je_sude(n: int) -> bool`, která vrátí true pro sudé číslo, jinak false.', [
    'func je_sude(n: int) -> bool:',
    '    return n % 2 == 0',
  ].join('\n'), 'Porovnání `n % 2 == 0` samo vrací true, nebo false, takže `if` není potřeba.', 2);
  w('Největší ze tří', 'Napiš funkci `nejvetsi(a: int, b: int, c: int) -> int`, která vrátí největší číslo. Nepoužívej vestavěné `max()`.', [
    'func nejvetsi(a: int, b: int, c: int) -> int:',
    '    var m = a',
    '    if b > m:',
    '        m = b',
    '    if c > m:',
    '        m = c',
    '    return m',
  ].join('\n'), 'Zapamatuj si první číslo a postupně ho porovnej s ostatními. Ve hře bys napsal jen `max(a, b, c)`.', 3);

  /* ───────────── 6. Pole (Array) ───────────── */
  topic = 'Pole (Array)';
  n('Velikost pole', R + K(`
    var batoh = ["meč", "štít"]
    batoh.append("lektvar")
    batoh.append("klíč")
    print(batoh.size())
  `), 4, '`append()` přidá prvek na konec, `size()` vrátí počet prvků: 2 + 2 = 4.', 1);
  f('Záporný index', R + K(`
    var tymy = ["červení", "modří", "zelení"]
    print(tymy[-1])
  `), 'zelení', 'Index −1 je poslední prvek, −2 předposlední. Index 0 je první.', 1, ['zeleni']);
  n('pop_back', R + K(`
    var zasobnik = [1, 2, 3]
    var posledni = zasobnik.pop_back()
    print(posledni + zasobnik.size())
  `), 5, '`pop_back()` poslední prvek odebere a vrátí ho (3). V poli zbydou 2 prvky: 3 + 2 = 5.', 2);
  v('erase', R + K(`
    var cisla = [5, 10, 15, 10]
    cisla.erase(10)
    print(cisla)
  `), ['[5, 15, 10]', '[5, 15]', '[5, 10, 10]', '[5, 10, 15]'], 0, '`erase(hodnota)` smaže jen první výskyt dané hodnoty.', 2);
  v('remove_at', R + K(`
    var cisla = [5, 10, 15]
    cisla.remove_at(0)
    print(cisla)
  `), ['[10, 15]', '[5, 15]', '[5, 10]', '[5, 10, 15]'], 0, '`remove_at(index)` maže podle pozice, ne podle hodnoty. Index 0 je první prvek.', 2);
  n('Kopie pole', R + K(`
    var a = [1, 2, 3]
    var b = a.duplicate()
    b.append(4)
    print(a.size())
  `), 3, '`duplicate()` vytvoří nové pole. Bez něj by `b = a` jen odkazovalo na stejné pole a `a` by mělo 4 prvky.', 3);
  n('find', R + K(`
    var pismena = ["a", "b", "c"]
    print(pismena.find("x"))
  `), -1, '`find()` vrátí index prvku, a když prvek v poli není, vrátí −1. Na otázku „je tam?“ stačí `has()` (true/false).', 2);
  z('Práce s polem', 'Doplň názvy metod podle komentářů.', K(`
    var skore: Array[int] = [40, 75, 60]
    skore.{{a}}(90)                      # přidá 90 na konec
    skore.{{s}}()                        # seřadí od nejmenšího
    print(skore[skore.{{z}}() - 1])      # vypíše největší hodnotu
  `), [
    { id: 'a', options: ['append', 'add', 'push', 'insert'], answer: 'append' },
    { id: 's', options: ['sort', 'order', 'sorted', 'arrange'], answer: 'sort' },
    { id: 'z', options: ['size', 'length', 'count', 'len'], answer: 'size' },
  ], 'Po seřazení je největší hodnota na posledním indexu, tedy `size() - 1` (nebo `skore[-1]`).', 2);
  x('Index mimo rozsah', 'Výpis hráčů shodí hru. Klikni na řádek, který to způsobí.', [
    'var hraci = ["Eva", "Ondra", "Tom"]',
    'for i in range(hraci.size()):',
    '    print(hraci[i])',
    'print(hraci[3])',
  ], [3], { 3: 'print(hraci[2])' }, 'Pole se 3 prvky má indexy 0, 1 a 2. Index 3 už neexistuje.', 2);
  x('Typované pole', 'Do pole bodů se má přidávat jen číslo. Klikni na řádek, který skončí chybou.', [
    'var body: Array[int] = []',
    'body.append(10)',
    'body.append("dvacet")',
    'print(body)',
  ], [2], { 2: 'body.append(20)' }, '`Array[int]` přijme jen celá čísla. Typované pole chrání před omylem, kdy se do pole dostane něco jiného.', 2);
  v('filter', R + K(`
    var cisla = [1, 2, 3, 4, 5, 6]
    var suda = cisla.filter(func(x): return x % 2 == 0)
    print(suda)
  `), ['[2, 4, 6]', '[1, 3, 5]', '[false, true, false, true, false, true]', '3'], 0, '`filter()` vrátí nové pole jen s prvky, pro které funkce vrátí true. Podobně `map()` každý prvek přepočítá.', 3);
  n('Dvourozměrné pole', R + K(`
    var mapa = [
        [0, 1, 0],
        [1, 1, 0],
        [0, 0, 1],
    ]
    print(mapa[1][0] + mapa[2][2])
  `), 2, '`mapa[1]` je druhý řádek `[1, 1, 0]`, jeho prvek 0 je 1. `mapa[2][2]` je 1. Celkem 2.', 2);
  w('Součet pole', 'Napiš funkci `soucet(cisla: Array) -> int`, která vrátí součet všech čísel v poli.', [
    'func soucet(cisla: Array) -> int:',
    '    var celkem = 0',
    '    for c in cisla:',
    '        celkem += c',
    '    return celkem',
  ].join('\n'), 'Pro zkušené: totéž jde jedním řádkem `return cisla.reduce(func(acc, x): return acc + x, 0)`.', 2);

  /* ───────────── 7. Slovníky (Dictionary) ───────────── */
  topic = 'Slovníky (Dictionary)';
  f('Hodnota podle klíče', R + K(`
    var hrac = {"jmeno": "Rex", "hp": 100}
    print(hrac["jmeno"])
  `), 'Rex', 'Slovník ukládá dvojice klíč: hodnota. Hodnotu získáš přes klíč v hranatých závorkách.', 1);
  n('Změna hodnoty', R + K(`
    var hrac = {"jmeno": "Rex", "hp": 100}
    hrac["hp"] -= 35
    print(hrac["hp"])
  `), 65, 'S hodnotou ve slovníku se počítá stejně jako s proměnnou: 100 − 35 = 65.', 1);
  n('Přidání klíče', R + K(`
    var hrac = {"jmeno": "Rex", "hp": 100}
    hrac["mana"] = 50
    hrac["hp"] = 80
    print(hrac.size())
  `), 3, 'Přiřazení k novému klíči ho přidá (mana). Přiřazení k existujícímu klíči jen změní hodnotu (hp). Klíče jsou 3.', 2);
  n('get s výchozí hodnotou', R + K(`
    var hrac = {"jmeno": "Rex", "hp": 100}
    print(hrac.get("zlato", 0))
  `), 0, 'Klíč „zlato“ ve slovníku není, takže `get()` vrátí výchozí hodnotu 0 a nespadne.', 2);
  x('Chybějící klíč', 'Výpis cen v obchodě shodí hru. Klikni na řádek, který to způsobí.', [
    'var ceny = {"meč": 100, "štít": 80}',
    'print(ceny["meč"])',
    'print(ceny["luk"])',
    'print(ceny.size())',
  ], [2], { 2: 'print(ceny.get("luk", 0))' }, 'Čtení neexistujícího klíče přes `[]` je chyba. Bezpečně se čte přes `get(klíč, výchozí)` nebo se předem ověří `has(klíč)`.', 2);
  z('Inventář', 'Doplň metody slovníku tak, aby inventář počítal kusy předmětů.', K(`
    var inventar = {}

    func pridej(predmet: String) -> void:
        inventar[predmet] = inventar.{{g}}(predmet, 0) + 1

    func ma(predmet: String) -> bool:
        return inventar.{{h}}(predmet)
  `), [
    { id: 'g', options: ['get', 'find', 'has', 'keys'], answer: 'get' },
    { id: 'h', options: ['has', 'get', 'find', 'size'], answer: 'has' },
  ], '`get(klíč, 0)` vrátí dosavadní počet, nebo 0 u nového předmětu. `has(klíč)` vrací true/false.', 2);
  n('Počítání výskytů', R + K(`
    var slova = ["a", "b", "a", "c", "a"]
    var pocty = {}
    for s in slova:
        pocty[s] = pocty.get(s, 0) + 1
    print(pocty["a"])
  `), 3, 'Pro každé slovo se jeho počet zvýší o 1. „a“ je v poli třikrát.', 2);
  v('Cyklus přes slovník', R + LINES + K(`
    var ceny = {"meč": 100, "luk": 70}
    for polozka in ceny:
        print(polozka)
  `), ['meč, luk', '100, 70', 'meč: 100, luk: 70', '["meč", "luk"]'], 0, '`for` přes slovník prochází klíče, v pořadí, v jakém byly přidány. Hodnotu získáš přes `ceny[polozka]`.', 2);
  n('Součet hodnot', R + K(`
    var ceny = {"meč": 100, "luk": 70, "šíp": 5}
    var celkem = 0
    for polozka in ceny:
        celkem += ceny[polozka]
    print(celkem)
  `), 175, '100 + 70 + 5 = 175. Totéž jde přes `for cena in ceny.values():`.', 2);
  f('in u slovníku', R + K(`
    var d = {"hp": 10}
    print(10 in d)
  `), 'false', '`in` u slovníku hledá mezi klíči, ne mezi hodnotami. Klíč 10 tam není (je tam jen „hp“).', 3);
  n('Vnořený slovník', R + K(`
    var hra = {
        "hrac": {"jmeno": "Rex", "hp": 40},
        "uroven": 3,
    }
    print(hra["hrac"]["hp"] + hra["uroven"])
  `), 43, '`hra["hrac"]` je zase slovník, z něj `["hp"]` je 40. Plus úroveň 3 = 43.', 2);
  n('erase', R + K(`
    var d = {"a": 1, "b": 2, "c": 3}
    d.erase("b")
    print(d.size())
  `), 2, '`erase(klíč)` odebere klíč i s hodnotou. Zbydou „a“ a „c“.', 1);
  w('Slovník nepřítele', 'Vytvoř slovník `nepritel` s klíči "typ" (hodnota "slime"), "hp" (20) a "utok" (3). Na dalším řádku mu sniž hp o 5.', [
    'var nepritel = {"typ": "slime", "hp": 20, "utok": 3}',
    'nepritel["hp"] -= 5',
  ].join('\n'), 'Klíče jsou texty v uvozovkách, mezi klíčem a hodnotou je dvojtečka, dvojice se oddělují čárkou.', 2);

  /* ───────────── 8. Řetězce (String) ───────────── */
  topic = 'Řetězce (String)';
  n('Délka textu', R + K(`
    print("Godot".length())
  `), 5, 'U textu se počet znaků zjišťuje metodou `length()`, u pole `size()`.', 1);
  v('Velká písmena', R + K(`
    var jmeno = "rex"
    print(jmeno.to_upper())
  `), ['REX', 'Rex', 'rex', 'rEX'], 0, '`to_upper()` převede všechna písmena na velká, `to_lower()` na malá. Původní proměnnou nemění, vrací nový text.', 1);
  v('Znak podle indexu', R + K(`
    print("Godot"[1])
  `), ['o', 'G', 'd', 'Go'], 0, 'Znaky se indexují od 0 stejně jako pole: G = 0, o = 1.', 1);
  v('substr', R + K(`
    print("Procvičovna".substr(0, 6))
  `), ['Procvi', 'Procvič', 'Procv', 'rocvič'], 0, '`substr(začátek, délka)` – od indexu 0 vezme 6 znaků.', 2);
  n('split', R + K(`
    var csv = "10,20,30"
    var casti = csv.split(",")
    print(int(casti[1]) + int(casti[2]))
  `), 50, '`split(",")` rozdělí text na pole `["10", "20", "30"]`. Části jsou pořád texty, proto `int()`. 20 + 30 = 50.', 2);
  f('Formátování %', R + K(`
    print("%s má %d HP" % ["Rex", 40])
  `), 'Rex má 40 HP', '`%s` je místo pro text, `%d` pro celé číslo. Hodnoty se doplní z pole za `%` v pořadí.', 2, ['Rex ma 40 HP']);
  v('Desetinná místa', R + K(`
    print("%.2f" % 3.14159)
  `), ['3.14', '3.1', '3.142', '3'], 0, '`%.2f` vypíše desetinné číslo na 2 desetinná místa.', 2);
  f('Nuly na začátku', R + K(`
    print("%03d" % 7)
  `), '007', '`%03d` doplní číslo nulami zleva na 3 znaky – hodí se na časovače a skóre.', 3);
  x('Uvozovky v textu', 'Text s citací nejde spustit. Klikni na chybný řádek.', [
    'var jmeno = "Eva"',
    'var pozdrav = "Ahoj, " + jmeno + "!"',
    'var zprava = "Řekla: "Ahoj""',
    'print(zprava)',
  ], [2], { 2: `var zprava = 'Řekla: "Ahoj"'` }, 'Uvozovka uvnitř textu by text ukončila. Použij jednoduché uvozovky kolem textu (`\'...\'`) nebo uvozovku uvnitř zapiš jako `\\"`.', 2);
  f('replace', R + K(`
    print("Ahoj".replace("o", "0"))
  `), 'Ah0j', '`replace(co, čím)` nahradí všechny výskyty a vrátí nový text.', 1);
  f('strip_edges', R + K(`
    var vstup = "  Rex  "
    print("[" + vstup.strip_edges() + "]")
  `), '[Rex]', '`strip_edges()` odstraní mezery na začátku a na konci. Hodí se u textu, který napsal hráč.', 2);
  v('Porovnání textů', R + K(`
    var a = "Godot"
    var b = "godot"
    print(a == b, " ", a.to_lower() == b)
  `), ['false true', 'true true', 'false false', 'true false'], 0, 'Porovnání textů rozlišuje velká a malá písmena. Po `to_lower()` se texty shodují. `print` spojí argumenty bez mezer, proto je mezi nimi `" "`.', 2);
  z('Text skóre', 'Oba řádky mají vytvořit text „Skóre: 1250“. Doplň chybějící části.', K(`
    var skore := 1250
    var text1 := "Skóre: " + {{s}}(skore)
    var text2 := "Skóre: {{fmt}}" % skore
  `), [
    { id: 's', options: ['str', 'string', 'text', 'to_string'], answer: 'str' },
    { id: 'fmt', options: ['%d', '{0}', '$d', '#d'], answer: '%d' },
  ], 'Číslo převede na text `str()`. Formátovací značka pro celé číslo je `%d`.', 2);
  w('Počet písmen a', 'Napiš funkci `pocet_a(text: String) -> int`, která vrátí, kolikrát je v textu písmeno „a“. Projdi text cyklem.', [
    'func pocet_a(text: String) -> int:',
    '    var pocet = 0',
    '    for znak in text:',
    '        if znak == "a":',
    '            pocet += 1',
    '    return pocet',
  ].join('\n'), '`for` přes text prochází jednotlivé znaky. Hotová metoda na totéž je `text.count("a")`.', 3);

  /* ───────────── 9. Skript uzlu ───────────── */
  topic = 'Skript uzlu';
  z('Kostra skriptu', 'Doplň skript, který jednou vypíše zprávu, až je uzel ve scéně, a pak ho každý snímek otáčí.', K(`
    {{e}} Node2D

    func {{r}}() -> void:
        print("Uzel je ve scéně")

    func {{p}}(delta: float) -> void:
        rotation += 1.5 * delta
  `), [
    { id: 'e', options: ['extends', 'inherits', 'class', 'import'], answer: 'extends' },
    { id: 'r', options: ['_ready', '_init', '_start', 'ready'], answer: '_ready' },
    { id: 'p', options: ['_process', '_update', '_loop', '_frame'], answer: '_process' },
  ], '`extends` říká, jaký typ uzlu skript rozšiřuje. `_ready()` se zavolá jednou, když je uzel ve scéně, `_process(delta)` každý snímek.', 1);
  n('Pohyb s delta', 'O kolik pixelů se uzel posune doprava za 2 sekundy?' + K(`
    extends Node2D

    @export var rychlost := 150.0

    func _process(delta: float) -> void:
        position.x += rychlost * delta
  `), 300, '`delta` je čas od minulého snímku v sekundách. `rychlost * delta` tedy znamená 150 pixelů za sekundu, za 2 s je to 300 bez ohledu na FPS.', 2);
  c('Pohyb bez delta', 'Co se stane, když v `_process` napíšeš `position.x += 5` (bez delta)?', ['Rychlost bude záviset na FPS – na rychlejším počítači se uzel pohybuje rychleji', 'Uzel se posune o 5 pixelů za sekundu na každém počítači stejně', 'Godot ohlásí chybu, protože parametr delta se nepoužil', 'Uzel se nepohne, protože position se v _process měnit nesmí'], 0, 'Bez `delta` je posun 5 px za snímek. Při 60 FPS je to 300 px/s, při 144 FPS 720 px/s.', 2);
  x('Uzel ještě není připravený', 'Godot ohlásí chybu u proměnné. Klikni na chybný řádek.', [
    'extends Node2D',
    'var popisek = $Popisek',
    'func _ready() -> void:',
    '    popisek.text = "Start"',
  ], [1], { 1: '@onready var popisek = $Popisek' }, 'Proměnné skriptu se vytvoří dřív, než jsou ve stromu podřízené uzly. `@onready` odloží přiřazení těsně před `_ready()`, kdy už `$Popisek` existuje.', 2);
  p('Kdy se funkce volá', 'Přiřaď k funkci uzlu, kdy ji Godot zavolá.', [
    ['`_ready()`', 'jednou, když je uzel i jeho děti ve scéně'],
    ['`_process(delta)`', 'každý vykreslený snímek'],
    ['`_physics_process(delta)`', 'v pevném kroku fyziky (výchozí 60× za sekundu)'],
    ['`_input(event)`', 'při každé události vstupu (klávesa, myš…)'],
  ], 'Pohyb s fyzikou (CharacterBody2D) patří do `_physics_process`, ostatní průběžná logika do `_process`.', 2);
  c('Cesta k uzlu', 'Skript je na uzlu Hra. Pod ním je uzel UI a pod UI je Label jménem Skore. Jak se k Labelu dostaneš?', ['$UI/Skore', '$Skore', '$Hra/UI/Skore', '$"../UI/Skore"'], 0, '`$` hledá cestu od uzlu se skriptem dolů. `$UI/Skore` je totéž co `get_node("UI/Skore")`.', 2);
  z('Ukazatel skóre', 'Doplň kód, který po každém bodu přepíše text Labelu.', K(`
    extends Node2D

    var skore := 0
    {{o}} var popisek: Label = {{d}}UI/Skore

    func pridej_bod() -> void:
        skore += 1
        popisek.{{t}} = "Skóre: " + str(skore)
  `), [
    { id: 'o', options: ['@onready', '@export', '@tool', 'onready'], answer: '@onready' },
    { id: 'd', options: ['$', '&', '#', '@'], answer: '$' },
    { id: 't', options: ['text', 'value', 'label', 'string'], answer: 'text' },
  ], 'Uzel se načte přes `@onready` a `$cesta`, text Labelu je ve vlastnosti `text`. Zápis `onready` bez zavináče je z Godotu 3.', 2);
  n('Vypnutí _process', 'Kolikrát se celkem zavolá `_process`?' + K(`
    var snimky = 0

    func _process(delta: float) -> void:
        snimky += 1
        if snimky == 3:
            set_process(false)
  `), 3, '`set_process(false)` vypne další volání `_process`. Zapnout jde zase přes `set_process(true)`.', 3);
  x('Překlep v názvu', 'Skript se spustí bez chyby, ale „Start“ se nikdy nevypíše. Klikni na chybný řádek.', [
    'extends Node2D',
    'func _Ready() -> void:',
    '    print("Start")',
    'func _process(delta: float) -> void:',
    '    pass',
  ], [1], { 1: 'func _ready() -> void:' }, 'GDScript rozlišuje velká a malá písmena. `_Ready` je obyčejná vlastní funkce, kterou nikdo nevolá.', 2);
  v('queue_free a počet dětí', 'Uzel má 3 podřízené uzly. ' + R + LINES + K(`
    func _ready() -> void:
        print(get_child_count())
        for dite in get_children():
            dite.queue_free()
        print(get_child_count())
  `), ['3, 3', '3, 0', '0, 0', '3, 2'], 0, '`queue_free()` uzel nesmaže hned, ale až na konci snímku (bezpečně). V té chvíli jsou proto děti pořád 3.', 4);
  c('Co dělá @export', 'Co v tomto skriptu změní anotace `@export`?' + K(`
    @export var rychlost: float = 200.0
  `), ['Hodnotu jde nastavit v Inspektoru, pro každý uzel jinak', 'Proměnnou můžou měnit jen signály', 'Hodnota se při ukončení hry uloží na disk', 'Proměnnou pak nejde měnit kódem'], 0, 'Stejný skript (třeba nepřítele) pak může mít v každé instanci jinou rychlost, bez úpravy kódu.', 1);
  w('Otáčení spritu', 'Napiš celý skript pro uzel Sprite2D, který ho otáčí o 90 stupňů za sekundu (vlastnost `rotation_degrees`).', [
    'extends Sprite2D',
    '',
    'func _process(delta: float) -> void:',
    '    rotation_degrees += 90 * delta',
  ].join('\n'), 'Rychlost za sekundu vždy násob `delta`. V radiánech by to bylo `rotation += PI / 2 * delta`.', 2);

  /* ───────────── 10. Vstup a pohyb ───────────── */
  topic = 'Vstup a pohyb';
  z('Pohyb ve čtyřech směrech', 'Doplň pohyb postavy pohledem shora.', K(`
    extends CharacterBody2D

    const RYCHLOST = 300.0

    func _physics_process(delta: float) -> void:
        var smer := Input.{{gv}}("ui_left", "ui_right", "ui_up", "ui_down")
        {{vel}} = smer * RYCHLOST
        {{ms}}()
  `), [
    { id: 'gv', options: ['get_vector', 'get_axis', 'is_action_pressed', 'get_action'], answer: 'get_vector' },
    { id: 'vel', options: ['velocity', 'position', 'speed', 'motion'], answer: 'velocity' },
    { id: 'ms', options: ['move_and_slide', 'move_and_collide', 'translate', 'apply_force'], answer: 'move_and_slide' },
  ], '`get_vector` vrátí směr ze čtyř akcí (délka nejvýš 1). CharacterBody2D má vlastnost `velocity` a `move_and_slide()` podle ní pohne postavou a vyřeší kolize.', 2);
  c('Jeden výstřel', 'Hráč má vystřelit jednou při stisku klávesy, ne pořád, dokud ji drží. Která podmínka to splní?', ['Input.is_action_just_pressed("strelba")', 'Input.is_action_pressed("strelba")', 'Input.is_action_just_released("strelba")', 'Input.get_axis("strelba", "strelba")'], 0, '`is_action_pressed` platí po celou dobu držení. `is_action_just_pressed` jen v prvním snímku po stisku.', 1);
  n('get_axis', 'Hráč drží jen šipku doleva. Jakou hodnotu bude mít `smer`?' + K(`
    var smer := Input.get_axis("ui_left", "ui_right")
  `), -1, '`get_axis(záporná, kladná)` vrátí −1 pro první akci, 1 pro druhou a 0, když není stisknutá žádná (nebo obě).', 2);
  n('Délka vektoru', 'Jakou hodnotu vrátí `v.length()`?' + K(`
    var v := Vector2(3, 4)
  `), 5, 'Délka vektoru podle Pythagorovy věty: √(3² + 4²) = 5.', 2);
  c('Sčítání vektorů', 'Jaký je výsledek výrazu?' + K(`
    Vector2(1, 2) + Vector2(3, 4)
  `), ['Vector2(4, 6)', 'Vector2(3, 8)', 'Vector2(4, 4)', '10'], 0, 'Vektory se sčítají po složkách: x 1 + 3, y 2 + 4.', 1);
  c('Osa y míří dolů', 'Uzel je na pozici `Vector2(100, 100)`. Kde bude po tomto řádku?' + K(`
    position += Vector2.UP * 10
  `), ['Vector2(100, 90)', 'Vector2(100, 110)', 'Vector2(90, 100)', 'Vector2(110, 100)'], 0, 'Ve 2D v Godotu roste y směrem dolů. `Vector2.UP` je `(0, -1)`, takže nahoru znamená zmenšit y.', 2);
  z('Skok v plošinovce', 'Doplň gravitaci a skok.', K(`
    extends CharacterBody2D

    const GRAVITACE = 980.0
    const SILA_SKOKU = -400.0

    func _physics_process(delta: float) -> void:
        if not {{f}}():
            velocity.y += GRAVITACE * {{d}}
        if Input.is_action_just_pressed("ui_accept") and is_on_floor():
            velocity.y = {{j}}
        move_and_slide()
  `), [
    { id: 'f', options: ['is_on_floor', 'is_on_wall', 'is_jumping', 'on_ground'], answer: 'is_on_floor' },
    { id: 'd', options: ['delta', '60', '1', 'velocity'], answer: 'delta' },
    { id: 'j', options: ['SILA_SKOKU', '-SILA_SKOKU', 'GRAVITACE', '0'], answer: 'SILA_SKOKU' },
  ], 'Ve vzduchu se rychlost dolů zvyšuje o gravitaci krát delta. Skok nastaví záporné y (nahoru), proto je SILA_SKOKU záporná.', 3);
  x('Pohyb podle Godotu 3', 'Pohyb postavy je opsaný ze starého návodu a v Godotu 4 hlásí chybu. Klikni na chybný řádek.', [
    'extends CharacterBody2D',
    'var rychlost = 200',
    'func _physics_process(delta):',
    '    var smer = Input.get_axis("ui_left", "ui_right")',
    '    velocity.x = smer * rychlost',
    '    move_and_slide(velocity)',
  ], [5], { 5: '    move_and_slide()' }, 'V Godotu 4 je `velocity` vlastnost uzlu a `move_and_slide()` se volá bez argumentu. Starší návody (Godot 3) ji předávají jako parametr.', 2);
  x('Šikmo rychleji', 'Hráč jde šikmo rychleji než rovně. Klikni na řádek, který to způsobuje.', [
    'var smer = Vector2.ZERO',
    'if Input.is_action_pressed("ui_right"):',
    '    smer.x += 1',
    'if Input.is_action_pressed("ui_down"):',
    '    smer.y += 1',
    'velocity = smer * RYCHLOST',
  ], [5], { 5: 'velocity = smer.normalized() * RYCHLOST' }, 'Vektor (1, 1) má délku asi 1,41. `normalized()` ho zkrátí na délku 1. (`Input.get_vector` to udělá sám.)', 3);
  c('Délka šikmého vektoru', 'Jakou hodnotu vrátí `Vector2(1, 1).length()`?', ['přibližně 1.41', 'přesně 1', 'přesně 2', 'přibližně 0.71'], 0, '√(1² + 1²) = √2 ≈ 1,41. Proto je potřeba směr normalizovat.', 2);
  c('Směr k hráči', 'Nepřítel má jít k hráči. Který výraz dá správný směr (délky 1)?', ['(hrac.position - position).normalized()', '(position - hrac.position).normalized()', 'hrac.position.normalized()', 'position + hrac.position'], 0, 'Směr z A do B je B − A. Druhá možnost by vedla od hráče pryč.', 2);
  c('Natočení za myší', 'Co dělá tento řádek v `_process`?' + K(`
    look_at(get_global_mouse_position())
  `), ['Natočí uzel směrem ke kurzoru myši', 'Přesune uzel přímo na pozici kurzoru myši', 'Natočí kameru tak, aby sledovala myš', 'Vypíše do konzole pozici kurzoru myši'], 0, '`look_at()` uzel jen otočí. Přesunutí by bylo `global_position = get_global_mouse_position()`.', 1);
  o('Pohyb doleva a doprava', 'Seřaď řádky skriptu postavy, která chodí doleva a doprava. Odsazení si domysli.', [
    'func _physics_process(delta: float) -> void:',
    'var smer := Input.get_axis("ui_left", "ui_right")',
    'velocity.x = smer * RYCHLOST',
    'move_and_slide()',
  ], 'Nejdřív se zjistí vstup, z něj se spočítá rychlost a nakonec `move_and_slide()` postavou pohne.', 2);
  w('Postava se šipkami', 'Napiš skript pro CharacterBody2D, který postavou pohybuje doleva a doprava (akce ui_left a ui_right) rychlostí 250.', [
    'extends CharacterBody2D',
    '',
    'const RYCHLOST = 250.0',
    '',
    'func _physics_process(delta: float) -> void:',
    '    var smer := Input.get_axis("ui_left", "ui_right")',
    '    velocity.x = smer * RYCHLOST',
    '    move_and_slide()',
  ].join('\n'), 'U `velocity` se `delta` nenásobí – `move_and_slide()` ho použije samo.', 3);

  /* ───────────── 11. Signály a await ───────────── */
  topic = 'Signály a await';
  z('Vlastní signál', 'Doplň skript, který po zásahu oznámí nový počet životů.', K(`
    {{s}} zivoty_zmeneny(nove_zivoty: int)

    var zivoty := 3

    func zasah() -> void:
        zivoty -= 1
        zivoty_zmeneny.{{e}}(zivoty)
  `), [
    { id: 's', options: ['signal', 'event', 'emit', 'func'], answer: 'signal' },
    { id: 'e', options: ['emit', 'call', 'send', 'connect'], answer: 'emit' },
  ], 'Signál se deklaruje slovem `signal` a vysílá metodou `emit()`. Argumenty z `emit` dostanou všechny připojené funkce.', 1);
  z('Připojení tlačítka', 'Doplň kód tak, aby se po kliknutí na tlačítko vypsalo „Klik!“.', K(`
    func _ready() -> void:
        $Tlacitko.pressed.{{c}}({{h}})

    func _on_tlacitko_pressed() -> void:
        print("Klik!")
  `), [
    { id: 'c', options: ['connect', 'emit', 'bind', 'call'], answer: 'connect' },
    { id: 'h', options: ['_on_tlacitko_pressed', '_on_tlacitko_pressed()', '"_on_tlacitko_pressed"', 'self'], answer: '_on_tlacitko_pressed' },
  ], 'Předává se samotná funkce, bez závorek. Se závorkami by se funkce hned zavolala a předal by se její výsledek.', 2);
  x('Volání místo předání', 'Připojení signálu časovače skončí chybou. Klikni na chybný řádek.', [
    'func _ready() -> void:',
    '    $Casovac.timeout.connect(_on_casovac_timeout())',
    'func _on_casovac_timeout() -> void:',
    '    print("Čas vypršel")',
  ], [1], { 1: '    $Casovac.timeout.connect(_on_casovac_timeout)' }, '`connect()` chce funkci (Callable). `_on_casovac_timeout()` funkci hned zavolá a předá její výsledek (nic).', 2);
  x('Připojení podle Godotu 3', 'Připojení tlačítka je opsané ze starého návodu a v Godotu 4 hlásí chybu. Klikni na chybný řádek.', [
    'func _ready() -> void:',
    '    $Tlacitko.connect("pressed", self, "_on_pressed")',
    'func _on_pressed() -> void:',
    '    print("Klik")',
  ], [1], { 1: '    $Tlacitko.pressed.connect(_on_pressed)' }, 'Zápis se třemi argumenty je z Godotu 3. V Godotu 4 se připojuje přes signál jako vlastnost: `uzel.signal.connect(funkce)`.', 2);
  v('await bez čekání', R + LINES + K(`
    func _ready() -> void:
        print("A")
        odpocet()
        print("C")

    func odpocet() -> void:
        await get_tree().create_timer(1.0).timeout
        print("B")
  `), ['A, C, B', 'A, B, C', 'B, A, C', 'A, C'], 0, 'Na `await` se funkce `odpocet` pozastaví a `_ready` hned pokračuje („C“). Po vteřině doběhne „B“. Aby `_ready` počkala, napiš `await odpocet()`.', 4);
  v('await s čekáním', R + LINES + K(`
    func _ready() -> void:
        print("A")
        await odpocet()
        print("C")

    func odpocet() -> void:
        await get_tree().create_timer(1.0).timeout
        print("B")
  `), ['A, B, C', 'A, C, B', 'B, A, C', 'A, B'], 0, 'Díky `await odpocet()` počká `_ready`, až `odpocet` doběhne celá.', 3);
  n('Kolikrát se funkce zavolá', 'Jakou hodnotu má `pocet` na konci `_ready()`?' + K(`
    signal zasah

    var pocet := 0

    func _ready() -> void:
        zasah.connect(_on_zasah)
        zasah.emit()
        zasah.emit()
        zasah.emit()

    func _on_zasah() -> void:
        pocet += 1
  `), 3, 'Každé `emit()` hned zavolá všechny připojené funkce. Signál se vyslal třikrát.', 2);
  x('Počet parametrů', 'Při vyslání signálu se objeví chyba. Klikni na řádek, který je potřeba opravit.', [
    'signal skore_zmeneno(nove_skore: int)',
    'func _ready() -> void:',
    '    skore_zmeneno.connect(_on_skore_zmeneno)',
    '    skore_zmeneno.emit(10)',
    'func _on_skore_zmeneno() -> void:',
    '    print("Skóre se změnilo")',
  ], [4], { 4: 'func _on_skore_zmeneno(nove_skore: int) -> void:' }, 'Signál posílá jeden argument, takže ho připojená funkce musí přijmout.', 3);
  c('Mince', 'Co dělá tento skript na uzlu Area2D?' + K(`
    extends Area2D

    func _ready() -> void:
        body_entered.connect(_on_body_entered)

    func _on_body_entered(body: Node2D) -> void:
        if body.is_in_group("hrac"):
            queue_free()
  `), ['Když do oblasti vstoupí hráč, oblast (třeba mince) zmizí', 'Když do oblasti vstoupí hráč, smaže se hráč', 'Když do oblasti vstoupí těleso, přidá ho do skupiny „hrac“', 'Oblast zmizí, kdykoli do ní vstoupí jakékoli těleso'], 0, '`queue_free()` bez uzlu před tečkou maže sám sebe (oblast). Podmínka propustí jen uzly ve skupině „hrac“.', 2);
  z('Časovač', 'Doplň kód, který každé 2 sekundy vypíše „Spawn nepřítele“.', K(`
    @onready var casovac: Timer = $Casovac

    func _ready() -> void:
        casovac.wait_time = 2.0
        casovac.{{t}}.connect(_on_casovac_timeout)
        casovac.{{st}}()

    func _on_casovac_timeout() -> void:
        print("Spawn nepřítele")
  `), [
    { id: 't', options: ['timeout', 'finished', 'ended', 'tick'], answer: 'timeout' },
    { id: 'st', options: ['start', 'play', 'run', 'begin'], answer: 'start' },
  ], 'Timer po uplynutí `wait_time` vyšle signál `timeout`. Pokud nemá zapnuté `one_shot`, běží znovu dokola.', 2);
  f('bind', 'Hráč klikne na Tlacitko2. Co se vypíše?' + K(`
    func _ready() -> void:
        $Tlacitko1.pressed.connect(_on_volba.bind(1))
        $Tlacitko2.pressed.connect(_on_volba.bind(2))

    func _on_volba(cislo: int) -> void:
        print("Volba ", cislo)
  `), 'Volba 2', '`bind()` k funkci přibalí argument. Jedna funkce tak obslouží víc tlačítek.', 3);
  w('Signál smrti', 'Napiš do skriptu: signál `zemrel`, proměnnou `zivoty := 3` a funkci `zasah()`, která ubere život a když dojdou, vyšle `zemrel`.', [
    'signal zemrel',
    '',
    'var zivoty := 3',
    '',
    'func zasah() -> void:',
    '    zivoty -= 1',
    '    if zivoty <= 0:',
    '        zemrel.emit()',
  ].join('\n'), 'Hráč nemusí vědět, kdo na jeho smrt reaguje (UI, zvuk, restart). Jen vyšle signál a ostatní uzly se připojí.', 3);

  /* ───────────── 12. Scény, instance a třídy ───────────── */
  topic = 'Scény, instance a třídy';
  z('Střelba', 'Doplň funkci, která vytvoří střelu ze scény a přidá ji do hry.', K(`
    const STRELA = {{pl}}("res://strela.tscn")

    func vystrel() -> void:
        var strela = STRELA.{{in}}()
        strela.position = position
        get_parent().{{ac}}(strela)
  `), [
    { id: 'pl', options: ['preload', 'import', 'include', 'require'], answer: 'preload' },
    { id: 'in', options: ['instantiate', 'instance', 'new', 'duplicate'], answer: 'instantiate' },
    { id: 'ac', options: ['add_child', 'append', 'add', 'spawn'], answer: 'add_child' },
  ], '`preload` načte scénu už při načtení skriptu, `instantiate()` z ní vyrobí nový uzel a `add_child()` ho vloží do stromu scény. `instance()` je zápis z Godotu 3.', 2);
  x('Instance podle Godotu 3', 'Vytvoření mince je opsané ze starého návodu a v Godotu 4 hlásí chybu. Klikni na chybný řádek.', [
    'const MINCE = preload("res://mince.tscn")',
    'func vytvor_minci() -> void:',
    '    var mince = MINCE.instance()',
    '    mince.position = Vector2(100, 50)',
    '    add_child(mince)',
  ], [2], { 2: '    var mince = MINCE.instantiate()' }, 'Metoda se v Godotu 4 jmenuje `instantiate()`.', 2);
  c('Mince se neobjeví', 'Kód proběhne bez chyby, ale mince se ve hře neobjeví. Proč?' + K(`
    const MINCE = preload("res://mince.tscn")

    func vytvor_minci() -> void:
        var mince = MINCE.instantiate()
        mince.position = Vector2(100, 50)
  `), ['Instance se nepřidala do stromu scény – chybí add_child(mince)', 'preload nejde uložit do konstanty, scéna se tak nenačte', 'position se musí nastavit až po přidání do stromu scény', 'Scéna mince musí mít vlastní skript, jinak se nevykreslí'], 0, 'Uzel, který není ve stromu scény, se nevykresluje ani nevolá `_process`.', 2);
  n('Skupiny', 'Uzel se skriptem je ve scéně a ve skupině „nepratele“ zatím nic není. Co se vypíše?' + K(`
    const NEPRITEL = preload("res://nepritel.tscn")

    func _ready() -> void:
        for i in 4:
            var n = NEPRITEL.instantiate()
            n.add_to_group("nepratele")
            add_child(n)
        print(get_tree().get_nodes_in_group("nepratele").size())
  `), 4, 'Každá ze čtyř instancí se přidala do skupiny a do stromu. `get_nodes_in_group` vrátí pole uzlů ve skupině.', 2);
  c('call_group', 'Co udělá tento řádek?' + K(`
    get_tree().call_group("nepratele", "zmraz")
  `), ['Zavolá funkci zmraz() na všech uzlech ve skupině „nepratele“', 'Vytvoří skupinu „nepratele“ s funkcí zmraz', 'Zavolá zmraz() jen u prvního nepřítele', 'Smaže všechny nepřátele ve skupině'], 0, 'Skupiny jsou jako štítky. Hodí se, když potřebuješ něco udělat se všemi nepřáteli najednou.', 2);
  n('Vlastní třída', R + K(`
    # soubor zbran.gd
    class_name Zbran
    extends RefCounted

    var poskozeni: int

    func _init(p: int) -> void:
        poskozeni = p

    # v jiném skriptu
    func _ready() -> void:
        var mec = Zbran.new(25)
        var luk = Zbran.new(15)
        print(mec.poskozeni + luk.poskozeni)
  `), 40, '`class_name` zaregistruje třídu pod jménem. `new()` vytvoří objekt a zavolá `_init` s předanými argumenty. Každý objekt má vlastní `poskozeni`.', 3);
  f('Dědičnost', R + K(`
    # zvire.gd
    class_name Zvire
    extends RefCounted

    func zvuk() -> String:
        return "..."

    # pes.gd
    class_name Pes
    extends Zvire

    func zvuk() -> String:
        return "Haf"

    # v jiném skriptu
    func _ready() -> void:
        var z: Zvire = Pes.new()
        print(z.zvuk())
  `), 'Haf', 'Pes dědí ze Zvířete a funkci `zvuk()` přepisuje. Zavolá se verze podle skutečného objektu, tedy psa.', 3);
  c('Operátor is', 'Co testuje tato podmínka v `_on_body_entered(body)`?' + K(`
    if body is Nepritel:
  `), ['Jestli je body instancí třídy Nepritel (nebo jejího potomka)', 'Jestli se uzel body ve stromu scény jmenuje „Nepritel“', 'Jestli je body přidaný do skupiny „Nepritel“', 'Jestli body ještě existuje a nebyl smazán'], 0, '`is` kontroluje typ (třídu z `class_name`). Na skupinu se ptá `body.is_in_group("nepratele")`.', 2);
  cmp('Godot 3, nebo Godot 4', 'Návody na internetu jsou často pro starý Godot 3. Rozhodni, ze které verze zápis je.', 'Godot 3 (starý zápis)', 'Godot 4 (aktuální)', [
    ['`onready var hp = $HP`', 'left'],
    ['`@onready var hp = $HP`', 'right'],
    ['`yield(get_tree().create_timer(1), "timeout")`', 'left'],
    ['`await get_tree().create_timer(1).timeout`', 'right'],
    ['`var s = SCENA.instance()`', 'left'],
    ['`var s = SCENA.instantiate()`', 'right'],
    ['`export var rychlost = 200`', 'left'],
    ['`@export var rychlost = 200`', 'right'],
  ], 'Godot 4 přidal anotace se zavináčem (`@export`, `@onready`), `yield` nahradil `await` a `instance()` přejmenoval na `instantiate()`.', 2);
  c('Další úroveň', 'Který řádek v Godotu 4 přepne hru na scénu další úrovně?', ['get_tree().change_scene_to_file("res://uroven_2.tscn")', 'get_tree().change_scene("res://uroven_2.tscn")', 'load_scene("res://uroven_2.tscn")', 'get_tree().reload_current_scene("res://uroven_2.tscn")'], 0, '`change_scene()` je z Godotu 3. `reload_current_scene()` načte znovu aktuální scénu (restart úrovně) a parametr nemá.', 2);
  x('Exportovaná scéna', 'Střela ze scény nastavené v Inspektoru se nevytvoří a Godot ohlásí chybu. Klikni na chybný řádek.', [
    '@export var strela_scena: PackedScene',
    'func vystrel() -> void:',
    '    var s = strela_scena.new()',
    '    add_child(s)',
  ], [2], { 2: '    var s = strela_scena.instantiate()' }, 'Ze scény (PackedScene) se uzel vytváří přes `instantiate()`. `new()` se volá na třídě, ne na načtené scéně.', 3);
  c('Globální skóre', 'Skript `global.gd` je v Autoloadu pod jménem Global a má `var skore = 0`. Jak přičteš bod z libovolného skriptu?', ['Global.skore += 1', 'skore += 1', 'Autoload.Global.skore += 1', 'get_tree().skore += 1'], 0, 'Autoload je uzel, který existuje po celou hru a je dostupný pod svým jménem z každého skriptu. Hodí se na skóre, nastavení nebo uložení hry.', 2);
  w('Spawn nepřátel', 'Napiš funkci `spawn(pocet: int)`, která vytvoří `pocet` nepřátel ze scény "res://nepritel.tscn" na náhodném x od 0 do 500 (y = 0) a přidá je jako podřízené uzly. Scénu načti do konstanty.', [
    'const NEPRITEL = preload("res://nepritel.tscn")',
    '',
    'func spawn(pocet: int) -> void:',
    '    for i in pocet:',
    '        var n = NEPRITEL.instantiate()',
    '        n.position = Vector2(randf_range(0, 500), 0)',
    '        add_child(n)',
  ].join('\n'), 'Postup je vždy stejný: načíst scénu, `instantiate()`, nastavit vlastnosti, `add_child()`.', 3);

  /* ───────────── Další úlohy „Napiš kód“ ─────────────
     Přidané na konec, aby se nezměnila ID dřívějších úloh (uložený postup). */
  topic = 'Proměnné a typy';
  w('Typované proměnné', 'Napiš tři proměnné se statickým typem: `rychlost` (float, 120.5), `je_nazivu` (bool, true) a `pozice` (Vector2 s hodnotou 0, 0).', [
    'var rychlost: float = 120.5',
    'var je_nazivu: bool = true',
    'var pozice: Vector2 = Vector2(0, 0)',
  ].join('\n'), 'Typ se píše za dvojtečku. Místo `Vector2(0, 0)` jde napsat i konstantu `Vector2.ZERO`.', 1);
  w('Text na číslo', 'V proměnné `vstup` je text "42" (hráč ho napsal do políčka). Napiš dva řádky: převeď ho na celé číslo do proměnné `cislo` a vypiš `cislo + 8`.', [
    'var cislo := int(vstup)',
    'print(cislo + 8)',
  ].join('\n'), 'Bez převodu by `vstup + 8` skončilo chybou (text + číslo). Totéž dělá `vstup.to_int()`.', 2);
  w('Prohození hodnot', 'Máš `var a = 3` a `var b = 9`. Napiš kód, který hodnoty prohodí (a bude 9, b bude 3).', [
    'var pom = a',
    'a = b',
    'b = pom',
  ].join('\n'), 'Bez pomocné proměnné by se jedna hodnota ztratila. GDScript neumí zápis `a, b = b, a` z Pythonu.', 2);
  w('Věta z proměnných', 'Máš `var jmeno := "Rex"` a `var level := 4`. Napiš jeden řádek, který vypíše `Rex má level 4`.', 'print(jmeno + " má level " + str(level))', 'Číslo je potřeba převést přes `str()`. Jiná možnost: `print("%s má level %d" % [jmeno, level])` nebo `print(jmeno, " má level ", level)`.', 1);

  topic = 'Operátory a výpočty';
  w('Minuty a sekundy', 'V `var cas := 135` jsou sekundy. Napiš kód, který vypíše čas ve tvaru minuty:sekundy, tedy `2:15`.', [
    'var minuty := cas / 60',
    'var sekundy := cas % 60',
    'print(str(minuty) + ":" + str(sekundy))',
  ].join('\n'), 'Celočíselné dělení dá celé minuty, `%` zbytek. Aby 125 s vypsalo `2:05` a ne `2:5`, použij `print("%d:%02d" % [minuty, sekundy])`.', 2);
  w('Léčení s limitem', 'Napiš jeden řádek, který přičte `lecba` k `hp`, ale tak, aby hp nikdy nepřesáhlo `MAX_HP` a neklesla pod 0.', 'hp = clamp(hp + lecba, 0, MAX_HP)', '`clamp(hodnota, min, max)` hodnotu ořízne do rozsahu. Pro celá čísla existuje i `clampi()`. Stačilo by i `hp = min(hp + lecba, MAX_HP)`, pokud lecba není záporná.', 2);
  w('Dvě kostky', 'Napiš kód, který hodí dvěma šestistěnnými kostkami (každá zvlášť, `randi_range`) a vypíše součet.', [
    'var k1 := randi_range(1, 6)',
    'var k2 := randi_range(1, 6)',
    'print(k1 + k2)',
  ].join('\n'), '`randi_range(1, 6)` zahrnuje obě meze. `randi_range(2, 12)` by nebylo totéž – součty by byly všechny stejně pravděpodobné.', 2);
  w('Může zaútočit?', 'Napiš jeden řádek, který do nové proměnné `muze_utocit` uloží true, jen když je `energie` aspoň 10 a hráč není omráčený (`omraceny` je false).', 'var muze_utocit := energie >= 10 and not omraceny', 'Výsledek porovnání je přímo bool, `if` není potřeba. Místo `and`/`not` jde psát i `&&`/`!`.', 2);

  topic = 'Podmínky a match';
  w('Známka z bodů', 'Podle proměnné `body` (0–100) vypiš známku: 90 a víc → 1, 75 a víc → 2, 50 a víc → 3, jinak 5.', [
    'if body >= 90:',
    '    print(1)',
    'elif body >= 75:',
    '    print(2)',
    'elif body >= 50:',
    '    print(3)',
    'else:',
    '    print(5)',
  ].join('\n'), 'Hranice jdou od nejvyšší. `elif` se zkouší jen tehdy, když předchozí podmínky neplatily, takže stačí jedna mez.', 2);
  w('Směr podle klávesy', 'Proměnná `klavesa` obsahuje "w", "a", "s" nebo "d". Napiš `match`, který vypíše „nahoru“, „doleva“, „dolů“ nebo „doprava“. Pro cokoli jiného vypiš „neznámá klávesa“.', [
    'match klavesa:',
    '    "w":',
    '        print("nahoru")',
    '    "a":',
    '        print("doleva")',
    '    "s":',
    '        print("dolů")',
    '    "d":',
    '        print("doprava")',
    '    _:',
    '        print("neznámá klávesa")',
  ].join('\n'), '`_` je větev pro všechno ostatní (jako `default` v jiných jazycích). V `match` se nepíše `break`.', 2);
  w('Stavy postavy', 'Napiš do skriptu enum `Stav` s hodnotami STOJI, BEZI a SKACE, proměnnou `stav` nastavenou na STOJI a funkci `_ready()`, která při stavu SKACE vypíše „ve vzduchu“.', [
    'enum Stav { STOJI, BEZI, SKACE }',
    '',
    'var stav := Stav.STOJI',
    '',
    'func _ready() -> void:',
    '    if stav == Stav.SKACE:',
    '        print("ve vzduchu")',
  ].join('\n'), 'K hodnotám se přistupuje přes jméno enumu: `Stav.SKACE`. Enum je čitelnější než čísla 0, 1, 2.', 2);
  w('Výsledek jedním řádkem', 'Napiš jeden řádek, který do nové proměnné `text` uloží „vyhrál“, když `skore > 100`, jinak „prohrál“.', 'var text := "vyhrál" if skore > 100 else "prohrál"', 'Ternární výraz v GDScriptu: `A if podmínka else B`. Zápis `podmínka ? A : B` z jiných jazyků nefunguje.', 2);

  topic = 'Cykly';
  w('Odpočet', 'Napiš kód, který vypíše čísla 10, 9, 8 … 1 (každé na řádek) a nakonec „Start!“.', [
    'for i in range(10, 0, -1):',
    '    print(i)',
    'print("Start!")',
  ].join('\n'), 'Třetí argument `range` je krok. Horní mez se nezahrnuje, proto 0, aby poslední číslo bylo 1. „Start!“ je bez odsazení, tedy až po cyklu.', 2);
  w('Součet přes while', 'Pomocí cyklu `while` spočítej součet čísel 1 až 100 a vypiš ho (5050).', [
    'var i := 1',
    'var soucet := 0',
    'while i <= 100:',
    '    soucet += i',
    '    i += 1',
    'print(soucet)',
  ].join('\n'), 'Nezapomeň v `while` zvyšovat `i`, jinak cyklus nikdy neskončí a hra zamrzne.', 2);
  w('První záporné číslo', 'Projdi pole `cisla`, vypiš první záporné číslo a hned cyklus ukonči.', [
    'for c in cisla:',
    '    if c < 0:',
    '        print(c)',
    '        break',
  ].join('\n'), '`break` ukončí celý cyklus, takže se další záporná čísla už nevypíšou.', 2);
  w('Schody z hvězdiček', 'Napiš cyklus, který vypíše čtyři řádky: `*`, `**`, `***`, `****`.', [
    'for i in range(1, 5):',
    '    print("*".repeat(i))',
  ].join('\n'), '`repeat(n)` zopakuje text n-krát. Bez něj: vnitřní cyklus `for j in i:` přidává do proměnné `radek` po jedné hvězdičce a po něm `print(radek)`.', 3);

  topic = 'Funkce';
  w('Plocha obdélníku', 'Napiš funkci `plocha(sirka: float, vyska: float) -> float`, která vrátí plochu obdélníku.', [
    'func plocha(sirka: float, vyska: float) -> float:',
    '    return sirka * vyska',
  ].join('\n'), 'Funkce výsledek vrací přes `return`, nevypisuje ho. Co s ním udělat, rozhodne ten, kdo ji zavolá.', 1);
  w('Pozdrav s výchozí hodnotou', 'Napiš funkci `pozdrav(jmeno: String = "hráči")`, která vypíše `Ahoj, <jmeno>!`. Zavolání `pozdrav()` vypíše `Ahoj, hráči!`.', [
    'func pozdrav(jmeno: String = "hráči") -> void:',
    '    print("Ahoj, " + jmeno + "!")',
  ].join('\n'), 'Výchozí hodnota se použije, když argument vynecháš. Parametry s výchozí hodnotou musí být až za povinnými.', 2);
  w('Faktoriál', 'Napiš funkci `faktorial(n: int) -> int`. Např. `faktorial(5)` vrátí 120 (5 · 4 · 3 · 2 · 1).', [
    'func faktorial(n: int) -> int:',
    '    if n <= 1:',
    '        return 1',
    '    return n * faktorial(n - 1)',
  ].join('\n'), 'Rekurzivní řešení: funkce volá sama sebe s menším číslem, dokud nedojde k 1. Jde to i cyklem: `var v = 1`, `for i in range(2, n + 1): v *= i`.', 3);
  w('Poškození přes brnění', 'Napiš funkci `poskozeni(utok: int, brneni: int) -> int`, která vrátí `utok - brneni`, ale vždy aspoň 1.', [
    'func poskozeni(utok: int, brneni: int) -> int:',
    '    return max(utok - brneni, 1)',
  ].join('\n'), '`max()` vybere větší číslo, takže výsledek nikdy neklesne pod 1. S `if`: když je rozdíl menší než 1, vrať 1.', 2);

  topic = 'Pole (Array)';
  w('Inventář', 'Vytvoř prázdné pole `inventar` typu `Array[String]`, přidej do něj "meč" a "lektvar" a vypiš počet předmětů.', [
    'var inventar: Array[String] = []',
    'inventar.append("meč")',
    'inventar.append("lektvar")',
    'print(inventar.size())',
  ].join('\n'), 'Typované pole hlídá, aby se do něj dostal jen text. Počet prvků vrací `size()`, ne `length`.', 1);
  w('Jen kladná čísla', 'Napiš funkci `kladna(cisla: Array) -> Array`, která vrátí nové pole jen s čísly většími než 0.', [
    'func kladna(cisla: Array) -> Array:',
    '    var vysledek = []',
    '    for c in cisla:',
    '        if c > 0:',
    '            vysledek.append(c)',
    '    return vysledek',
  ].join('\n'), 'Původní pole zůstane beze změny. Kratší zápis: `return cisla.filter(func(c): return c > 0)`.', 2);
  w('Klíč od dveří', 'Napiš podmínku: když pole `inventar` obsahuje "klíč", odeber ho z pole a vypiš „Dveře se otevřely“.', [
    'if "klíč" in inventar:',
    '    inventar.erase("klíč")',
    '    print("Dveře se otevřely")',
  ].join('\n'), '`in` (nebo `inventar.has("klíč")`) zjistí, jestli tam prvek je. `erase()` maže podle hodnoty, `remove_at()` podle indexu.', 2);
  w('Průměr pole', 'Napiš funkci `prumer(cisla: Array) -> float`, která vrátí průměr čísel. Pro prázdné pole vrať 0.0.', [
    'func prumer(cisla: Array) -> float:',
    '    if cisla.is_empty():',
    '        return 0.0',
    '    var soucet = 0',
    '    for c in cisla:',
    '        soucet += c',
    '    return float(soucet) / cisla.size()',
  ].join('\n'), 'Bez kontroly prázdného pole by se dělilo nulou. `float()` zajistí desetinné dělení, jinak by 7 / 2 dalo 3.', 3);

  topic = 'Slovníky (Dictionary)';
  w('Výpis ceníku', 'Máš `var cenik = {"meč": 50, "štít": 30, "lektvar": 10}`. Napiš cyklus, který vypíše každý předmět ve tvaru `meč: 50`.', [
    'for predmet in cenik:',
    '    print(predmet + ": " + str(cenik[predmet]))',
  ].join('\n'), '`for` přes slovník prochází klíče. Hodnotu získáš přes `cenik[predmet]`.', 2);
  w('Cena bez chyby', 'Napiš funkci `cena(predmet: String) -> int`, která vrátí cenu ze slovníku `cenik`. Když předmět v ceníku není, vrátí -1. Nepoužívej `if`.', [
    'func cena(predmet: String) -> int:',
    '    return cenik.get(predmet, -1)',
  ].join('\n'), '`get(klíč, výchozí)` vrátí výchozí hodnotu, když klíč chybí. `cenik[predmet]` by u chybějícího klíče skončilo chybou.', 2);
  w('Kolikrát které slovo', 'Napiš funkci `spocitej(slova: Array) -> Dictionary`, která vrátí slovník, kolikrát se každé slovo v poli objevilo. Pro `["a", "b", "a"]` vrátí `{"a": 2, "b": 1}`.', [
    'func spocitej(slova: Array) -> Dictionary:',
    '    var pocty = {}',
    '    for s in slova:',
    '        pocty[s] = pocty.get(s, 0) + 1',
    '    return pocty',
  ].join('\n'), 'Trik je `get(s, 0)`: u nového slova začne na 0, u známého vezme dosavadní počet.', 3);
  w('Nákup v obchodě', 'Hráč má `var penize := 70`. Napiš kód, který koupí "meč" z `cenik`: když má dost peněz, odečte cenu a vypíše „Koupeno“, jinak vypíše „Málo peněz“.', [
    'if penize >= cenik["meč"]:',
    '    penize -= cenik["meč"]',
    '    print("Koupeno")',
    'else:',
    '    print("Málo peněz")',
  ].join('\n'), 'Pozor na `>=` – když má hráč přesně tolik, kolik předmět stojí, nákup má projít.', 2);

  topic = 'Řetězce (String)';
  w('Iniciály', 'Napiš funkci `inicialy(jmeno: String, prijmeni: String) -> String`. Pro "Jan" a "Novák" vrátí `J.N.`.', [
    'func inicialy(jmeno: String, prijmeni: String) -> String:',
    '    return jmeno[0] + "." + prijmeni[0] + "."',
  ].join('\n'), 'Text se indexuje jako pole, `jmeno[0]` je první znak (zase text). Jinak: `jmeno.left(1)`.', 2);
  w('Obrácený text', 'Napiš funkci `obrat(text: String) -> String`, která vrátí text pozpátku. Pro "kolo" vrátí "olok".', [
    'func obrat(text: String) -> String:',
    '    var vysledek = ""',
    '    for znak in text:',
    '        vysledek = znak + vysledek',
    '    return vysledek',
  ].join('\n'), 'Každý další znak se přidá na začátek, takže se pořadí otočí. Jinak: cyklus `for i in range(text.length() - 1, -1, -1)` a `vysledek += text[i]`.', 3);
  w('Rozdělení příkazu', 'Hráč napsal do konzole `var vstup = "jdi sever"`. Napiš kód, který text rozdělí podle mezery, první slovo uloží do `prikaz`, druhé do `smer` a obě vypíše.', [
    'var casti = vstup.split(" ")',
    'var prikaz = casti[0]',
    'var smer = casti[1]',
    'print(prikaz, " ", smer)',
  ].join('\n'), '`split()` vrátí pole kusů textu. Ve skutečné hře nejdřív zkontroluj `casti.size()`, jinak by příkaz bez druhého slova spadl.', 2);
  w('Skóre s nulami', 'Pro `var skore = 42` vypiš `Skóre: 00042` (vždy 5 číslic). Použij formátovací operátor `%`.', 'print("Skóre: %05d" % skore)', '`%05d` = celé číslo na 5 míst, zleva doplněné nulami. Jinak: `str(skore).pad_zeros(5)`.', 2);

  topic = 'Skript uzlu';
  w('Pohyb doprava', 'Napiš celý skript pro Node2D s proměnnou `rychlost` nastavitelnou v Inspektoru (výchozí 100.0), který uzel každý snímek posouvá doprava touto rychlostí v pixelech za sekundu.', [
    'extends Node2D',
    '',
    '@export var rychlost: float = 100.0',
    '',
    'func _process(delta: float) -> void:',
    '    position.x += rychlost * delta',
  ].join('\n'), '`@export` zobrazí proměnnou v Inspektoru. Násobení `delta` zajistí stejnou rychlost při 30 i 144 FPS.', 2);
  w('Popisek skóre', 'Uzel má podřízený Label pojmenovaný `Skore`. Napiš proměnnou `popisek`, která na něj odkazuje (až je uzel připravený), a funkci `_ready()`, která nastaví jeho text na „Skóre: 0“.', [
    '@onready var popisek: Label = $Skore',
    '',
    'func _ready() -> void:',
    '    popisek.text = "Skóre: 0"',
  ].join('\n'), 'Bez `@onready` by se `$Skore` hledal dřív, než uzel existuje ve stromu, a proměnná by byla `null`.', 2);
  w('Zmizení po třech sekundách', 'Napiš skript pro Node2D s proměnnou `zbyva := 3.0`, který v `_process` odpočítává čas a po 3 sekundách uzel smaže.', [
    'extends Node2D',
    '',
    'var zbyva := 3.0',
    '',
    'func _process(delta: float) -> void:',
    '    zbyva -= delta',
    '    if zbyva <= 0:',
    '        queue_free()',
  ].join('\n'), '`delta` je čas od minulého snímku v sekundách, takže odečítáním dostaneš odpočet. Na totéž jde použít uzel Timer nebo `await get_tree().create_timer(3.0).timeout`.', 3);
  w('Skrýt všechny děti', 'Napiš funkci `_ready()`, která projde všechny podřízené uzly a každý skryje.', [
    'func _ready() -> void:',
    '    for dite in get_children():',
    '        dite.visible = false',
  ].join('\n'), '`get_children()` vrací pole přímých dětí. Vlastnost `visible` mají jen viditelné uzly (Node2D, Control…), jinak by šlo použít `dite.hide()`.', 2);

  topic = 'Vstup a pohyb';
  w('Pohyb všemi směry', 'Napiš skript pro CharacterBody2D (pohled shora), který postavou pohybuje šipkami všemi směry (ui_left, ui_right, ui_up, ui_down) rychlostí 200.', [
    'extends CharacterBody2D',
    '',
    'const RYCHLOST = 200.0',
    '',
    'func _physics_process(delta: float) -> void:',
    '    var smer := Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")',
    '    velocity = smer * RYCHLOST',
    '    move_and_slide()',
  ].join('\n'), '`get_vector()` vrátí směr s délkou nejvýš 1, takže postava není šikmo rychlejší. Pořadí akcí: vlevo, vpravo, nahoru, dolů.', 3);
  w('Skok s gravitací', 'Napiš `_physics_process` pro plošinovku (CharacterBody2D): gravitace 980 px/s², skok akcí "ui_accept" jen ze země rychlostí -400, pohyb do stran (ui_left, ui_right) rychlostí 250.', [
    'const RYCHLOST = 250.0',
    'const SKOK = -400.0',
    'const GRAVITACE = 980.0',
    '',
    'func _physics_process(delta: float) -> void:',
    '    if not is_on_floor():',
    '        velocity.y += GRAVITACE * delta',
    '    if Input.is_action_just_pressed("ui_accept") and is_on_floor():',
    '        velocity.y = SKOK',
    '    velocity.x = Input.get_axis("ui_left", "ui_right") * RYCHLOST',
    '    move_and_slide()',
  ].join('\n'), 'Gravitace je zrychlení, proto se do `velocity` přičítá krát `delta`. Skok je záporný, protože ve 2D roste y dolů.', 4);
  w('Sprint', 'Napiš jeden řádek: proměnná `rychlost` bude 400.0, když hráč drží akci "sprint", jinak 200.0.', 'var rychlost := 400.0 if Input.is_action_pressed("sprint") else 200.0', '`is_action_pressed` platí po celou dobu držení. `is_action_just_pressed` jen ve snímku stisku – to se hodí na skok nebo výstřel.', 2);
  w('Výstřel klávesou', 'V `_process` napiš podmínku, která při stisku akce "strelba" zavolá funkci `vystrel()`. Při držení klávesy se nesmí střílet každý snímek.', [
    'func _process(delta: float) -> void:',
    '    if Input.is_action_just_pressed("strelba"):',
    '        vystrel()',
  ].join('\n'), '`just_pressed` je true jen v jediném snímku, kdy hráč klávesu stiskl. S `is_action_pressed` by padala střela každý snímek.', 2);
  w('Míření na myš', 'Napiš `_process` pro Node2D (např. dělo), ve kterém se uzel každý snímek natočí ke kurzoru myši.', [
    'func _process(delta: float) -> void:',
    '    look_at(get_global_mouse_position())',
  ].join('\n'), '`look_at()` natočí osu x uzlu (doprava) k zadanému bodu. Proto má být sprite děla v klidu nakreslený mířící doprava.', 2);

  topic = 'Signály a await';
  w('Signál s parametrem', 'Napiš signál `skore_zmeneno` s parametrem `nove_skore: int`, proměnnou `skore := 0` a funkci `pridej_body(body: int)`, která body přičte a signál vyšle s novou hodnotou.', [
    'signal skore_zmeneno(nove_skore: int)',
    '',
    'var skore := 0',
    '',
    'func pridej_body(body: int) -> void:',
    '    skore += body',
    '    skore_zmeneno.emit(skore)',
  ].join('\n'), 'Hodnota z `emit()` se předá všem připojeným funkcím, třeba UI, které pak přepíše popisek.', 2);
  w('Tlačítko Start', 'V `_ready()` připoj signál `pressed` tlačítka `$Start` k funkci `_on_start`. Tu funkci napiš tak, aby vypsala „Hra začíná“.', [
    'func _ready() -> void:',
    '    $Start.pressed.connect(_on_start)',
    '',
    'func _on_start() -> void:',
    '    print("Hra začíná")',
  ].join('\n'), 'Funkce se předává bez závorek – nevoláš ji, jen říkáš, kterou má Godot zavolat. Zápis `connect("pressed", self, "_on_start")` je z Godotu 3.', 2);
  w('Sběr mince', 'Napiš skript pro Area2D mince: když do ní vstoupí těleso ve skupině "hrac", mince zmizí. Signál `body_entered` připoj v kódu.', [
    'extends Area2D',
    '',
    'func _ready() -> void:',
    '    body_entered.connect(_on_body_entered)',
    '',
    'func _on_body_entered(body: Node2D) -> void:',
    '    if body.is_in_group("hrac"):',
    '        queue_free()',
  ].join('\n'), '`body_entered` předá těleso, které vstoupilo. Kontrola skupiny zajistí, že minci nesebere nepřítel.', 3);
  w('Odpočet s pauzami', 'Napiš funkci `odpocet()`, která vypíše 3, 2, 1 s pauzou 1 sekunda po každém čísle a pak „Start!“. Použij `await` a `get_tree().create_timer()`.', [
    'func odpocet() -> void:',
    '    for i in range(3, 0, -1):',
    '        print(i)',
    '        await get_tree().create_timer(1.0).timeout',
    '    print("Start!")',
  ].join('\n'), '`await` funkci pozastaví, dokud časovač nevyšle `timeout`. Hra mezitím běží dál, nezamrzne.', 3);

  topic = 'Scény, instance a třídy';
  w('Vlastní třída Zbraň', 'Napiš soubor třídy `Zbran` (pomocí `class_name`, dědí z RefCounted) s proměnnými `jmeno: String` a `poskozeni: int`, které se nastaví v konstruktoru. Použití: `Zbran.new("Meč", 12)`.', [
    'class_name Zbran',
    'extends RefCounted',
    '',
    'var jmeno: String',
    'var poskozeni: int',
    '',
    'func _init(p_jmeno: String, p_poskozeni: int) -> void:',
    '    jmeno = p_jmeno',
    '    poskozeni = p_poskozeni',
  ].join('\n'), 'Konstruktor se v GDScriptu jmenuje `_init` a volá ho `new()`. Parametry mají jiné jméno než proměnné, aby je nepřekryly.', 3);
  w('Boss dědí z nepřítele', 'Třída `Nepritel` (class_name, extends Node2D) má funkci `utok() -> int`, která vrací 5. Napiš skript bosse, který z ní dědí a jeho útok je dvojnásobek útoku rodiče.', [
    'extends Nepritel',
    '',
    'func utok() -> int:',
    '    return super() * 2',
  ].join('\n'), '`extends` se jménem třídy z `class_name` z ní dědí. `super()` zavolá stejnojmennou funkci rodiče (totéž: `super.utok()`).', 3);
  w('Bomba', 'Napiš funkci `bomba()`, která smaže všechny uzly ve skupině "nepratele".', [
    'func bomba() -> void:',
    '    for n in get_tree().get_nodes_in_group("nepratele"):',
    '        n.queue_free()',
  ].join('\n'), 'Kratší zápis: `get_tree().call_group("nepratele", "queue_free")` zavolá funkci na všech uzlech skupiny.', 2);
  w('Střela do scény', 'Máš `const STRELA = preload("res://strela.tscn")`. Napiš funkci `vystrel()`, která vytvoří střelu, přidá ji do aktuální scény (`get_tree().current_scene`), ne jako dítě hráče, a umístí ji na pozici hráče (`global_position`).', [
    'func vystrel() -> void:',
    '    var s = STRELA.instantiate()',
    '    get_tree().current_scene.add_child(s)',
    '    s.global_position = global_position',
  ].join('\n'), 'Kdyby byla střela dítě hráče, pohybovala by se s ním. Proto se přidává do scény a pozice se kopíruje přes `global_position`.', 3);
  w('Restart a menu', 'Napiš dvě funkce: `restart()`, která znovu načte aktuální scénu, a `do_menu()`, která přepne na scénu "res://menu.tscn".', [
    'func restart() -> void:',
    '    get_tree().reload_current_scene()',
    '',
    'func do_menu() -> void:',
    '    get_tree().change_scene_to_file("res://menu.tscn")',
  ].join('\n'), 'Scény se přepínají přes SceneTree (`get_tree()`). V Godotu 3 se funkce jmenovala `change_scene()`.', 2);

  return list;
})();
