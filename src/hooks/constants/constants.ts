export const constants = {
    MAX_IDLE_TIME: 300000, //  300000 = 5 minutes 4000 = 4 seconds (for testing)
    // Live readings for the Choate Pond screen: a copy of the Blue CoLab API data that
    // .github/workflows/pond_live_data.yml refreshes every 15 minutes
    POND_LIVE_DATA_URL: 'https://raw.githubusercontent.com/bluecolab/react-kiosk/pond-data',
    SHRUNKEN: {
        VIEW_AREA_HEIGHT: 0.78,
        VIEW_AREA_WIDTH: 0.98,
        VIEW_AREA_BORDER_RADIUS: 15,
        VIEW_AREA_MARGIN_TOP: 10,
        VIEW_AREA_COLOR: '#efefefdd',
        VIEW_AREA_COLOR_DARK: '#1c1c1edd',
    },
    EXPANDED: {
        VIEW_AREA_HEIGHT: 1.0,
        VIEW_AREA_WIDTH: 1.0,
        VIEW_AREA_BORDER_RADIUS: 0,
        VIEW_AREA_MARGIN_TOP: 0,
        VIEW_AREA_COLOR: '#efefefff',
        VIEW_AREA_COLOR_DARK: '#1c1c1eff',
    },
};
