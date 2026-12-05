# Godot – GDScript (Godot 4)

Podklad pro modul **Godot** v Procvičovně (`data/godot_exercises.js`) a jeho studijní přehledy (`data/study_guides.js`, ID `godot-*`).

Nejde o školní zápisy, ale o samostudium. Cílem je naučit se **psát a číst kód v GDScriptu**, ne teorii o editoru Godotu. Obsah odpovídá Godotu 4.x a oficiální dokumentaci (odkazy dole).

## Zásady modulu

- Skoro každá úloha pracuje s kódem: *co vypíše*, *doplň kód*, *najdi chybu*, *seřaď řádky*, *napiš kód* (porovnání se vzorovým řešením).
- Nové úlohy se přidávají na konec `data/godot_exercises.js` (s `topic = …`), aby se neposunula ID dřívějších úloh a uložený postup.
- Úryvky bez `func` běží uvnitř funkce (např. `_ready()`), protože příkazy v GDScriptu musí být ve funkci.
- V úlohách je odsazení zobrazené čtyřmi mezerami. Editor Godotu standardně odsazuje tabulátorem; v jednom souboru se nesmí míchat obojí.
- U „co vypíše“ se nepoužívají výpisy desetinných čísel s nulovou desetinnou částí (`print(5.0)`), protože jejich podoba se mezi verzemi Godotu liší.
- Zápisy z Godotu 3 (`onready`, `export`, `yield`, `instance()`, `move_and_slide(velocity)`, `connect("signal", self, "metoda")`) se objevují jen jako chyba k nalezení, protože jsou v návodech na internetu pořád časté.

## Témata

| # | Téma | Obsah |
|---|---|---|
| 1 | Proměnné a typy | `var`, `const`, statické typy, `:=`, `str()`, `int()`, `null` |
| 2 | Operátory a výpočty | celočíselné dělení, `%`, `**`, `and/or/not`, `clamp`, `max`, `randi_range` |
| 3 | Podmínky a match | `if/elif/else`, ternární výraz, `match`, `enum`, „falsy“ hodnoty |
| 4 | Cykly | `for … in range()`, `for i in 3`, `while`, `break`, `continue` |
| 5 | Funkce | parametry, výchozí hodnoty, `-> typ`, `return`, rozsah proměnných, rekurze, lambda |
| 6 | Pole (Array) | `append`, `size`, indexy, `erase` × `remove_at`, `duplicate`, `Array[int]`, `filter` |
| 7 | Slovníky (Dictionary) | `[]`, `get`, `has`, `in`, cyklus přes klíče, počítání výskytů |
| 8 | Řetězce (String) | `length`, `to_upper`, `substr`, `split`, `replace`, `strip_edges`, formátování `%` |
| 9 | Skript uzlu | `extends`, `_ready`, `_process(delta)`, `@export`, `@onready`, `$`, `queue_free` |
| 10 | Vstup a pohyb | `Input`, `Vector2`, `CharacterBody2D`, `velocity`, `move_and_slide`, skok |
| 11 | Signály a await | `signal`, `emit`, `connect`, `bind`, `Timer`, `Area2D`, `await` |
| 12 | Scény, instance a třídy | `preload`, `instantiate`, `add_child`, skupiny, `class_name`, `new`, dědičnost, Autoload |

## Klíčová fakta (ověřená proti dokumentaci Godotu 4)

- `print(a, b)` spojí argumenty **bez** mezery; `print(null)` vypíše `<null>`.
- `int / int` dá `int` (useknutí), `7 / 2.0` dá `3.5`. `%` jen pro celá čísla, pro `float` `fmod()`.
- GDScript nemá `++`/`--`, `switch` (je `match`), `let` ani vícenásobné přiřazení `a, b = 1, 2`.
- Pole a slovníky se předávají odkazem (`b = a` nekopíruje, kopie `duplicate()`), čísla a text hodnotou.
- `erase(hodnota)` maže první výskyt hodnoty, `remove_at(index)` podle pozice; `find()` vrací −1, když prvek chybí.
- Čtení chybějícího klíče slovníku přes `[]` je chyba, `get(klíč, výchozí)` ne. `in` u slovníku hledá klíče.
- `substr(začátek, délka)`, `"%03d" % 7` → `007`, `"%.2f" % 3.14159` → `3.14`.
- `_ready()` jednou (děti dřív než rodič), `_process(delta)` každý snímek, `_physics_process(delta)` v pevném kroku (výchozí 60 Hz).
- `$Cesta` = `get_node("Cesta")`; v inicializaci proměnné skriptu potřebuje `@onready`.
- `queue_free()` maže až na konci snímku.
- Ve 2D roste y směrem dolů, `Vector2.UP` = `(0, -1)`. `Input.get_vector()` vrací vektor s délkou nejvýš 1.
- `move_and_slide()` v Godotu 4 nemá parametr, rychlost je ve vlastnosti `velocity` (px/s).
- Signál: `signal x(arg)`, `x.emit(hodnota)`, `x.connect(funkce)` – funkce bez závorek, se stejným počtem parametrů.
- Funkce s `await` zavolaná bez `await` vrátí řízení volajícímu hned při prvním `await`.
- Scéna → uzel: `preload("res://….tscn").instantiate()` a pak `add_child()`. Třída → objekt: `Trida.new(argumenty)` (volá `_init`).

## Oficiální dokumentace

- GDScript reference: https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/gdscript_basics.html
- Statické typy: https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/static_typing.html
- Formátování textu: https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/gdscript_format_string.html
- Styl kódu: https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/gdscript_styleguide.html
- Signály: https://docs.godotengine.org/en/stable/getting_started/step_by_step/signals.html
- První 2D hra: https://docs.godotengine.org/en/stable/getting_started/first_2d_game/index.html
- Přechod z Godotu 3 na 4: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
