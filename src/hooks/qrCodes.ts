// Made by scripts/make-qr-codes.py from src/hooks/constants/qrLinks.json.
// Do not edit by hand: change qrLinks.json and run the script again.

export const qrCodes = {
    dataToMusic: require('@/assets/images/qr/dataToMusic.png'),
    jeopardy: require('@/assets/images/qr/jeopardy.png'),
    croninCruise: require('@/assets/images/qr/croninCruise.png'),
    splashyFish: require('@/assets/images/qr/splashyFish.png'),
    waterDataAlan: require('@/assets/images/qr/waterDataAlan.png'),
    weatherOdin: require('@/assets/images/qr/weatherOdin.png'),
    weatherNjord: require('@/assets/images/qr/weatherNjord.png'),
    weatherSkadi: require('@/assets/images/qr/weatherSkadi.png'),
};

export type QrName = keyof typeof qrCodes;
