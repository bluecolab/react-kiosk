import { View, Text, Image } from 'react-native';
import { useTranslation } from 'react-i18next';
import { qrCodes, QrName } from '@/hooks/qrCodes';

interface TakeItWithYouProps {
    // Which link to show, from src/hooks/constants/qrLinks.json
    name: QrName;
    // Width of the QR code in pixels
    size?: number;
}

// A QR code visitors can scan to open what's on screen on their own phone.
export default function TakeItWithYou({ name, size = 170 }: TakeItWithYouProps) {
    const { t } = useTranslation();

    return (
        <View
            className="items-center rounded-2xl bg-white dark:bg-gray-700 p-3 shadow"
            style={{ width: size + 40 }}>
            <Text className="text-body font-bold text-center text-[#1E3A8A] dark:text-white mb-2">
                {t('qr.title')}
            </Text>
            <View className="bg-white rounded-lg p-1">
                <Image
                    source={qrCodes[name]}
                    style={{ width: size, height: size }}
                    accessibilityLabel={t('qr.scan')}
                />
            </View>
            <Text className="text-body text-center text-black dark:text-white mt-2">
                {t('qr.scan')}
            </Text>
        </View>
    );
}
