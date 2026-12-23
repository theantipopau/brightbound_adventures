import 'package:flutter/material.dart';
import 'package:brightbound_adventures/ui/widgets/extruded_card.dart';

/// Helper to determine screen breakpoints
class ScreenBreakpoints {
  static const double mobile = 600;
  static const double tablet = 900;
  static const double desktop = 1200;
  static const double largeDesktop = 1920;

  static bool isMobile(BuildContext context) {
    return MediaQuery.of(context).size.width < mobile;
  }

  static bool isTablet(BuildContext context) {
    final width = MediaQuery.of(context).size.width;
    return width >= mobile && width < desktop;
  }

  static bool isDesktop(BuildContext context) {
    return MediaQuery.of(context).size.width >= desktop;
  }

  static bool isLargeDesktop(BuildContext context) {
    return MediaQuery.of(context).size.width >= largeDesktop;
  }

  static bool isWideScreen(BuildContext context) {
    return MediaQuery.of(context).size.width >= tablet;
  }

  static double getHorizontalPadding(BuildContext context) {
    final width = MediaQuery.of(context).size.width;
    if (width >= largeDesktop) return 120;
    if (width >= desktop) return 80;
    if (width >= tablet) return 40;
    return 20;
  }

  static double getMaxContentWidth(BuildContext context) {
    if (isLargeDesktop(context)) return 1400;
    if (isDesktop(context)) return 1200;
    return double.infinity;
  }

  /// Get vertical spacing based on screen size
  static double getVerticalSpacing(BuildContext context) {
    final width = MediaQuery.of(context).size.width;
    if (width >= largeDesktop) return 32;
    if (width >= desktop) return 24;
    if (width >= tablet) return 20;
    return 16;
  }

  /// Get responsive button height
  static double getButtonHeight(BuildContext context) {
    return isDesktop(context) ? 56 : 48;
  }

  /// Get responsive font scale
  static double getFontScale(BuildContext context) {
    if (isLargeDesktop(context)) return 1.2;
    if (isDesktop(context)) return 1.1;
    if (isTablet(context)) return 1.0;
    return 0.95;
  }
}

/// Responsive quiz layout widget
class ResponsiveQuizLayout extends StatelessWidget {
  final Widget questionCard;
  final Widget optionsArea;
  final Widget? feedbackWidget;
  final Widget? scoreCard;
  final double maxWidth;
  final bool scrollOnNarrowScreens;

  const ResponsiveQuizLayout({
    super.key,
    required this.questionCard,
    required this.optionsArea,
    this.feedbackWidget,
    this.scoreCard,
    this.maxWidth = 1400,
    this.scrollOnNarrowScreens = true,
  });

  @override
  Widget build(BuildContext context) {
    final padding = ScreenBreakpoints.getHorizontalPadding(context);
    final vSpacing = ScreenBreakpoints.getVerticalSpacing(context);

    return LayoutBuilder(
      builder: (context, constraints) {
        final isWide = constraints.maxWidth >= ScreenBreakpoints.tablet &&
            constraints.maxHeight >= 520;

        return Center(
          child: Container(
            constraints: BoxConstraints(maxWidth: maxWidth),
            padding:
                EdgeInsets.symmetric(horizontal: padding, vertical: vSpacing),
            child: isWide
                ? _buildSideBySideLayout(vSpacing)
                : _buildStackedLayout(vSpacing),
          ),
        );
      },
    );
  }

  Widget _scrollColumn(List<Widget> children) {
    return SingleChildScrollView(
      physics: const BouncingScrollPhysics(),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: children,
      ),
    );
  }

  Widget _buildSideBySideLayout(double spacing) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // Left column: Question + Score (40% width)
        Expanded(
          flex: 4,
          child: _scrollColumn(
            [
              if (scoreCard != null) ...[
                scoreCard!,
                SizedBox(height: spacing),
              ],
              questionCard,
              if (feedbackWidget != null) ...[
                SizedBox(height: spacing),
                PunchIn(child: feedbackWidget!),
              ],
            ],
          ),
        ),
        SizedBox(width: spacing + 8),
        // Right column: Options (60% width)
        Expanded(
          flex: 6,
          child: SingleChildScrollView(
            physics: const BouncingScrollPhysics(),
            child: optionsArea,
          ),
        ),
      ],
    );
  }

  Widget _buildStackedLayout(double spacing) {
    final content = Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        if (scoreCard != null) ...[
          scoreCard!,
          SizedBox(height: spacing),
        ],
        questionCard,
        SizedBox(height: spacing),
        optionsArea,
        if (feedbackWidget != null) ...[
          SizedBox(height: spacing),
          PunchIn(child: feedbackWidget!),
        ],
      ],
    );

    if (!scrollOnNarrowScreens) {
      return content;
    }

    return SingleChildScrollView(
      physics: const BouncingScrollPhysics(),
      child: content,
    );
  }
}
