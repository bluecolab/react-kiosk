import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View, Text, Pressable } from 'react-native';
import TakeItWithYou from '../TakeItWithYou';
import qrLinks from '@/hooks/constants/qrLinks.json';
import type { QrName } from '@/hooks/qrCodes';

export default function PondWaterData() {
    const { t } = useTranslation();

    const weather_sensors = [
        {
            label: 'Odin',
            URL: qrLinks.weatherOdin,
            qr: 'weatherOdin' as QrName,
        },
        {
            label: 'Njord Purple Air',
            URL: qrLinks.weatherNjord,
            qr: 'weatherNjord' as QrName,
        },

        {
            label: 'Skadi Purple Air',
            URL: qrLinks.weatherSkadi,
            qr: 'weatherSkadi' as QrName,
        },
    ];
    const [state, setState] = useState<any>(weather_sensors[0]); // default to Odin sensor

    return (
        <View>
            <View className="flex-row flex-wrap justify-center my-2">
                {weather_sensors.map((item, index) => (
                    <Pressable
                        key={index}
                        className={`px-3 py-2 rounded-md m-1 ${state.label === item.label ? 'bg-blue-400' : 'bg-gray-300 dark:bg-gray-600'}`}
                        onPress={() => setState(item)}>
                        <Text className="text-button font-bold text-black dark:text-white">
                            {t(item.label)}
                        </Text>
                    </Pressable>
                ))}
            </View>

            {/* Content container */}
            <View className="bg-white dark:bg-gray-800 rounded-xl flex-row p-4 items-start shadow w-full gap-6">
                {typeof state.URL === 'string' ? (
                    <iframe
                        src={state.URL}
                        width="1500"
                        height="800"
                        style={{
                            border: 'none',
                            borderRadius: 8,
                        }}
                    />
                ) : (
                    state.content
                )}
                {state.qr && <TakeItWithYou name={state.qr} />}
            </View>
        </View>
    );
}
