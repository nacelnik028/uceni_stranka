/* Procvičování na konkrétní testy.
   Každý test je samostatná stránka v kořeni repozitáře (test-<předměty>-<datum>.html).
   Nový test = nový záznam v tomto poli. Pořadí nehraje roli, sekce na úvodní stránce
   řadí nadcházející testy podle data a proběhlé dává až za ně.
   predmety: názvy předmětů přesně jako v Procvičovně (určují barvu karty a štítků). */
window.TEST_PREP = [
  {
    soubor: "test-cj-aj-2026-11-19.html",
    nazev: "Čeština a angličtina",
    datum: "2026-11-19",
    predmety: ["Literatura", "Anglický jazyk"],
    popis: "ČJ: romantismus – Lermontov, Puškin, Mácha, Tyl, Erben. AJ: will / going to, první podmínková věta, spojovací výrazy, předpony a svět práce.",
    otazek: 337,
    karticek: 191
  },
  {
    soubor: "test-eko-zdb-2026-12-11.html",
    nazev: "Ekonomika a databáze",
    datum: "2026-12-11",
    predmety: ["Ekonomika", "Databáze"],
    popis: "EKO: trh, nabídka a poptávka, rovnovážná cena, typy trhu a konkurence. ZDB: MS SQL Server – služby, nástroje SSMS/SSIS/SSAS/SSRS, soubory MDF/NDF/LDF a systémové databáze.",
    otazek: 251,
    karticek: 107
  },
  {
    soubor: "test-hw-kyb-2026-12-14.html",
    nazev: "Hardware a kybernetická bezpečnost",
    datum: "2026-12-14",
    predmety: ["Hardware", "Kybernetická bezpečnost"],
    popis: "HW: Wi-Fi, NFC, RFID, parametry monitorů, LCD / LED / OLED a grafická karta. KYB: služby OS Windows (SCM, typy spouštění, účty služeb, důležité služby) a oprávnění k souborům NTFS.",
    otazek: 297,
    karticek: 172
  },
  {
    soubor: "test-hw-kyb-2026-12-14.html#/osy",
    nazev: "Operační systémy – UEFI",
    datum: "2026-12-16",
    predmety: ["Operační systémy"],
    popis: "OSY: UEFI – čip a firmware, fáze startu SEC/PEI/DXE/BDS, zavádění Windows a Linuxu, BCD a Secure Boot. Test přesunutý ze 14. 12. na středu 16. 12.",
    otazek: 129,
    karticek: 69
  },
  {
    soubor: "test-psi-2026-12-16.html",
    nazev: "Počítačové sítě – switch, porty, sockety",
    datum: "2026-12-16",
    predmety: ["Počítačové sítě"],
    popis: "Switch a MAC tabulka, VLAN a typy portů, CLI switche, porty (well-known, registered, ephemeral) a sockety, TCP a UDP. K tomu opakování 1. ročníku: topologie, vysílání, prvky, kabeláž, OSI a TCP/IP, MAC a IP adresy, DNS.",
    otazek: 305,
    karticek: 165
  }
];
