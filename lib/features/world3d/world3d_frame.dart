// The 3D world needs a browser; other platforms keep the illustrated map.
export 'world3d_frame_stub.dart'
    if (dart.library.js_interop) 'world3d_frame_web.dart';
