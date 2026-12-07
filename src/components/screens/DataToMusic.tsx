import React from 'react';
import { View } from 'react-native';
import TakeItWithYou from '../TakeItWithYou';
import qrLinks from '@/hooks/constants/qrLinks.json';

export default function DataToMusic() {
    return (
        <View
            className="flex-row items-start justify-center gap-6 w-full"
            style={{ marginTop: 20 }}>
            <iframe
                src={qrLinks.dataToMusic}
                width="1500"
                height="800"
                style={{ border: 'none', borderRadius: 8 }}
                title="Sonification Interface"
            />
            <TakeItWithYou name="dataToMusic" />
        </View>
    );
}
