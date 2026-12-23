import 'dart:convert';
import 'dart:js_interop';

import 'package:flutter/widgets.dart';
import 'package:web/web.dart' as web;

typedef World3DSend = void Function(String type, Map<String, Object?> data);

/// Hosts `web/world3d/index.html` and relays its messages.
///
/// The browser reloads the frame whenever Flutter takes it off screen, so
/// "ready" can arrive many times; each one expects a fresh "init" reply.
class World3DFrame extends StatefulWidget {
  const World3DFrame({super.key, required this.onMessage});

  final void Function(String type, Map<String, Object?> data, World3DSend reply)
      onMessage;

  @override
  State<World3DFrame> createState() => _World3DFrameState();
}

class _World3DFrameState extends State<World3DFrame> {
  web.HTMLIFrameElement? _frame;
  late final JSFunction _listener = _onMessage.toJS;

  @override
  void initState() {
    super.initState();
    web.window.addEventListener('message', _listener);
  }

  @override
  void dispose() {
    web.window.removeEventListener('message', _listener);
    super.dispose();
  }

  /// Tickers stop while another screen covers this one, so the world does too.
  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    _send('awake', {'on': TickerMode.valuesOf(context).enabled});
    _blockTaps();
  }

  /// Without this the frame takes taps meant for a dialog on top of it.
  void _blockTaps() {
    // Asked before the frame exists too, or later changes are never heard.
    final onTop = ModalRoute.isCurrentOf(context) ?? true;
    _frame?.style.pointerEvents = onTop ? 'auto' : 'none';
  }

  void _onMessage(web.MessageEvent event) {
    if (event.origin != web.window.location.origin ||
        event.source != _frame?.contentWindow) {
      return;
    }
    final data = event.data.dartify();
    if (data is! Map || data['bb'] is! String) return;
    widget.onMessage(
      data['bb'] as String,
      {for (final e in data.entries) '${e.key}': e.value},
      _send,
    );
  }

  void _send(String type, Map<String, Object?> data) {
    // A JSON round trip turns nested Dart lists and maps into plain JS ones.
    _frame?.contentWindow?.postMessage(
      _parse(jsonEncode({'bb': type, ...data}).toJS),
      web.window.location.origin.toJS,
    );
  }

  @override
  Widget build(BuildContext context) => HtmlElementView.fromTagName(
        tagName: 'iframe',
        onElementCreated: (element) {
          _frame = (element as web.HTMLIFrameElement)
            ..src = 'world3d/index.html'
            ..title = 'BrightBound 3D world'
            ..allow = 'autoplay'
            ..style.border = '0'
            ..style.width = '100%'
            ..style.height = '100%';
        },
      );
}

@JS('JSON.parse')
external JSAny? _parse(JSString text);
