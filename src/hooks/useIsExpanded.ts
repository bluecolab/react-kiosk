import { createContext, useContext } from 'react';

// Tells a screen whether the content area is expanded (full screen) or shrunk (dock showing).
// ScreensWrapper provides the value; screens read it with useIsExpanded().
export const ExpandedContext = createContext(false);

export const useIsExpanded = () => useContext(ExpandedContext);

// The height of the content card right now, in pixels. ScreensWrapper provides it;
// screens that size themselves to the card read it with useContentHeight().
export const ContentHeightContext = createContext(0);

export const useContentHeight = () => useContext(ContentHeightContext);

/**
 * Height of the content card when the dock is showing. Normally a fixed share of the screen
 * (SHRUNKEN.VIEW_AREA_HEIGHT), but never so tall that the dock covers its bottom edge,
 * which happens in shorter windows.
 */
export function getShrunkenHeight(
    windowWidth: number,
    windowHeight: number,
    widgetCount: number,
    shareOfScreen: number,
    marginTop: number
) {
    // Same icon size the dock uses (see Dock.tsx)
    const iconSize = Math.min(windowHeight * 0.14, (windowWidth / widgetCount) * 0.8);
    // Space the dock takes up from the bottom of the screen, with the selected icon raised
    const dockHeight = iconSize * 1.6 + 38;
    return Math.min(windowHeight * shareOfScreen, windowHeight - dockHeight - marginTop);
}
