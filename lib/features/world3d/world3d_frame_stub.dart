import 'package:flutter/widgets.dart';

typedef World3DSend = void Function(String type, Map<String, Object?> data);

class World3DFrame extends StatelessWidget {
  const World3DFrame({super.key, required this.onMessage});

  final void Function(String type, Map<String, Object?> data, World3DSend reply)
      onMessage;

  @override
  Widget build(BuildContext context) => const SizedBox.shrink();
}
