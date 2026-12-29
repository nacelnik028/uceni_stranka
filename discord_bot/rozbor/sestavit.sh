#!/usr/bin/env bash
# Přeloží rozbor vět z aplikace skolni_pomocnik do src/rozbor.js a pustí na něj testy aplikace.
# Použití: discord_bot/rozbor/sestavit.sh CESTA_K_APLIKACI   (potřebuje příkaz dart)
set -euo pipefail
app=$(realpath "$1")
here=$(cd "$(dirname "$0")" && pwd)
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

mkdir -p "$work"/{lib,bin,test,assets,flutter_test/lib}
cp -r "$app/lib/core" "$work/lib/core"
cp "$app"/assets/{rozvrh,predmety}.json "$work/assets/"
cp "$app"/test/{helpers,rozpoznavani_vety,rozpoznavani_test,parsers_test,resolver_test}.dart "$work/test/"
cp "$here/prague_time.dart" "$work/lib/core/prague_time.dart"
cp "$here/vstup.dart" "$work/bin/vstup.dart"
rm "$work"/lib/core/draft.dart # potřebuje Flutter, nahrazuje ho vstup.dart

python3 -I - "$work" <<'PY'
import json, pathlib, sys
work = pathlib.Path(sys.argv[1])

# paměť na opakované převody textu, plní se jen při startu
path = work / 'lib/core/text_utils.dart'
text = path.read_text(encoding='utf-8')
for old, new in [
    ('String normalize(String input) {',
     '''bool zapamatovat = false;
final _normalized = <String, String>{};
final _tokens = <String, List<Token>>{};

String normalize(String input) {
  final known = _normalized[input];
  if (known != null) return known;
  final out = _normalize(input);
  if (zapamatovat) _normalized[input] = out;
  return out;
}

String _normalize(String input) {'''),
    ('List<Token> tokenize(String normalized) => _tokenRe',
     '''List<Token> tokenize(String normalized) {
  final known = _tokens[normalized];
  if (known != null) return known;
  final out = _tokenize(normalized);
  if (zapamatovat) _tokens[normalized] = List.unmodifiable(out);
  return out;
}

List<Token> _tokenize(String normalized) => _tokenRe'''),
]:
    if text.count(old) != 1:
        sys.exit(f'text_utils.dart se změnil, uprav sestavit.sh: {old}')
    text = text.replace(old, new)
path.write_text(text, encoding='utf-8')

def data(name):
    return json.dumps(json.dumps(json.loads((work / f'assets/{name}.json').read_text(encoding='utf-8')), ensure_ascii=False), ensure_ascii=False).replace('$', r'\$')
(work / 'bin/data.dart').write_text(
    f"const rozvrhJson = {data('rozvrh')};\nconst predmetyJson = {data('predmety')};\n"
    "const rozehrivaci = [\n" + ''.join(f'  {json.dumps(v, ensure_ascii=False)},\n' for v in [
        'další hodinu PSI píšu test z DHCP', 'zítra test z matiky a do pátku úkol do němčiny cvičení 5',
        've středu píšeme u Rollera', 'odevzdat referát z občanky 15.1.', 'test z DHCP', 'za týden projekt z webovek "formulář"',
        'po prázdninách písemka z češtiny romantismus', 'za dvě hodiny elektra zkoušení z kondenzatoru', 'úkol',
        'pristi stredu pisemka z databazi, SQL joiny', 'dnes odevzdat protokol z elektra v 10:45', 'ctvrtletka z anglictny',
    ] * 3) + '];\n', encoding='utf-8')
PY

printf 'name: flutter_test\nenvironment:\n  sdk: ^3.5.4\ndependencies:\n  test: any\n' > "$work/flutter_test/pubspec.yaml"
echo "export 'package:test/test.dart';" > "$work/flutter_test/lib/flutter_test.dart"
printf 'name: skolni_planovac\nenvironment:\n  sdk: ^3.5.4\ndev_dependencies:\n  test: any\n  flutter_test:\n    path: flutter_test\n' > "$work/pubspec.yaml"
cd "$work"
dart pub get > /dev/null
dart test
dart compile js -O2 --no-source-maps -o rozbor.js bin/vstup.dart
{
  echo '// Vygenerováno z aplikace skolni_pomocnik (lib/core) skriptem rozbor/sestavit.sh, neupravovat ručně.'
  echo 'globalThis.self ??= globalThis;'
  cat rozbor.js
} > "$here/../src/rozbor.js"
