import 'dart:js_interop';

/// Safe to call again: a hidden loading screen stays hidden.
@JS('BBBoot.hide')
external void hideBootScreen();

/// Covers the page until the 3D world is ready or [hideBootScreen] is called.
@JS('BBBoot.show')
external void showBootScreen();

/// Starts the game again with the newest files.
@JS('location.reload')
external void reloadPage();
