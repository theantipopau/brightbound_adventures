import 'dart:convert';
import 'dart:js_interop';

typedef OfflineState = ({bool whole, int mb});

@JS('BBOffline.can')
external bool _can();
@JS('BBOffline.state')
external JSPromise<JSString> _state();
@JS('BBOffline.keep')
external JSPromise<JSString> _keep(JSFunction tell);
@JS('BBOffline.drop')
external JSPromise<JSString> _drop();

/// How this device puts the game on its home screen: 'done', 'ask', 'share'
/// or 'menu'.
@JS('BBOffline.home')
external String _home();
String homeScreen() => _home();
@JS('BBOffline.install')
external void addToHomeScreen();

bool get canKeepOffline {
  try {
    return _can();
  } catch (_) {
    return false;
  }
}

Future<OfflineState> _read(JSPromise<JSString> answer) async {
  final d = jsonDecode((await answer.toDart).toDart) as Map<String, dynamic>;
  return (whole: d['whole'] == true, mb: (d['mb'] as num?)?.toInt() ?? 0);
}

Future<OfflineState> offlineState() => _read(_state());

/// Downloads the whole game. [tell] hears how far it is, from 0 to 1.
Future<OfflineState> keepOffline(void Function(double part) tell) =>
    _read(_keep(((JSNumber n) => tell(n.toDartDouble)).toJS));
Future<OfflineState> dropOffline() => _read(_drop());
