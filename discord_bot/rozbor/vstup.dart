/// Vstupní bod pro bota: věta → JSON s položkami. Rozbor věty a termínu dělá
/// kód aplikace (`lib/core`), tady se výsledek jen skládá jako v `DraftBuilder`.
library;

import 'dart:convert';
import 'dart:js_interop';

import 'package:skolni_planovac/core/fallback_parser.dart';
import 'package:skolni_planovac/core/models.dart';
import 'package:skolni_planovac/core/prague_time.dart';
import 'package:skolni_planovac/core/resolver.dart';
import 'package:skolni_planovac/core/schedule.dart';
import 'package:skolni_planovac/core/subjects.dart';
import 'package:skolni_planovac/core/text_utils.dart';
import 'package:skolni_planovac/core/titles.dart';

import 'data.dart';

@JS()
external set rozborVety(JSFunction f);

/// Předměty na výběr: `[{kod, nazev}]`.
@JS()
external set predmetyVety(String json);

final _schedule = Schedule.fromJsonString(rozvrhJson);
final _dict = SubjectDictionary.fromJsonString(predmetyJson);
final _parser = FallbackParser(_dict, teachers: _schedule.teachers);
final _resolver = Resolver(_schedule);

/// [volby]: co uživatel doklikal, podle pořadí položek: `predmet` (kód, nebo
/// prázdný text = bez předmětu) a `termin` (pořadí v nabídce).
List<Map<String, Object?>> rozbor(String text, DateTime now, List<Object?> volby) {
  final items = _parser.parse(text);
  final teachers = _schedule.teachersIn(text);
  return [
    for (var i = 0; i < items.length; i++)
      _polozka(items[i], teachers, now, i < volby.length ? volby[i] as Map? : null),
  ];
}

Map<String, Object?> _polozka(ParsedItem item, List<Teacher> teachers, DateTime now, Map? volba) {
  final picked = volba?['predmet'] as String?;
  var it = item;
  if (picked != null) {
    it = it.copyWith(
      subject: picked.isEmpty ? null : picked,
      clearSubject: picked.isEmpty,
      title: '',
      unclear: it.unclear.where((u) => u != 'predmet').toList(),
    );
  }
  if (it.teacher == null && teachers.length == 1) {
    it = it.copyWith(teacher: teachers.first.surname);
  }
  final res = _resolver.resolve(it, now);
  final termin = volba?['termin'] as int?;
  final choice = termin != null && termin < res.alternatives.length
      ? res.alternatives[termin]
      : res.choice;
  final code = it.subject ?? res.subject ?? choice?.slot?.subject;
  return {
    'nazev': buildTitle(
        it.subject == null && code != null ? it.copyWith(subject: code, title: '') : it, _dict),
    'tema': it.description.trim(),
    'predmet': code,
    'strankaPredmetu': _dict.byCode(code)?.notionName,
    'stitek': notionTagFor(it.type),
    'termin': choice == null
        ? null
        : {
            'datum': isoDate(choice.date),
            'od': choice.allDay ? null : toIsoWithPragueOffset(choice.start!),
            'do': choice.allDay ? null : toIsoWithPragueOffset(choice.end!),
            'popis': choice.label,
          },
    'moznosti': [for (final a in res.alternatives) _moznost(a)],
    'chybiPredmet': res.needsSubject && code == null && picked == null,
    'upozorneni': [
      ...res.warnings,
      if (it.unclear.contains('ucitel')) 'Předmět a učitel se neshodují.',
    ],
  };
}

String _moznost(TimeChoice a) => a.note == null ? a.label : '${a.label} (${a.note})';

void main() {
  // Rozehřátí při startu: připraví slovníky a přeloží kód, aby se samotná
  // zpráva vešla do 10 ms výpočtu, které dává Cloudflare zdarma.
  zapamatovat = true;
  final now = DateTime.utc(2027, 1, 4, 16);
  for (final veta in rozehrivaci) {
    rozbor(veta, now, const []);
  }
  zapamatovat = false;

  predmetyVety = jsonEncode([
    for (final s in _dict.subjects) {'kod': s.code, 'nazev': s.name},
  ]);

  rozborVety = ((String text, String now, String volby) =>
      jsonEncode(rozbor(text, DateTime.parse('${now}Z'), jsonDecode(volby) as List))).toJS;
}
