/// Náhrada `lib/core/prague_time.dart` z aplikace: bez balíku `timezone`,
/// který by bota zbytečně zdržoval. Aktuální čas dostane rozbor zvenku.
library;

DateTime wall(int y, int m, int d, [int h = 0, int min = 0]) => DateTime.utc(y, m, d, h, min);

DateTime dateOnly(DateTime w) => DateTime.utc(w.year, w.month, w.day);

DateTime addDays(DateTime w, int n) =>
    DateTime.utc(w.year, w.month, w.day + n, w.hour, w.minute);

String _two(int n) => n.toString().padLeft(2, '0');

String isoDate(DateTime w) =>
    '${w.year.toString().padLeft(4, '0')}-${_two(w.month)}-${_two(w.day)}';

String hhmm(DateTime w) => '${w.hour}:${_two(w.minute)}';

/// ISO 8601 s pražským posunem. Letní čas platí od poslední neděle v březnu
/// do poslední neděle v říjnu.
String toIsoWithPragueOffset(DateTime w) {
  DateTime zmena(int month, int hour) {
    final last = DateTime.utc(w.year, month, 31, hour);
    return last.subtract(Duration(days: last.weekday % 7));
  }

  final summer = !w.isBefore(zmena(3, 2)) && w.isBefore(zmena(10, 3));
  return '${isoDate(w)}T${_two(w.hour)}:${_two(w.minute)}:00+0${summer ? 2 : 1}:00';
}

/// Číslo týdne podle ISO 8601.
int isoWeekNumber(DateTime w) {
  final thursday = dateOnly(w).add(Duration(days: 4 - w.weekday));
  return thursday.difference(DateTime.utc(thursday.year)).inDays ~/ 7 + 1;
}

/// Pondělí týdne, ve kterém leží datum.
DateTime mondayOf(DateTime w) => dateOnly(w).subtract(Duration(days: w.weekday - 1));

const _dny = ['po', 'út', 'st', 'čt', 'pá', 'so', 'ne'];

/// „st 16. 12. 2026“
String formatDateCz(DateTime w) => '${_dny[w.weekday - 1]} ${w.day}. ${w.month}. ${w.year}';

/// "HH:MM" → (h, m)
(int, int)? parseHhmm(String? s) {
  final m = s == null ? null : RegExp(r'^(\d{1,2}):(\d{2})$').firstMatch(s.trim());
  if (m == null) return null;
  final h = int.parse(m.group(1)!), min = int.parse(m.group(2)!);
  return h > 23 || min > 59 ? null : (h, min);
}
