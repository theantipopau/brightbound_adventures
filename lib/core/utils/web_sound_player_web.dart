import 'dart:js_interop';

@JS('BBSounds.play')
external void _playWebSound(JSString type);

/// Calls window.BBSounds.play(type) in the browser via dart:js_interop.
void playWebSound(String type) {
  try {
    _playWebSound(type.toJS);
  } catch (_) {
    // Silently ignore – audio is non-critical
  }
}

@JS('BBSounds.music')
external void _playWebMusic(JSString url, JSNumber volume);

/// Fades to the piece at [url] and loops it, or fades out when it is null.
void playWebMusic(String? url, double volume) {
  try {
    _playWebMusic((url ?? '').toJS, volume.toJS);
  } catch (_) {
    // Silently ignore – audio is non-critical
  }
}
