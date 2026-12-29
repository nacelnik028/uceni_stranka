# Discord bot

| Příkaz | Co udělá |
|---|---|
| `/zapis další hodinu PSI píšu test z DHCP` | ukáže návrh „Test z PSI – DHCP, st 6. 1., 8:50“ a po kliknutí na **Uložit** ho zapíše do „Testy & úkoly“ v Notionu |
| `/kdy píšeme ze PSI` | najde v Notionu nejbližší neodškrtnuté testy a napíše kdy a na co; „úkol z…“ hledá úkoly a projekty, prázdné `/kdy` ukáže všechno |

Co z věty nejde poznat (předmět, hodina), na to se bot zeptá nabídkou. V jedné větě může být i víc věcí. Když ten den už podobná položka v Notionu je, nejdřív se zeptá. Odpověď na `/kdy` vidí všichni v kanálu, návrh u `/zapis` jen ty. Bot poslouchá jen majitele aplikace na Discordu.

## Zapnutí (jednou)

1. **Discord:** na <https://discord.com/developers/applications> dej **New Application**, vlevo **Bot → Reset Token** a token zkopíruj.
2. **Cloudflare:** na <https://dash.cloudflare.com/profile/api-tokens> dej **Create Token** a u šablony **Edit Cloudflare Workers** klikni na **Use template**. Vyber svůj účet a **All zones**, vytvoř token a zkopíruj ho.
3. **GitHub:** v **Settings → Secrets and variables → Actions** přidej `DISCORD_TOKEN` a `CLOUDFLARE_API_TOKEN`. `NOTION_TOKEN` už tam je z [bota na testy](../docs/BOT.md).
4. **Notion:** na <https://www.notion.so/profile/integrations> otevři integraci a zapni jí **Insert content**.
5. **GitHub:** spusť **Actions → Discord bot → Run workflow**. Na konci protokolu je odkaz, kterým si bota přidáš ke svému účtu, a druhý, kterým ho přidáš na server. Na serveru je jen vidět v seznamu členů (vždy offline), příkazy tam ostatním nenabízí.

Každá další změna ve složce `discord_bot/` se nasadí sama.

## Dobré vědět

- Běží na Cloudflare Workers zdarma (100 000 zpráv denně, 10 ms výpočtu na zprávu). Větu rozebírá za pár milisekund podle pravidel, Gemini nepoužívá.
- Počítá se stálým rozvrhem a prázdninami, suplování nezná. Proto se před uložením vždycky ukáže termín.
- Cloudflare dostane jen klíč k Notionu, veřejný klíč aplikace a tvoje ID na Discordu. Token Discord bota zůstává v GitHub secrets.

## Soubory

- `src/index.mjs`: příkazy a tlačítka. `nahled.mjs`: návrh. `notion.mjs`: čtení a zápis. `cas.mjs`: pražský čas.
- `src/rozbor.js`: rozbor vět přeložený z aplikace [skolni_pomocnik](https://github.com/nacelnik028/skolni_pomocnik). Ručně se neupravuje. Po změně pravidel, rozvrhu nebo předmětů v aplikaci: `rozbor/sestavit.sh CESTA_K_APLIKACI` (potřebuje `dart`, pustí i testy aplikace).
- Nový školní rok: v `src/notion.mjs` změň `SUBJECTS` na novou databázi zápisů a přelož nový rozvrh.
- `nasadit.mjs` + `.github/workflows/discord-bot.yml`: nasazení.
- Testy: `node --test "discord_bot/testy/*.test.mjs"`.
