// Saving and opening a file through the browser. Other platforms have no
// plain way to do this yet, so the parent area hides the buttons there.
export 'save_file_stub.dart' if (dart.library.js_interop) 'save_file_web.dart';
