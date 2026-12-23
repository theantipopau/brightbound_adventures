import 'dart:async';
import 'dart:js_interop';

import 'package:web/web.dart' as web;

const canUseFiles = true;

void saveTextFile(String name, String text) {
  final url = web.URL.createObjectURL(web.Blob(
      [text.toJS].toJS, web.BlobPropertyBag(type: 'application/json')));
  final link = web.HTMLAnchorElement()
    ..href = url
    ..download = name;
  web.document.body!.append(link);
  link.click();
  link.remove();
  // Safari still needs the address just after the click.
  Timer(const Duration(seconds: 30), () => web.URL.revokeObjectURL(url));
}

/// The text of the file the parent picks, or null when they change their mind.
Future<String?> openTextFile() {
  final done = Completer<String?>();
  final input = web.HTMLInputElement()
    ..type = 'file'
    ..accept = '.json,application/json';
  input.onchange = ((web.Event _) {
    final file = input.files?.item(0);
    if (file == null || file.size > 5 * 1024 * 1024) {
      return done.complete(file == null ? null : '');
    }
    file.text().toDart.then((t) => done.complete(t.toDart),
        onError: (Object _) => done.complete(''));
  }).toJS;
  input.addEventListener('cancel', ((web.Event _) => done.complete(null)).toJS);
  input.click();
  return done.future;
}
