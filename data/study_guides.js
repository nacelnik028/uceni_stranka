// Statické přehledy: upravují se nezávisle na otázkách, bez serveru a bez fetch.
window.STUDY_GUIDES = [
  {
    id: 'python-seznamy', subject: 'Programování', topic: 'Python',
    title: 'Python: seznamy a indexování', minutes: 3,
    intro: 'Seznam ukládá více hodnot v určitém pořadí. K jednotlivým prvkům přistupujeme pomocí indexu.',
    sections: [
      { title: 'Co si zapamatovat', points: ['První prvek má index 0. Seznam se třemi prvky má indexy 0, 1 a 2.', 'Záporné indexy počítají od konce: -1 je poslední prvek, -2 předposlední.', 'append(hodnota) přidá jeden prvek na konec seznamu. len(seznam) vrací počet prvků.'] },
      { title: 'Řešený příklad', code: 'studenti = ["Karel", "Frank"]\nstudenti.append("Jana")\nprint(studenti[0])   # Karel\nprint(studenti[-1])  # Jana\nprint(len(studenti)) # 3', text: 'Po přidání Jany obsahuje seznam tři položky. Index poslední položky je 2, nikoli 3.' }
    ],
    mistake: 'Počet prvků není index posledního prvku. Přístup studenti[3] je u tříprvkového seznamu mimo rozsah.',
    sourceLabel: 'Podklad: aktivní úlohy Pythonu', source: 'data/exercises.js'
  },
  {
    id: 'web-header', subject: 'Vývoj webových aplikací', topic: 'Header a favicon',
    title: 'Header: orientace na webu', minutes: 3,
    intro: 'Záhlaví pomáhá návštěvníkovi poznat web, najít hlavní sekce a vrátit se na úvod.',
    sections: [
      { title: 'Hlavní prvky', points: ['Logo obvykle odkazuje na úvodní stránku.', 'Navigace má mít srozumitelné názvy a přehledný počet položek.', 'Hlavní akční tlačítko vede k důležitému cíli webu. Vyhledávání přidáváme tam, kde pomůže s orientací.'] },
      { title: 'Chování při posouvání', points: ['Statický header při posouvání zmizí mimo obrazovku.', 'Sticky header zůstává nahoře, ale zabírá část prostoru.', 'Smart sticky se při posouvání dolů schová a při návratu nahoru se objeví.'] },
      { title: 'Praktický příklad', text: 'Na školním webu může záhlaví obsahovat logo, odkazy Předměty a Studijní přehledy a přepínač motivu. Na telefonu musí zůstat ovladatelné i bez najetí myší.' }
    ],
    mistake: 'Příliš vysoké záhlaví a mnoho tlačítek mohou na telefonu zakrýt obsah. Důležité je také čitelné písmo a kontrast.',
    sourceLabel: 'Zdrojový materiál: Header a favicon', source: 'materialy/vyvoj-webovych-aplikaci/zdroj/header-a-favicon.md'
  },
  {
    id: 'web-osobnosti', subject: 'Vývoj webových aplikací', topic: 'Osobnosti',
    title: 'Osobnosti a jejich přínos', minutes: 2,
    intro: 'Spojuj osobnost s konkrétním projektem nebo přínosem, nikoli pouze s názvem firmy.',
    sections: [
      { title: 'Jazyky a web', points: ['Tim Berners-Lee — základy World Wide Webu, HTML a HTTP.', 'Guido van Rossum — tvůrce Pythonu.', 'James Gosling — hlavní autor Javy.', 'Brendan Eich — tvůrce JavaScriptu.', 'Dennis Ritchie — jazyk C a spoluautorství Unixu.'] },
      { title: 'Další souvislosti', points: ['Linus Torvalds — linuxové jádro.', 'Steve Jobs a Steve Wozniak — spoluzakladatelé Applu; Wozniak navrhl první počítače Apple.', 'Ada Lovelace — algoritmus pro Babbageův analytický stroj.', 'John von Neumann — architektura s programem a daty uloženými v paměti.'] },
      { title: 'Jak opakovat', text: 'Zakryj si jména a zkus k přínosu „tvůrce Pythonu“ přiřadit Guida van Rossuma. Potom zkus opačný směr: jméno → přínos.' }
    ],
    mistake: 'Java a JavaScript jsou různé jazyky. James Gosling a Brendan Eich se proto nedají zaměnit.',
    sourceLabel: 'Zdrojový seznam osobností', source: 'materialy/programovani/zdroj/seznam_osobnosti.txt'
  },
  {
    id: 'db-zaklady', subject: 'Databáze', topic: 'Základy databází',
    title: 'Databáze: tabulky, klíče a SQL', minutes: 4,
    intro: 'Relační databáze organizuje data do tabulek. Vazby mezi tabulkami vyjadřujeme pomocí klíčů.',
    sections: [
      { title: 'Základní pojmy', points: ['Entita je objekt, o kterém ukládáme údaje. Atribut popisuje jeho vlastnost.', 'Tabulka obsahuje řádky a sloupce; sloupec představuje atribut.', 'Primární klíč jednoznačně identifikuje řádek. Cizí klíč odkazuje na klíč v související tabulce.'] },
      { title: 'Skupiny SQL příkazů v materiálu', points: ['DDL — struktura: CREATE, ALTER, DROP.', 'DQL — dotazy: SELECT.', 'DML — změny dat: INSERT, UPDATE, DELETE.', 'DCL — přístupová práva: GRANT, REVOKE.', 'TCL — transakce: COMMIT, ROLLBACK.'] },
      { title: 'Praktický příklad', text: 'Tabulka Student má primární klíč id. Tabulka Znamka může mít sloupec student_id jako cizí klíč. Díky tomu víme, kterému studentovi známka patří.' }
    ],
    mistake: 'DELETE odstraňuje data, zatímco DROP odstraňuje databázový objekt, například celou tabulku.',
    sourceLabel: 'Zdrojový materiál: Základy databází', source: 'materialy/databaze/zdroj/zdb.md'
  },
  {
    id: 'site-zaklady', subject: 'Počítačové sítě', topic: 'Základy a rozdělení sítí',
    title: 'Sítě: rozdělení a přenos', minutes: 3,
    intro: 'Síť propojuje zařízení a umožňuje přenos dat i sdílení služeb.',
    sections: [
      { title: 'Rozdělení podle rozsahu', points: ['PAN — osobní síť, například zařízení jednoho uživatele.', 'LAN — lokální síť, například ve škole nebo doma.', 'MAN — síť v městském rozsahu.', 'WAN — síť na velkém území propojující vzdálené lokality.'] },
      { title: 'Komu data směřují', points: ['Unicast — jednomu příjemci.', 'Broadcast — všem v dané broadcastové doméně.', 'Multicast — vybrané skupině příjemců.'] },
      { title: 'Příklad', text: 'Počítače v učebně připojené do školní lokální sítě jsou příkladem LAN. Rozsah sítě je jiné hledisko než to, zda používá kabel nebo bezdrátový přenos.' }
    ],
    mistake: 'LAN automaticky neznamená Wi-Fi. Rozsah sítě a přenosové médium jsou dvě různá hlediska.',
    sourceLabel: 'Podklad: aktivní síťové úlohy a dodaný síťový materiál', source: 'data/network_exercises.js'
  },
  {
    id: 'site-adresace', subject: 'Počítačové sítě', topic: 'Adresace a konfigurace',
    title: 'Adresace: IP, MAC a brána', minutes: 3,
    intro: 'Při konfiguraci sítě rozlišuj adresu rozhraní, síťové nastavení a služby pro překlad názvů.',
    sections: [
      { title: 'Pojmy', points: ['IPv4 adresa má 32 bitů a zapisuje se jako čtyři čísla oddělená tečkami.', 'Maska určuje síťovou část IPv4 adresy.', 'MAC adresa identifikuje síťové rozhraní na linkové vrstvě.', 'Výchozí brána slouží jako cesta do jiných sítí.', 'DNS překládá doménová jména na adresy. DHCP může zařízení přidělit síťové nastavení.'] },
      { title: 'Příklad konfigurace', code: 'IP adresa:     192.168.1.20\nMaska:         255.255.255.0\nVýchozí brána: 192.168.1.1', text: 'Adresa zařízení a brána zde patří do stejné podsítě. Brána může předávat provoz do dalších sítí.' }
    ],
    mistake: 'DNS není výchozí brána. Překlad názvu a směrování dat řeší odlišné úkoly.',
    sourceLabel: 'Podklad: aktivní úlohy adresace', source: 'data/network_exercises.js'
  },
  {
    id: 'literatura-obdobi', subject: 'Literatura', topic: 'Přehled období',
    title: 'Literární období v souvislostech', minutes: 4,
    intro: 'Ke každému období si spoj typické znaky, autora a dílo. Přehled je výběrem z dodaných školních poznámek.',
    sections: [
      { title: 'Antika a středověk', points: ['Antika: Homér — Ilias a Odyssea, hrdinské eposy. Sofoklés — Antigona, tragédie.', 'Románský sloh: rotundy a baziliky; Píseň o Rolandovi jako hrdinský epos.', 'Gotika: lomený oblouk; Karel IV. — Vita Caroli, životopis.'] },
      { title: 'Renesance až klasicismus', points: ['Renesance: Petrarca — Sonety Lauře; Boccaccio — Dekameron; Shakespeare — Hamlet a Romeo a Julie.', 'Baroko: Komenský — Labyrint světa a ráj srdce; sochař Matyáš Braun.', 'Klasicismus: tragédie a ódy patří k vysokým žánrům, komedie a bajky k nízkým. Molière — Lakomec, postava Harpagona.'] },
      { title: 'Jak se učit', text: 'Zkus trojici „Shakespeare → Hamlet → tragédie“. Potom si vybav jiného autora a jeho dílo. Nestačí znát jen pořadí období.' }
    ],
    mistake: 'Autor, dílo a postava nejsou totéž: Molière je autor, Lakomec dílo a Harpagon postava.',
    sourceLabel: 'Zdrojové školní poznámky: Literatura', source: 'materialy/literatura/zdroj/literatura.md'
  },
  {
    id: 'literatura-romantismus', subject: 'Literatura', topic: 'Romantismus',
    title: 'Romantismus: hrdina, autoři a díla', minutes: 3,
    intro: 'Romantismus klade důraz na prožitek jednotlivce a jeho konflikt se společností.',
    sections: [
      { title: 'Romantický hrdina', points: ['Bývá vnitřně rozervaný a nezapadá do společnosti.', 'Často prožívá nešťastnou nebo idealizovanou lásku.', 'Může mít rysy blízké samotnému autorovi.'] },
      { title: 'Autoři v materiálu', points: ['George Gordon Byron — Childe Haroldova pouť.', 'Walter Scott — historické romány, například Ivanhoe.', 'Victor Hugo — Chrám Matky boží v Paříži a Bídníci.', 'Stendhal — Červený a černý; hlavní postava Julián Sorel.'] },
      { title: 'Rozlišení postav', text: 'Quasimodo a Esmeralda patří do Chrámu Matky boží v Paříži. Jean Valjean a Javert patří do Bídníků. Obě díla napsal Victor Hugo.' }
    ],
    mistake: 'Nespojuj všechny Hugovy postavy s jedním románem. Ke každé postavě si vybav konkrétní dílo.',
    sourceLabel: 'Zdrojové školní poznámky: Literatura', source: 'materialy/literatura/zdroj/literatura.md'
  },
  {
    id: 'ct-horner', subject: 'Číslicová technika', topic: 'Hornerovo schéma',
    title: 'Číselné soustavy a Hornerovo schéma', minutes: 4,
    intro: 'Hodnota číslice závisí na její pozici a základu soustavy. Hornerovo schéma umožňuje hodnotu spočítat postupně zleva.',
    sections: [
      { title: 'Základní pravidla', points: ['V soustavě se základem z používáme číslice s hodnotami od 0 do z − 1.', 'V binární soustavě jsou jen 0 a 1; v šestnáctkové mají A až F hodnoty 10 až 15.', 'Pozice zprava odpovídají mocninám z⁰, z¹, z² a tak dále.'] },
      { title: 'Řešený příklad: 2101₃', code: 'Poziční součet:\n2 × 27 + 1 × 9 + 0 × 3 + 1 × 1 = 64\n\nHornerovo schéma zleva:\n2\n2 × 3 + 1 = 7\n7 × 3 + 0 = 21\n21 × 3 + 1 = 64', text: 'Oba postupy dávají 2101₃ = 64₁₀. V Hornerově schématu mezivýsledek vždy násobíme základem a přičteme další číslici.' }
    ],
    mistake: 'Číslice 3 není platná v trojkové soustavě. Nejvyšší povolená číslice je 2.',
    sourceLabel: 'Zdrojový materiál: Číselné soustavy', source: 'materialy/cislicova-technika/zdroj/ciselne_soustavy.md'
  },
  {
    id: 'ct-prevody', subject: 'Číslicová technika', topic: 'Převod z dekadické soustavy',
    title: 'Převod z desítkové soustavy', minutes: 3,
    intro: 'Celé nezáporné číslo převádíme opakovaným celočíselným dělením základem cílové soustavy.',
    sections: [
      { title: 'Postup', points: ['Vyděl číslo cílovým základem a zapiš zbytek.', 'Pokračuj s celočíselným podílem, dokud není nulový.', 'Výsledek tvoří zbytky přečtené od posledního k prvnímu.', 'Správnost ověř převodem výsledku zpět do desítkové soustavy.'] },
      { title: 'Řešený příklad: 13₁₀ → dvojková', code: '13 ÷ 2 = 6, zbytek 1\n 6 ÷ 2 = 3, zbytek 0\n 3 ÷ 2 = 1, zbytek 1\n 1 ÷ 2 = 0, zbytek 1\n\nZbytky odspodu: 1101₂\nKontrola: 8 + 4 + 0 + 1 = 13', text: 'Stejný princip funguje i pro osmičkovou nebo šestnáctkovou soustavu. Změní se dělitel a použité číslice.' }
    ],
    mistake: 'Zbytky čtené shora dolů dávají obrácené pořadí číslic. Výsledek sestavuj od posledního dělení.',
    sourceLabel: 'Zdrojový materiál: Číselné soustavy', source: 'materialy/cislicova-technika/zdroj/ciselne_soustavy.md'
  },
  {
    id: 'grafika-rastr-vektor', subject: 'Počítačová grafika', topic: 'Rastrová vs. vektorová grafika',
    title: 'Rastr, vektor a volba formátu', minutes: 3,
    intro: 'Volba mezi rastrem a vektorem závisí na obsahu obrázku a jeho použití.',
    sections: [
      { title: 'Hlavní rozdíl', points: ['Rastr tvoří pixely. Hodí se například pro fotografie; při velkém zvětšení se mohou objevit viditelné pixely.', 'Vektor popisuje tvary a křivky matematicky. Hodí se pro loga a ikony, které potřebujeme v různých velikostech.'] },
      { title: 'Příklady formátů', points: ['JPEG — fotografie a rastrové obrázky.', 'PNG — rastrová grafika, může mít průhlednost.', 'SVG — vektorová grafika pro web.', 'GIF — rastrový formát, který podporuje animaci.'] },
      { title: 'Praktické rozhodnutí', text: 'Logo pro vizitku i velký banner připrav jako vektor. Fotografii ze školního výletu uchovej jako rastr. Pouhé uložení fotografie do souboru SVG z ní neudělá vektorovou kresbu.' }
    ],
    mistake: 'Vyšší počet pixelů sám o sobě nezaručuje kvalitní obrázek. Záleží také na zdroji, kompresi a cílovém použití.',
    sourceLabel: 'Podklad: aktivní úlohy počítačové grafiky', source: 'data/pocitacova_grafika_exercises.js'
  },
  {
    id: 'grafika-favicon', subject: 'Počítačová grafika', topic: 'Favicon',
    title: 'Favicon: malá ikona webu', minutes: 2,
    intro: 'Favicon pomáhá poznat web mezi panely a záložkami prohlížeče. Musí být čitelná i v malé velikosti.',
    sections: [
      { title: 'Příprava ikony', points: ['Použij jednoduchý symbol nebo zjednodušené logo.', 'Vyzkoušej čitelnost ve velikostech 16 × 16 a 32 × 32 pixelů.', 'SVG je škálovatelný formát; PNG a ICO slouží pro další varianty ikony.'] },
      { title: 'Vložení do HTML', code: '<link rel="icon" href="favicon.svg" type="image/svg+xml">', text: 'Odkaz patří do části head. Relativní cesta dovoluje stejnou ikonu používat i na GitHub Pages v podadresáři projektu.' }
    ],
    mistake: 'Detailní logo s drobným textem může být jako favicon nečitelné. Zkontroluj skutečně malou velikost.',
    sourceLabel: 'Zdrojový materiál: Header a favicon', source: 'materialy/vyvoj-webovych-aplikaci/zdroj/header-a-favicon.md'
  },
{
  "id": "et-proud",
  "subject": "elektrotechnika",
  "topic": "Elektrický proud",
  "title": "Elektrický proud a náboj",
  "minutes": 3,
  "intro": "Elektrický proud je uspořádaný pohyb elektricky nabitých částic. V kovech jsou pohyblivými nositeli náboje volné elektrony.",
  "sections": [
    {
      "title": "Co si zapamatovat",
      "points": [
        "Proud I měříme v ampérech (A), náboj Q v coulombech (C), čas t v sekundách (s).",
        "Pro stálý proud platí I = Q / t. Úpravou dostaneme Q = I · t a t = Q / I.",
        "1 A = 1 C / s."
      ]
    },
    {
      "title": "Řešený příklad",
      "text": "Za 3 s projde náboj 6 C: I = 6 / 3 = 2 A."
    }
  ],
  "mistake": "Náhodný pohyb částic sám o sobě nepředstavuje elektrický proud. Při výpočtu nepřevracej podíl Q / t.",
  "sourceLabel": "Podklad: přepis dodaných poznámek k elektrotechnice",
  "source": "materialy/elektrotechnika/zdroj/elektrotechnika.md"
},
{
  "id": "et-ohm",
  "subject": "elektrotechnika",
  "topic": "Ohmův zákon",
  "title": "Ohmův zákon a rezistor",
  "minutes": 3,
  "intro": "Elektrický odpor je vlastnost omezující průchod proudu. Rezistor je součástka s určitou hodnotou odporu.",
  "sections": [
    {
      "title": "Co si zapamatovat",
      "points": [
        "Odpor R měříme v ohmech (Ω), napětí U ve voltech (V).",
        "Pro ohmický rezistor platí I = U / R, R = U / I, U = R · I.",
        "Při stálém odporu je proud přímo úměrný napětí. Při stálém napětí s větším odporem proud klesá.",
        "Voltampérová charakteristika je graf závislosti I na U. Pro stálý odpor je přímkou procházející počátkem; v grafu I(U) má menší odpor strmější přímku."
      ]
    },
    {
      "title": "Řešený příklad",
      "text": "Na rezistoru 6 Ω je napětí 12 V: I = 12 / 6 = 2 A."
    }
  ],
  "mistake": "Odpor a rezistor nejsou totéž. Při porovnání sklonů vždy zkontroluj, která veličina je na které ose.",
  "sourceLabel": "Podklad: přepis dodaných poznámek k elektrotechnice",
  "source": "materialy/elektrotechnika/zdroj/elektrotechnika.md"
},
{
  "id": "et-vodic",
  "subject": "elektrotechnika",
  "topic": "Rezistivita a odpor vodiče",
  "title": "Rezistivita, délka a průřez",
  "minutes": 3,
  "intro": "Odpor konkrétního vodiče závisí na materiálu, délce, průřezu a teplotě. Při stejné teplotě používáme vztah R = ρ · l / S.",
  "sections": [
    {
      "title": "Co si zapamatovat",
      "points": [
        "ρ je rezistivita materiálu, l délka a S průřez homogenního vodiče.",
        "Delší vodič má při stejném průřezu a materiálu větší odpor. Větší průřez při stejné délce a materiálu odpor snižuje.",
        "Při ρ v Ω·mm²/m dosazuj l v m a S v mm²; výsledkem je R v Ω.",
        "Rezistivita je vlastnost materiálu při daných podmínkách, odpor patří konkrétnímu vodiči."
      ]
    },
    {
      "title": "Řešený příklad",
      "text": "Pro l = 2 m, S = 1 mm² a ρ = 0,056 Ω·mm²/m: R = 0,056 · 2 / 1 = 0,112 Ω = 112 mΩ."
    }
  ],
  "mistake": "Nedosazuj délku 2000 mm k rezistivitě v Ω·mm²/m bez převodu. V tomto vztahu použij 2 m.",
  "sourceLabel": "Podklad: přepis dodaných poznámek k elektrotechnice",
  "source": "materialy/elektrotechnika/zdroj/elektrotechnika.md"
},
{
  "id": "et-teplota",
  "subject": "elektrotechnika",
  "topic": "Odpor a teplota",
  "title": "Závislost odporu na teplotě",
  "minutes": 3,
  "intro": "Odpor běžných kovových vodičů s rostoucí teplotou roste. Intenzivnější kmity mřížky zvyšují rozptyl vodivostních elektronů.",
  "sections": [
    {
      "title": "Co si zapamatovat",
      "points": [
        "V menším teplotním rozsahu přibližně platí R = R₀ · (1 + α · ΔT).",
        "R₀ je odpor při výchozí teplotě, R nový odpor, ΔT rozdíl nové a výchozí teploty. α je teplotní součinitel odporu v K⁻¹.",
        "Při ohřevu z 20 °C na 70 °C je ΔT = 50 K. Při ochlazení je ΔT záporné.",
        "PTC: při růstu teploty odpor roste. NTC: při růstu teploty odpor klesá.",
        "Závislost odporu na teplotě využíváme při měření teploty, kompenzaci a ochraně elektrických zařízení."
      ]
    },
    {
      "title": "Řešený příklad",
      "text": "Pro vinutí s R₀ = 10 Ω při 20 °C, zahřáté na 70 °C, použij v této úloze α = 0,004 K⁻¹: R = 10 · (1 + 0,004 · 50) = 12 Ω."
    }
  ],
  "mistake": "Dosazuj změnu teploty, nikoli konečnou teplotu. Ne všechny materiály mají kladný teplotní součinitel. Hodnota α = 0,004 K⁻¹ je zadané zaokrouhlení pro příklad, protože konec fotografie chybí.",
  "sourceLabel": "Podklad: přepis dodaných poznámek k elektrotechnice",
  "source": "materialy/elektrotechnika/zdroj/elektrotechnika.md"
}
];

window.STUDY_GUIDES.push(
  {
    id: 'kybez-pristup', subject: 'Kybernetická bezpečnost', topic: 'Identity a řízení přístupu',
    title: 'Identita, role a nejmenší potřebná práva', minutes: 3,
    intro: 'Autentizace ověřuje identitu, autorizace určuje povolené činnosti. Účet má mít jen práva potřebná pro svou úlohu.',
    sections: [
      { title: 'Tři navazující principy', points: [
        'PoLP omezuje oprávnění na nezbytné minimum, případně jen na dobu konkrétního úkolu.',
        'RBAC přiděluje práva rolím. Uživatel je získává členstvím v roli; při změně pracovní pozice se nepotřebné role odebírají.',
        'Zero Trust nepovažuje zařízení za důvěryhodné jen proto, že je ve vnitřní síti. Přístup musí být ověřen a omezen.',
      ] },
      { title: 'Příklad', text: 'Účetní smí měnit faktury, ale nemá spravovat doménu. Správce používá běžný účet pro e-mail a privilegovaný účet jen pro správu. Audit umožňuje zjistit, kdo svá práva použil.' },
    ],
    mistake: 'Oprávnění se nemají při každé změně práce pouze přidávat. Hromadění starých přístupů zvyšuje dopad napadení účtu.',
    source: 'materialy/kyberneticka-bezpecnost/zdroj/orgpad-KYBEZ-2-rocnik.txt', sourceLabel: 'Podklad: OrgPad KYBEZ 2. ročník – textový export',
  },
  {
    id: 'kybez-linux-prava', subject: 'Kybernetická bezpečnost', topic: 'Linux: soubory a oprávnění',
    title: 'Čtení unixových oprávnění', minutes: 3,
    intro: 'Základní unixový model rozlišuje vlastníka, skupinu a ostatní. Každá třída má u běžného souboru práva čtení, zápisu a spuštění.',
    sections: [
      { title: 'Symboly a čísla', points: [
        'r = čtení = 4, w = zápis = 2, x = spuštění = 1. Číslice je součtem povolených práv.',
        'rwxr-xr-- odpovídá 754: vlastník má 7, skupina 5, ostatní 4.',
        'chmod mění práva, chown vlastníka a skupinu. ls -l zobrazí aktuální stav.',
      ] },
      { title: 'Příklad', code: 'chmod 600 hesla.txt\nchmod u+x skript.sh', text: '600 umožní vlastníkovi číst a zapisovat a nepřidělí základní práva skupině ani ostatním. Druhý příkaz přidá vlastníkovi skriptu právo spuštění.' },
      { title: 'Zvýšená oprávnění', text: 'sudo zvyšuje práva pro povolené operace. Jeho pravidla upravuj nástrojem visudo s kontrolou syntaxe. Nepotřebné SUID programy mohou zvyšovat riziko eskalace práv.' },
    ],
    mistake: '777 je plošné povolení čtení, zápisu a spuštění, nikoli univerzální oprava přístupu. Práva adresářů mají jiný kontext než práva běžných souborů.',
    source: 'materialy/kyberneticka-bezpecnost/zdroj/orgpad-KYBEZ-2-rocnik.txt', sourceLabel: 'Podklad: OrgPad KYBEZ 2. ročník – textový export',
  }
);

window.STUDY_GUIDES.push(
  {
    id: 'osy-acl', subject: 'Operační systémy', topic: 'NTFS ACL a dědičnost',
    title: 'ACL: oprávnění, pořadí a dědičnost', minutes: 4,
    intro: 'ACL je seznam přístupových pravidel a ACE jeho jednotlivá položka. Ve Windows DACL řídí povolené operace a SACL specifikuje audit.',
    sections: [
      { title: 'Přímá a zděděná pravidla', points: [
        'Explicitní položka je nastavena přímo na objektu, zděděná vzniká z pravidel rodiče.',
        'OI se vztahuje k dědění na soubory, CI na podadresáře a IO znamená použití jen pro dědění.',
        'V kanonickém pořadí jsou explicitní ACE před zděděnými; v příslušné skupině jsou Deny před Allow. Samotná poučka „Deny vždy vyhraje“ je proto nepřesná.',
      ] },
      { title: 'Příklad', text: 'Explicitní Deny čtení pro Jana před explicitním Allow čtení pro jeho skupinu Students běžný požadavek zamítne. Explicitní Allow může naopak pokrýt požadavek před pozdějším zděděným Deny.' },
      { title: 'Jiné ACL modely', text: 'POSIX ACL používají masku skupinové třídy a výchozí ACL adresáře. Nejde o totožný model jako NTFS; nelze automaticky přenášet všechny jeho podmínky a pravidla.' },
    ],
    mistake: 'Právo zápisu samo automaticky nezahrnuje čtení. Prázdná DACL a null DACL mají odlišný význam. Skutečný přístup posuzuj podle konkrétních požadovaných práv a relevantních položek.',
    source: 'materialy/operacni-systemy/zdroj/orgpad-osy-2-rocnik.txt', sourceLabel: 'Podklad: OrgPad OSY 2. ročník; zpřesnění v doprovodných poznámkách',
  },
  {
    id: 'osy-pipeline', subject: 'Operační systémy', topic: 'Pipeline, filtrování a formátování',
    title: 'PowerShell: nejprve data, potom zobrazení', minutes: 3,
    intro: 'Nativní cmdlety PowerShellu vracejí objekty. Roura předává tyto objekty dalšímu příkazu, který je umí přijmout.',
    sections: [
      { title: 'Tři odlišné operace', points: [
        'Where-Object vybírá objekty splňující podmínku.',
        'Sort-Object řadí podle hodnot vlastností; -Descending znamená sestupně.',
        'Format-Table a Format-List vytvářejí formátovací instrukce, proto patří za práci s původními daty.',
      ] },
      { title: 'Příklad', code: 'Get-Process | Where-Object CPU -gt 100 | Sort-Object CPU -Descending | Format-Table Name, CPU', text: 'Vybere procesy s více než 100 sekundami akumulovaného CPU času a seřadí je od nejvyšší hodnoty. Nejde o aktuální procento vytížení.' },
      { title: 'Jak zjistit možnosti', text: 'Get-Member ukáže vlastnosti a metody objektu. Get-Help příkaz -Full obsahuje popis parametrů a jejich podpory vstupu z pipeline. $_ v bloku Where-Object označuje právě zpracovávaný objekt.' },
    ],
    mistake: 'Tabulka na obrazovce není úplný popis objektu. Po Format-* už pipeline nenese původní procesové nebo souborové objekty pro další filtrování.',
    source: 'materialy/operacni-systemy/zdroj/orgpad-osy-2-rocnik.txt', sourceLabel: 'Podklad: OrgPad OSY 2. ročník – textový export',
  }
);

window.STUDY_GUIDES.push(
  {
    id: 'hw-ssd', subject: 'Hardware', topic: 'SSD a NAND flash',
    title: 'SSD: flash, TRIM a opotřebení', minutes: 3,
    intro: 'SSD ukládá data do nevolatilní flash paměti. Nemá pohyblivé hlavy ani plotny; řadič spravuje umístění dat, zápisy a opravy chyb.',
    sections: [
      { title: 'Jak je paměť organizovaná', points: [
        'NAND se programuje po stránkách a maže po větších blocích. Platná data se mohou při údržbě přesouvat.',
        'SLC ukládá 1 bit do buňky, dvoubitové MLC 2, TLC 3 a QLC 4. Vlastnosti celého SSD ovlivňuje i řadič a provedení paměti.',
        'FTL mapuje logické adresy z počítače na fyzická místa ve flash. Wear leveling rozkládá zápisy a mazání, aby se neopotřebovávala jen část bloků.',
      ] },
      { title: 'TRIM a obnova dat', text: 'Systém pomocí TRIM informuje disk o logických blocích, které už nepotřebuje. Řadič je může uvolnit při údržbě. To může ztížit obnovu smazaných souborů, ale není to záruka okamžitého bezpečného vymazání.' },
      { title: 'Příklad', text: 'Aplikace přepíše malý soubor, ale řadič může při úklidu přesouvat i další platná data. Interně tedy může zapsat více bajtů než hostitel; tomu se říká write amplification.' },
    ],
    mistake: 'SSD není samo o sobě záloha. Údržba paměti, ECC a odolnost proti otřesům nechrání před každou ztrátou dat.',
    source: 'materialy/hardware/zdroj/orgpad-hardware-2-rocnik.txt', sourceLabel: 'Podklad: OrgPad Hardware 2. ročník – textový export',
  },
  {
    id: 'hw-usb', subject: 'Hardware', topic: 'USB a datová rozhraní',
    title: 'USB-C: konektor, přenos a napájení', minutes: 3,
    intro: 'USB-C popisuje konektor. Jeho tvar neříká vše o rychlosti, podporovaném obrazu ani nabíjecím výkonu.',
    sections: [
      { title: 'Co porovnávat', points: [
        'Skutečný přenos závisí na portu hostitele, kabelu, připojeném zařízení a případném hubu.',
        'Video přes USB-C vyžaduje podporovaný režim, například DisplayPort Alt Mode, a vhodný kabel.',
        'USB Power Delivery vyjednává napájení podle možností zdroje, kabelu a spotřebiče. Vyšší podporovaný výkon zdroje neznamená, že ho zařízení vždy odebírá.',
        'Zařízení na jednom hubu mohou sdílet propustnost jeho spojení s hostitelem a omezený napájecí rozpočet.',
      ] },
      { title: 'Výpočet výkonu', text: 'P = U × I. Při 20 V a 3 A je výkon 60 W.' },
      { title: 'Bity a bajty', text: 'Při 8 bitech na bajt odpovídá 480 Mb/s teoreticky 60 MB/s. Jde o převod bez režie; skutečná rychlost souborů bývá nižší.' },
    ],
    mistake: 'Stejný konektor nezaručuje stejné funkce. Kabel určený hlavně pro nabíjení nemusí podporovat požadovaný rychlý přenos nebo obraz.',
    source: 'materialy/hardware/zdroj/orgpad-hardware-2-rocnik.txt', sourceLabel: 'Podklad: OrgPad Hardware 2. ročník – textový export',
  }
);

window.STUDY_GUIDES.push(
{
  "id": "nej-slovicka",
  "subject": "Němčina",
  "topic": "Slovní zásoba – lekce 6",
  "title": "Lekce 6: jak se učit všechna slovíčka",
  "minutes": 4,
  "intro": "Slovníček spojuje denní režim, domácí práce, školu, média, časové výrazy a zprávy. Procvičování obsahuje samostatnou otázku ke každé ze 133 slovníkových položek, včetně doplňků a zkratek.",
  "sections": [
    {
      "title": "Podstatná jména se členem",
      "points": [
        "Uč se celý výraz: der Wecker (budík), die Spülmaschine (myčka), das Bett (postel).",
        "U množného čísla sleduj přehlásku: das Bad → die Bäder; der Kanal → die Kanäle; das Krankenhaus → die Krankenhäuser.",
        "das Bad a das Badezimmer jsou obě koupelna. das Mädchen je gramaticky středního rodu."
      ]
    },
    {
      "title": "Podobná slovesa",
      "points": [
        "aufwachen = probudit se; aufstehen = vstát; einschlafen = usnout; schlafen = spát.",
        "aufräumen = uklidit; ausräumen = vyklidit, např. myčku; ausleeren = vyprázdnit, např. koš.",
        "vorbereiten = připravovat (se), např. na test; zubereiten = připravovat jídlo.",
        "anmachen a einschalten znamenají zapnout; ausschalten znamená vypnout."
      ]
    },
    {
      "title": "Krátké zprávy",
      "points": [
        "hd(l) = Hab dich lieb.; ida = Ich dich auch.",
        "wmd? = Was machst du?; gn8 = Gute Nacht!",
        "omg = Oh mein Gott!; ka = Keine Ahnung. Jde o neformální zkratky."
      ]
    }
  ],
  "mistake": "Znak | uvnitř slovesa v podkladu označuje odlučitelnou předponu. Do běžné německé věty se nepíše. U podstatných jmen nezaměňuj člen a množné číslo.",
  "source": "materialy/nemcina/zdroj/slovicka-lekce-6.md",
  "sourceLabel": "Podklad: Slovíčka – Lekce 6 (NEJ), úplný přepis z Notion"
},
{
  "id": "nej-cas",
  "subject": "Němčina",
  "topic": "Čas a časové výrazy",
  "title": "Kolik je hodin a kdy se to opakuje",
  "minutes": 3,
  "intro": "Rozlišuj přesný čas, přibližný čas a pravidelnost. Otázka Wie spät ist es? se ptá, kolik je hodin; Wann? se ptá, kdy.",
  "sections": [
    {
      "title": "Příklady času",
      "points": [
        "6:05 = fünf nach sechs; 6:15 = Viertel nach sechs.",
        "6:30 = halb sieben; 6:45 = Viertel vor sieben; 6:50 = zehn vor sieben.",
        "6:25 = sechs Uhr fünfundzwanzig. halb acht je 7:30."
      ]
    },
    {
      "title": "Předložky",
      "points": [
        "um sieben Uhr = v sedm hodin; gegen fünf Uhr = kolem páté.",
        "am Montag = v pondělí; am Nachmittag = odpoledne; in der Nacht = v noci.",
        "von acht bis dreizehn Uhr = od osmi do třinácti; um Mitternacht = o půlnoci."
      ]
    },
    {
      "title": "Pravidelně",
      "points": [
        "am Montag = v pondělí; montags = každé pondělí. Stejně dienstags, mittwochs, donnerstags, freitags, samstags, sonntags.",
        "am Vormittag = dopoledne; vormittags = pravidelně dopoledne.",
        "am Nachmittag = odpoledne; nachmittags = pravidelně odpoledne; morgens = každé ráno."
      ]
    }
  ],
  "mistake": "U výrazu halb acht osmá hodina teprve nastane: jde o 7:30. Před hodinou používej um, před dnem am. Příslovce montags už předložku nepotřebuje.",
  "source": "materialy/nemcina/zdroj/test-lekce-6.md",
  "sourceLabel": "Podklad: Test z NEJ – přehled lekce 6"
},
{
  "id": "nej-slovesa",
  "subject": "Němčina",
  "topic": "Odlučitelná slovesa a časování",
  "title": "Sloveso na druhém místě, předpona na konci",
  "minutes": 4,
  "intro": "V hlavní oznamovací větě má časované sloveso druhou pozici. Odlučitelná předpona stojí na konci: Ich stehe um sieben Uhr auf.",
  "sections": [
    {
      "title": "Počítají se větné členy",
      "points": [
        "Ich stehe um sieben Uhr auf. → Um sieben Uhr stehe ich auf.",
        "Časový údaj Um sieben Uhr tvoří jeden větný člen; při jeho přesunutí na začátek se podmět ocitá až za slovesem.",
        "S modálním slovesem zůstává infinitiv pohromadě: Ich muss früh aufstehen."
      ]
    },
    {
      "title": "Změny kmene",
      "points": [
        "anfangen: ich fange an; du fängst an; er fängt an.",
        "fernsehen: ich sehe fern; du siehst fern; er sieht fern.",
        "mitnehmen: ich nehme mit; du nimmst mit; er nimmt mit.",
        "schlafen: ich schlafe; du schläfst; er schläft. schlafen nemá odlučitelnou předponu.",
        "vergessen: er vergisst; wissen: er weiß."
      ]
    },
    {
      "title": "Použij ve svém dni",
      "points": [
        "Ich räume mein Zimmer auf. Ich bereite mich auf den Test vor.",
        "Sie räumt die Spülmaschine aus. Sie bereiten das Abendessen zu.",
        "Am Nachmittag mache ich Hausaufgaben. Am Abend sehe ich fern."
      ]
    }
  ],
  "mistake": "Ich aufstehe … je chybný slovosled: správně Ich stehe … auf. S muss naopak napiš celé aufstehen na konci. Nezapomínej na přehlásky ve fängst a schläfst.",
  "source": "materialy/nemcina/zdroj/test-lekce-6.md",
  "sourceLabel": "Podklad: Test z NEJ – odlučitelná slovesa a denní režim"
},
{
  "id": "nej-zajmena",
  "subject": "Němčina",
  "topic": "Osobní zájmena a 4. pád",
  "title": "Koho vidím a komu co patří",
  "minutes": 4,
  "intro": "Německý pád se řídí německým slovesem nebo předložkou. Český překlad může použít jiný pád: Ich rufe ihn an. = Volám mu.",
  "sections": [
    {
      "title": "Osobní zájmena ve 4. pádě",
      "points": [
        "ich → mich; du → dich; er → ihn; sie → sie; es → es.",
        "wir → uns; ihr → euch; sie → sie; Sie → Sie.",
        "Ich sehe dich. Kannst du uns abholen? Ich habe ein Geschenk für euch.",
        "Předložky durch, für, gegen, ohne, um vyžadují 4. pád: durch den Park, für mich, ohne dich."
      ]
    },
    {
      "title": "Přivlastňovací základy",
      "points": [
        "ich → mein-; du → dein-; er/es → sein-; sie (ona) → ihr-.",
        "wir → unser-; ihr → euer-; sie (oni/ony) → ihr-; Sie (vykání) → Ihr-.",
        "mein Bruder, meine Schwester, mein Zimmer; ale Ich sehe meinen Bruder."
      ]
    },
    {
      "title": "Domluva schůzky",
      "points": [
        "Hast du am Samstag Zeit? Was hast du vor? Kommst du mit?",
        "Um wie viel Uhr treffen wir uns? Wir treffen uns um fünf Uhr.",
        "Klar, gerne! Das passt mir gut. Ich habe leider keine Zeit."
      ]
    }
  ],
  "mistake": "„Volám mu“ se řekne Ich rufe ihn an., protože anrufen vyžaduje 4. pád. Malé ihr- může znamenat její i jejich, velké Ihr- označuje vykání.",
  "source": "materialy/nemcina/zdroj/test-lekce-6.md",
  "sourceLabel": "Podklad: Test z NEJ – zájmena a domlouvání schůzky"
}
);

// Přehledy k zápisům 2. ročníku z Notionu (2.D, 2026/2027).
window.STUDY_GUIDES.push(
  {
    id: 'eko-reprodukce', subject: 'Ekonomika', topic: 'Reprodukční proces, trh a spotřeba',
    title: 'Reprodukční proces a trh', minutes: 3,
    intro: 'Hospodářské činnosti se opakují, protože uspokojení potřeb vyvolává další potřeby.',
    sections: [
      { title: 'Čtyři fáze', points: ['Výroba → rozdělování → směna → spotřeba.', 'Prostá reprodukce: stejný rozsah. Rozšířená: rozsah roste. Zúžená: rozsah klesá.', 'Rozdělování: účastníci výroby dostávají odměnu za své vstupy; stát část prostředků přerozděluje na veřejné a sociální účely.'] },
      { title: 'Směna a trh', points: ['Barter je přímá směna bez peněz, běžný nákup je peněžní směna.', 'Trh je prostředí, kde se setkává nabídka a poptávka – může být i elektronický.', 'Nákup ovlivňuje cena, potřeba, kvalita, preference, motivace i emoce.'] },
      { title: 'Příklad', text: 'Kavárna: barista z kávy a mléka připraví nápoj (výroba), z tržeb dostanou zaměstnanci mzdu (rozdělování), zákazník zaplatí (směna) a kávu vypije (jednorázová spotřeba).' }
    ],
    mistake: 'Vyšší cena sama o sobě nezaručuje vyšší poptávku a trh nemusí být fyzická tržnice.',
    sourceLabel: 'Podklad: Notion EKO – Reprodukční proces, výroba a trh', source: 'materialy/ekonomika/zdroj/notion-reprodukcni-proces.md'
  },
  {
    id: 'eko-vyroba', subject: 'Ekonomika', topic: 'Výroba, zboží a výrobní činitelé',
    title: 'Výroba, zboží a vstupy podniku', minutes: 2,
    intro: 'Výroba kombinuje vstupy a vytváří výrobky; hospodářská činnost zahrnuje i služby.',
    sections: [
      { title: 'Pojmy', points: ['Zboží je výrobek určený k prodeji. Výrobek pro vlastní potřebu zbožím být nemusí.', 'Ostříhání vlasů je služba, aplikace je nehmotný produkt.', 'Obecné výrobní faktory: práce, přírodní zdroje, kapitál.'] },
      { title: 'Vstupy podniku', points: ['Materiál – suroviny, ze kterých výrobek vzniká.', 'Stroje a vybavení.', 'Pracovní síla – obsluha, účetní, ředitel, marketing.', 'Nemovitosti a prostory – pozemek, budova, provozovna.'] }
    ],
    mistake: 'Automatizace mění kombinaci vstupů, ale nezaručuje bezporuchový provoz ani úplné nahrazení lidí.',
    sourceLabel: 'Podklad: Notion EKO – Výroba, zboží a výrobní činitelé', source: 'materialy/ekonomika/zdroj/notion-reprodukcni-proces.md'
  },
  {
    id: 'obn-motivace-uceni', subject: 'Občanská nauka', topic: 'Motivace',
    title: 'Osobnost, motivace a učení', minutes: 3,
    intro: 'Tři navazující psychologická témata: kdo jsme, co nás pohání a jak se učíme.',
    sections: [
      { title: 'Osobnost', points: ['Persona = maska. Osobnost je dynamické, jedinečné a neopakovatelné spojení vlastností a vyvíjí se celý život.', 'Vlivy: vnitřní (biologické, vrozené) a vnější (prostředí, výchova).', 'C. G. Jung: extrovert × introvert. Marshmallow experiment (W. Mischel, Stanford, 70. léta) zkoumal sebeovládání.'] },
      { title: 'Motivace', points: ['Vnitřní (zájem, radost) × vnější (odměna, trest); pozitivní × negativní. Stimulace = vnější podnět.', 'Maslow: vývoj = řetězec voleb mezi jistotou a růstem.', 'Teorie sebedeterminace: autonomie, kompetence, sounáležitost.'] },
      { title: 'Učení', points: ['Celoživotní osvojování vědomostí (teorie), dovedností (praxe), návyků (opakování) a hodnot.', 'Záměrné × bezděčné; vyučování = řízený proces učení.', 'Učíme se podmiňováním, odměnami a tresty a pozorováním.'] }
    ],
    mistake: 'Bezpečí a seberealizace patří do Maslowovy pyramidy, ne do teorie sebedeterminace.',
    sourceLabel: 'Podklad: Notion OBN – Osobnost, Motivace, Učení', source: 'materialy/obcanska-nauka/zdroj/notion-psychologie.md'
  },
  {
    id: 'anj-first-conditional', subject: 'Anglický jazyk', topic: 'První podmínková věta',
    title: 'First conditional', minutes: 3,
    intro: 'První podmínkou mluvíme o reálně možné budoucí situaci a jejím důsledku.',
    sections: [
      { title: 'Tvoření', code: "If + present simple, will / won't + základní tvar\nIf I get the job, I'll move.\nI'll reply immediately if you text me.", text: 'Po if je přítomný čas (he/she/it s -s), will patří do hlavní věty. Hlavní věta může být i otázka nebo pokyn.' },
      { title: 'Čárka', points: ['If na začátku → čárka za vedlejší větou.', 'If na konci → před if čárka není.'] },
      { title: 'Srovnání', text: 'If I got the job, I would move. = druhá podmínka, hypotetická situace; minulý tvar tu neznamená minulost.' }
    ],
    mistake: 'Ve větě s if v první podmínce nepiš will: ne „If she will want…“, ale „If she wants…“.',
    sourceLabel: 'Podklad: Notion AJ – Gramatika', source: 'materialy/anglictina/zdroj/notion-aj.md'
  },
  {
    id: 'anj-zadost', subject: 'Anglický jazyk', topic: 'Žádost o zaměstnání',
    title: 'Žádost o zaměstnání a svět práce', minutes: 4,
    intro: 'Formální dopis představuje uchazeče a vysvětluje, proč se hodí na konkrétní místo.',
    sections: [
      { title: 'Oslovení a rozloučení', points: ['Dear Sir or Madam, → Yours faithfully,', 'Dear Mr Brown, → Yours sincerely,', 'Plné tvary (I am, I would), žádný slang; I look forward to hearing from you.'] },
      { title: 'Odstavce', points: ['Proč píšu a kde jsem místo viděl.', 'Kdo jsem a proč mě práce zajímá.', 'Zkušenosti a vlastnosti (I have some experience of working…).', 'Příloha CV, pohovor, nástup; závěr.'] },
      { title: 'Slovní zásoba', points: ['look for a job → job advert → apply → interview → job offer; CV (AmE résumé).', "be fired / be made redundant / be laid off; the dole; I'm between jobs.", 'full-time, part-time, temporary job (ne „brigade“), freelance, self-employed.'] }
    ],
    mistake: 'Experience ve významu praxe je nepočitatelné: more experience, ne „more experiences“.',
    sourceLabel: 'Podklad: Notion AJ – Svět práce a Psaní', source: 'materialy/anglictina/zdroj/notion-aj.md'
  },
  {
    id: 'psi2-porty', subject: 'Počítačové sítě', topic: 'Porty a sockety',
    title: 'Porty, sockety a služby', minutes: 3,
    intro: 'IP adresa určuje rozhraní, port službu nebo aplikaci. TCP a UDP mají oddělené prostory portů 0–65535.',
    sections: [
      { title: 'Rozsahy a služby', points: ['0–1023 well-known, 1024–49151 registered, 49152–65535 dynamic/private.', 'HTTP 80, HTTPS 443, SSH 22, FTP 21, SMTP 25, SMB 445, IMAPS 993 (TCP); DHCP 67/68 (UDP).', 'SQL Server 1433/TCP, SQL Server Browser 1434/UDP.'] },
      { title: 'Spojení', code: 'klient:<dočasný port> → server:443 (TCP)\nserver:443 → klient:<stejný dočasný port>', text: 'TCP spojení rozlišuje čtveřice IP a portů, s protokolem pětice. netstat -ano ukáže spojení i PID.' }
    ],
    mistake: 'Přesun HTTP na port 443 nezapne šifrování – HTTPS potřebuje TLS a certifikát.',
    sourceLabel: 'Podklad: Notion PSI – Porty a sockety', source: 'materialy/pocitacove-site/zdroj/notion-psi-2-rocnik.md'
  },
  {
    id: 'vwa2-swot', subject: 'Vývoj webových aplikací', topic: 'SWOT a TOWS',
    title: 'SWOT a TOWS v IT projektu', minutes: 3,
    intro: 'SWOT pomáhá posoudit projekt před rozhodnutím; TOWS z bodů vytvoří strategie.',
    sections: [
      { title: 'Osy SWOT', points: ['S silné a W slabé stránky = vnitřní vlivy týmu.', 'O příležitosti a T hrozby = vnější vlivy okolí.', 'Neumíme Linux = W; výpadky školní sítě = T.'] },
      { title: 'TOWS', points: ['SO: přednosti k využití příležitosti.', 'ST: přednosti k omezení hrozby.', 'WO: omezit slabinu, aby šla využít příležitost.', 'WT: omezit slabiny i hrozby (např. interní kredit místo platební brány).'] }
    ],
    mistake: 'SWOT je subjektivní a sama neurčuje váhu bodů ani cenu projektu – je to podklad pro akční plán.',
    sourceLabel: 'Podklad: Notion VWA – SWOT analýza', source: 'materialy/vyvoj-webovych-aplikaci/zdroj/notion-vwa-2-rocnik.md'
  },
  {
    id: 'zdb2-sql-server', subject: 'Databáze', topic: 'MS SQL Server',
    title: 'MS SQL Server v kostce', minutes: 3,
    intro: 'SQL Server je systém řízení relační báze dat od Microsoftu.',
    sections: [
      { title: 'Edice a služby', points: ['Express zdarma (výuka, malé aplikace), Standard, Web, Developer (jen vývoj a test), Enterprise.', 'Database Engine je nezbytný; Agent plánuje úlohy; Browser (UDP 1434) pomáhá najít pojmenované instance.'] },
      { title: 'Systémové databáze', points: ['master – konfigurace, loginy, seznam databází; bez ní se instance nespustí.', 'model – šablona pro nové databáze.', 'tempdb – dočasné objekty, po restartu se vytvoří znovu, nezálohuje se.', 'msdb – úlohy Agentu a historie záloh.'] }
    ],
    mistake: 'GRANT a REVOKE patří do DCL, ne do DML (INSERT, UPDATE, DELETE).',
    sourceLabel: 'Podklad: Notion ZDB – MS SQL Server', source: 'materialy/databaze/zdroj/notion-ms-sql-server.md'
  }
);

// Godot – GDScript (Godot 4): přehledy k samostudiu. Hlavně ukázky kódu, teorie jen kolik je potřeba.
window.STUDY_GUIDES.push(...(() => {
  // Ukázka kódu; odsazení se srovná podle nejméně odsazeného řádku.
  const code = (src) => {
    const lines = String(src).replace(/^\n+|\s+$/g, '').split('\n');
    const indent = Math.min(...lines.filter(l => l.trim()).map(l => l.match(/^ */)[0].length));
    return lines.map(l => l.slice(indent)).join('\n');
  };
  const src = { sourceLabel: 'Podklad: GDScript v Godotu 4 (shrnutí oficiální dokumentace)', source: 'materialy/godot/zdroj/gdscript-godot4.md' };
  return [
    {
      id: 'godot-promenne', subject: 'Godot', topic: 'Proměnné a typy',
      title: 'GDScript: proměnné a typy', minutes: 4,
      intro: 'GDScript je jazyk Godotu podobný Pythonu: bloky se odsazují a za if, for nebo func je dvojtečka. Proměnná se zakládá slovem var, konstanta slovem const.',
      sections: [
        { title: 'Základ', points: ['var x = 5 – proměnná bez pevného typu, později může obsahovat cokoli.', 'var x: int = 5 – statický typ; hodnotu jiného typu do ní Godot nepustí.', 'var x := 5 – typ se odvodí z hodnoty (tady int, u 5.0 by to byl float).', 'const MAX_HP = 100 – konstanta, nejde změnit.', 'Základní typy: int (celé číslo), float (desetinné), bool (true / false), String (text), null (nic).'] },
        { title: 'Ukázka', code: code(`
          extends Node

          const MAX_HP = 100
          var hp: int = MAX_HP
          var jmeno := "Rex"
          var rychlost := 250.0

          func _ready() -> void:
              hp -= 30
              print(jmeno, " má ", hp, " HP")   # Rex má 70 HP
              print("HP: " + str(hp))          # HP: 70
        `) },
        { title: 'Převody', points: ['str(42) → "42", int("12") → 12, float("2.5") → 2.5.', 'int(7.9) → 7 – desetinná část se usekne, nezaokrouhluje se.', 'print(a, b) spojí argumenty bez mezery. Text a číslo jde spojit přes + jen se str().'] },
        { title: 'Kde kód běží', text: 'Příkazy musí být uvnitř funkce. Úryvky v úlohách bez func si představ uvnitř func _ready(), která se spustí, jakmile je uzel ve scéně. Editor Godotu odsazuje tabulátorem, v úlohách je odsazení zobrazené mezerami.' }
      ],
      mistake: 'GDScript nemá ++ ani --, piš hp += 1. A "Skóre: " + 10 skončí chybou – číslo nejdřív převeď přes str().',
      ...src
    },
    {
      id: 'godot-operatory', subject: 'Godot', topic: 'Operátory a výpočty',
      title: 'GDScript: operátory a výpočty', minutes: 3,
      intro: 'Počítá se jako v matematice, jen pozor na dělení celých čísel.',
      sections: [
        { title: 'Operátory', points: ['+ − * / jako v matematice, ** je mocnina (2 ** 3 = 8).', 'int / int dá int: 7 / 2 = 3. Stačí jedno desetinné číslo: 7 / 2.0 = 3.5.', '% je zbytek po dělení celých čísel (7 % 2 = 1), pro desetinná čísla je fmod().', 'x += 5, x -= 5, x *= 2, x /= 2 – zkrácené přiřazení.', 'Porovnání: == != < > <= >=. Logika: and, or, not (nebo &&, ||, !).'] },
        { title: 'Ukázka', code: code(`
          var utok = 12
          var obrana = 5
          var poskozeni = max(utok - obrana, 1)   # 7
          var hp = clamp(130, 0, 100)             # 100
          var kostka = randi_range(1, 6)          # 1 až 6
          var sude = 10 % 2 == 0                  # true
        `) },
        { title: 'Užitečné funkce', points: ['abs(-5) = 5, min(a, b), max(a, b), clamp(x, min, max).', 'randi_range(a, b) – náhodné celé číslo včetně obou mezí; randf() – desetinné číslo 0 až 1.', 'Násobení a dělení mají přednost před sčítáním, jiné pořadí zajistí závorky.'] }
      ],
      mistake: 'Průměr (a + b) / 2 u celých čísel usekne desetiny. Pro přesný výsledek děl 2.0.',
      ...src
    },
    {
      id: 'godot-podminky', subject: 'Godot', topic: 'Podmínky a match',
      title: 'GDScript: if, elif, else a match', minutes: 3,
      intro: 'Podmínka vybere, který kód se provede. Na víc pevných hodnot je přehlednější match.',
      sections: [
        { title: 'if, elif, else', code: code(`
          if hp <= 0:
              print("Konec hry")
          elif hp < 30:
              print("Málo života")
          else:
              print("V pořádku")

          var stav = "živý" if hp > 0 else "mrtvý"
        `) },
        { title: 'match a enum', code: code(`
          enum Stav { STOJI, BEZI, SKACE }   # 0, 1, 2
          var stav = Stav.BEZI

          match stav:
              Stav.STOJI:
                  print("stojí")
              Stav.BEZI, Stav.SKACE:
                  print("hýbe se")
              _:
                  print("něco jiného")
        `) },
        { title: 'Co si zapamatovat', points: ['Za podmínkou je dvojtečka, tělo je odsazené.', 'Provede se jen první platná větev, další elif se už nekontrolují.', 'Místo switch je match; víc hodnot se odděluje čárkou, _ znamená „cokoli jiného“.', 'Jako false se chová 0, "", [], {} a null.'] }
      ],
      mistake: '= přiřazuje, == porovnává. if stav = "pauza": je chyba.',
      ...src
    },
    {
      id: 'godot-cykly', subject: 'Godot', topic: 'Cykly',
      title: 'GDScript: cykly for a while', minutes: 3,
      intro: 'for projde čísla, pole nebo text, while opakuje, dokud platí podmínka.',
      sections: [
        { title: 'Ukázka', code: code(`
          for i in range(3):          # 0, 1, 2
              print(i)
          for i in range(1, 10, 2):   # 1, 3, 5, 7, 9
              print(i)
          for i in 3:                 # zkratka za range(3)
              print(i)
          for nepritel in ["slime", "netopýr"]:
              print(nepritel)
          for znak in "abc":          # i přes znaky textu
              print(znak)

          var energie = 10
          while energie > 0:
              energie -= 3
        `) },
        { title: 'Co si zapamatovat', points: ['range(n) začíná nulou a n už nezahrnuje.', 'break cyklus ukončí, continue přeskočí na další krok.', 'Záporný krok počítá dolů: range(5, 0, -1) → 5, 4, 3, 2, 1.'] },
        { title: 'Cyklus a hra', text: 'Hra se překreslí až po doběhnutí kódu. Nekonečný while (třeba se zapomenutou změnou proměnné) proto hru zmrazí. Opakování v čase (každý snímek, každou sekundu) patří do _process nebo do Timeru, ne do while.' }
      ],
      mistake: 'range(1, 5) obsahuje jen 1 až 4 – horní mez se nepočítá.',
      ...src
    },
    {
      id: 'godot-funkce', subject: 'Godot', topic: 'Funkce',
      title: 'GDScript: funkce', minutes: 4,
      intro: 'Funkce pojmenuje kus kódu, aby šel volat opakovaně. Může přijímat parametry a vracet výsledek.',
      sections: [
        { title: 'Ukázka', code: code(`
          func secti(a: int, b: int) -> int:
              return a + b

          func pozdrav(jmeno: String = "hráči") -> void:
              print("Ahoj, " + jmeno)

          func _ready() -> void:
              print(secti(2, 3))      # 5
              pozdrav()               # Ahoj, hráči
              pozdrav("Evo")          # Ahoj, Evo
        `) },
        { title: 'Co si zapamatovat', points: ['func jméno(parametry) -> typ: – za -> je typ výsledku, void znamená „nic nevrací“.', 'Parametr s = hodnotou je nepovinný.', 'Proměnná založená ve funkci platí jen v ní. Sdílené hodnoty dej na úroveň skriptu (var mimo funkce).', 'Čísla a text se do funkce kopírují, pole a slovníky se předávají odkazem – funkce je může změnit.', 'Funkce _ready, _process a podobné volá Godot sám, ostatní voláš ty.'] },
        { title: 'Funkce v proměnné (lambda)', code: code(`
          var dvakrat = func(x): return x * 2
          print(dvakrat.call(4))      # 8
        `) }
      ],
      mistake: 'Funkce s -> void nesmí vracet hodnotu a funkce s -> int musí vrátit int ve všech větvích.',
      ...src
    },
    {
      id: 'godot-pole', subject: 'Godot', topic: 'Pole (Array)',
      title: 'GDScript: pole (Array)', minutes: 4,
      intro: 'Pole drží víc hodnot za sebou – inventář, seznam nepřátel, skóre.',
      sections: [
        { title: 'Ukázka', code: code(`
          var batoh = ["meč", "štít"]
          batoh.append("lektvar")     # přidá na konec
          print(batoh[0])             # meč
          print(batoh[-1])            # lektvar
          print(batoh.size())         # 3
          batoh.erase("štít")         # smaže podle hodnoty
          batoh.remove_at(0)          # smaže podle indexu
          print(batoh.has("meč"))     # false

          var body: Array[int] = [40, 75, 60]
          body.sort()                 # [40, 60, 75]
        `) },
        { title: 'Co si zapamatovat', points: ['Indexy začínají nulou, poslední prvek je [-1] nebo [size() - 1].', 'pop_back() poslední prvek odebere a vrátí; find(x) vrátí index, nebo -1.', 'b = a nekopíruje – obě proměnné ukazují na stejné pole. Kopie je a.duplicate().', 'filter(funkce) vybere prvky, map(funkce) je přepočítá; obě vrací nové pole.'] }
      ],
      mistake: 'Pole se 3 prvky nemá index 3. Přístup mimo rozsah shodí hru.',
      ...src
    },
    {
      id: 'godot-slovniky', subject: 'Godot', topic: 'Slovníky (Dictionary)',
      title: 'GDScript: slovníky (Dictionary)', minutes: 3,
      intro: 'Slovník ukládá dvojice klíč: hodnota. Hodí se na vlastnosti postavy, ceny v obchodě nebo inventář s počty.',
      sections: [
        { title: 'Ukázka', code: code(`
          var hrac = {"jmeno": "Rex", "hp": 100}
          print(hrac["jmeno"])           # Rex
          hrac["hp"] -= 30               # změna hodnoty
          hrac["mana"] = 50              # nový klíč
          print(hrac.get("zlato", 0))    # 0 – klíč chybí
          print(hrac.has("hp"))          # true

          for klic in hrac:              # prochází klíče
              print(klic, ": ", hrac[klic])
        `) },
        { title: 'Co si zapamatovat', points: ['Čtení chybějícího klíče přes [] je chyba, bezpečné je get(klíč, výchozí).', 'in a has() hledají mezi klíči, ne mezi hodnotami.', 'keys() a values() vrátí pole klíčů a hodnot, erase(klíč) klíč smaže, size() vrátí počet klíčů.'] },
        { title: 'Inventář s počty', code: code(`
          var inventar = {}

          func pridej(predmet: String) -> void:
              inventar[predmet] = inventar.get(predmet, 0) + 1
        `) }
      ],
      mistake: 'Slovník se stejně jako pole předává odkazem. Kopii vytvoří duplicate().',
      ...src
    },
    {
      id: 'godot-retezce', subject: 'Godot', topic: 'Řetězce (String)',
      title: 'GDScript: práce s textem', minutes: 3,
      intro: 'Text (String) má metody na délku, velikost písmen, hledání i rozdělení. Formátování přes % vkládá čísla do textu.',
      sections: [
        { title: 'Metody', code: code(`
          var t = "Godot"
          print(t.length())              # 5
          print(t[0])                    # G
          print(t.to_upper())            # GODOT
          print(t.substr(1, 3))          # odo  (od indexu 1, délka 3)
          print("  Rex ".strip_edges())  # Rex
          print(t.replace("o", "0"))     # G0d0t
          print("o" in t)                # true
          var casti = "a,b,c".split(",") # pole tří textů
        `) },
        { title: 'Formátování', code: code(`
          print("%s má %d HP" % ["Rex", 40])   # Rex má 40 HP
          print("%.2f" % 3.14159)               # 3.14
          print("%03d" % 7)                     # 007
        `) },
        { title: 'Co si zapamatovat', points: ['Text jde psát v "uvozovkách" i v \'apostrofech\'.', 'Metody text nemění, vždy vracejí nový – výsledek si ulož.', 'Porovnání == rozlišuje velká a malá písmena.'] }
      ],
      mistake: '"Skóre: " + skore nefunguje, když je skore číslo. Použij str(skore) nebo formátování %d.',
      ...src
    },
    {
      id: 'godot-uzel', subject: 'Godot', topic: 'Skript uzlu',
      title: 'GDScript: skript uzlu', minutes: 4,
      intro: 'Skript se připojí k uzlu ve scéně a rozšiřuje ho. Godot pak sám volá jeho funkce _ready a _process.',
      sections: [
        { title: 'Ukázka', code: code(`
          extends Node2D

          @export var rychlost := 150.0              # nastavitelné v Inspektoru
          @onready var popisek: Label = $UI/Skore    # uzel až ve chvíli, kdy existuje

          var skore := 0

          func _ready() -> void:                     # jednou, po vložení do scény
              popisek.text = "Skóre: 0"

          func _process(delta: float) -> void:       # každý snímek
              position.x += rychlost * delta         # 150 px za sekundu
        `) },
        { title: 'Co si zapamatovat', points: ['extends určuje typ uzlu; skript pak může používat jeho vlastnosti (position, rotation, visible…).', 'delta je čas od minulého snímku v sekundách. Rychlost × delta je pohyb nezávislý na FPS.', '$Cesta je zkratka za get_node("Cesta") a hledá od uzlu se skriptem dolů. %Jmeno najde uzel s unikátním jménem.', 'Uzly z $ ukládej do proměnných přes @onready, jinak ještě neexistují.', 'queue_free() smaže uzel na konci snímku, get_children() vrátí pole dětí.'] },
        { title: 'Kdy Godot volá funkce', points: ['_ready() – jednou; děti dřív než rodič.', '_process(delta) – každý snímek.', '_physics_process(delta) – v pevném kroku (výchozí 60× za sekundu), pro pohyb s fyzikou.', '_input(event) – při každé klávese, kliknutí nebo pohybu myši.'] }
      ],
      mistake: 'Překlep v názvu (_Ready, _proces) Godot neohlásí – funkce se prostě nikdy nezavolá.',
      ...src
    },
    {
      id: 'godot-pohyb', subject: 'Godot', topic: 'Vstup a pohyb',
      title: 'GDScript: vstup a pohyb postavy', minutes: 5,
      intro: 'Postava s fyzikou je CharacterBody2D: nastavíš jí velocity a zavoláš move_and_slide().',
      sections: [
        { title: 'Plošinovka', code: code(`
          extends CharacterBody2D

          const RYCHLOST = 300.0
          const SILA_SKOKU = -400.0
          const GRAVITACE = 980.0

          func _physics_process(delta: float) -> void:
              if not is_on_floor():
                  velocity.y += GRAVITACE * delta
              if Input.is_action_just_pressed("ui_accept") and is_on_floor():
                  velocity.y = SILA_SKOKU
              var smer := Input.get_axis("ui_left", "ui_right")
              velocity.x = smer * RYCHLOST
              move_and_slide()
        `) },
        { title: 'Vstup', points: ['is_action_pressed – platí, dokud je klávesa držená; is_action_just_pressed – jen v prvním snímku po stisku.', 'get_axis(záporná, kladná) vrací −1 až 1, get_vector(vlevo, vpravo, nahoru, dolů) vrací Vector2 s délkou nejvýš 1.', 'Vlastní akce (skok, strelba…) se přidávají v Nastavení projektu → Mapa vstupů.'] },
        { title: 'Vektory', points: ['Osa y míří dolů: nahoru je záporné y, Vector2.UP = (0, -1).', 'Vector2(1, 2) + Vector2(3, 4) = Vector2(4, 6).', 'length() je délka, normalized() vrátí stejný směr s délkou 1.', 'Směr z A do B: (B - A).normalized().', 'velocity je v pixelech za sekundu; move_and_slide() delta započítá samo.'] }
      ],
      mistake: 'move_and_slide(velocity) a KinematicBody2D jsou z Godotu 3. V Godotu 4 je CharacterBody2D a move_and_slide() bez argumentu.',
      ...src
    },
    {
      id: 'godot-signaly', subject: 'Godot', topic: 'Signály a await',
      title: 'GDScript: signály a await', minutes: 4,
      intro: 'Signál je zpráva „něco se stalo“. Uzel ho vyšle a kdokoli se k němu může připojit, aniž by se uzly musely znát.',
      sections: [
        { title: 'Vlastní signál', code: code(`
          # hrac.gd
          signal zivoty_zmeneny(nove_zivoty: int)
          signal zemrel

          var zivoty := 3

          func zasah() -> void:
              zivoty -= 1
              zivoty_zmeneny.emit(zivoty)
              if zivoty <= 0:
                  zemrel.emit()

          # hra.gd
          func _ready() -> void:
              $Hrac.zivoty_zmeneny.connect(_on_hrac_zivoty_zmeneny)

          func _on_hrac_zivoty_zmeneny(nove_zivoty: int) -> void:
              $UI/Zivoty.text = str(nove_zivoty)
        `) },
        { title: 'Co si zapamatovat', points: ['signal signál deklaruje, emit() ho vyšle, connect(funkce) k němu připojí funkci.', 'Funkci předávej bez závorek: connect(_on_x), ne connect(_on_x()).', 'Připojená funkce musí přijmout tolik argumentů, kolik signál posílá.', 'Hotové signály: Button.pressed, Timer.timeout, Area2D.body_entered(body).', 'bind(hodnota) přibalí k funkci argument navíc.'] },
        { title: 'Čekání s await', code: code(`
          func odpocet() -> void:
              for i in range(3, 0, -1):
                  print(i)
                  await get_tree().create_timer(1.0).timeout
              print("Start!")
        `), text: 'await funkci pozastaví, dokud signál nepřijde, a zbytek hry mezitím běží. Kdo zavolá odpocet() bez await, pokračuje hned dál.' }
      ],
      mistake: 'connect("pressed", self, "_on_pressed") a yield() jsou z Godotu 3, v Godotu 4 nefungují.',
      ...src
    },
    {
      id: 'godot-sceny', subject: 'Godot', topic: 'Scény, instance a třídy',
      title: 'GDScript: scény, instance a třídy', minutes: 4,
      intro: 'Střelu, minci nebo nepřítele navrhneš jednou jako scénu a v kódu z ní vyrábíš kopie (instance).',
      sections: [
        { title: 'Instance ze scény', code: code(`
          const STRELA = preload("res://strela.tscn")

          func vystrel() -> void:
              var strela = STRELA.instantiate()      # nový uzel ze scény
              strela.position = position
              get_parent().add_child(strela)         # až teď je ve hře

          func _on_body_entered(body: Node2D) -> void:
              if body.is_in_group("nepratele"):
                  body.queue_free()
        `) },
        { title: 'Vlastní třída', code: code(`
          # zbran.gd
          class_name Zbran
          extends RefCounted

          var poskozeni: int

          func _init(p: int) -> void:
              poskozeni = p

          # jinde: var mec = Zbran.new(25)
        `) },
        { title: 'Co si zapamatovat', points: ['preload načte scénu už při načtení skriptu, load() až za běhu.', 'Ze scény vyrobí uzel instantiate(), z třídy new(). Bez add_child() se instance neobjeví.', 'Skupiny: add_to_group("nepratele"), is_in_group(), get_tree().get_nodes_in_group(), call_group().', 'class_name zaregistruje třídu; body is Nepritel testuje typ.', 'get_tree().change_scene_to_file("res://…") přepne scénu, reload_current_scene() ji spustí znovu.', 'Autoload (Nastavení projektu → Globální) zpřístupní skript všude pod jménem, třeba Global.skore.'] }
      ],
      mistake: 'instance() je z Godotu 3, v Godotu 4 je instantiate().',
      ...src
    }
  ];
})());
