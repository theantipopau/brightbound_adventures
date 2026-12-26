typedef OfflineState = ({bool whole, int mb});

bool get canKeepOffline => false;

Future<OfflineState> offlineState() async => (whole: false, mb: 0);
Future<OfflineState> keepOffline(void Function(double part) tell) =>
    offlineState();
Future<OfflineState> dropOffline() => offlineState();

/// 'done', 'ask', 'share' or 'menu'; see web/offline.js.
String homeScreen() => 'done';
void addToHomeScreen() {}
