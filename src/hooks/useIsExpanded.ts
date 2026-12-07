import { createContext, useContext } from 'react';

// Tells a screen whether the content area is expanded (full screen) or shrunk (dock showing).
// ScreensWrapper provides the value; screens read it with useIsExpanded().
export const ExpandedContext = createContext(false);

export const useIsExpanded = () => useContext(ExpandedContext);
