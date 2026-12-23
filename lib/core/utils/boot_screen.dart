// The page in web/index.html keeps one loading screen up until there is
// something to play. Other platforms have no such page.
export 'boot_screen_stub.dart'
    if (dart.library.js_interop) 'boot_screen_web.dart';
