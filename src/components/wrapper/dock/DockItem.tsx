import { Widget } from '@/hooks/useWidgets';
import { useEffect } from 'react';
import { Platform, Pressable, Text, View } from 'react-native';
import { useColorScheme } from 'nativewind';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    withTiming,
} from 'react-native-reanimated';

interface DockItemProps {
    item: Widget;
    index: number;
    setIndex: (index: number) => void;
    itemSize: number;
    animationValue: number; // plain number
    labelFontSize: number; // same for every label, worked out in Dock.tsx so the longest name fits
    showLabel: boolean; // false when only the selected app's name is shown (names don't fit)
    labelWidth: number; // the icon's whole slot, or 3 slots when it's the only name showing
}

export function DockItem({
    item,
    index,
    setIndex,
    itemSize,
    animationValue,
    labelFontSize,
    showLabel,
    labelWidth,
}: DockItemProps) {
    const animatedSize = useSharedValue(animationValue);
    const { colorScheme } = useColorScheme();
    const iconSource = colorScheme === 'dark' && item.darkImage ? item.darkImage : item.image;
    const title = item.title.trim().replace(/\s+/g, ' ');

    useEffect(() => {
        animatedSize.value = withSpring(animationValue, { damping: 30, stiffness: 180 });
    }, [animatedSize, animationValue]);

    const sizeStyle = useAnimatedStyle(() => {
        const size = itemSize * (1 + 0.25 * animatedSize.value);
        return {
            width: size,
            height: size,
        };
    });

    // Glow opacity: 1 if animatedSize.value is close to 1, else 0 (with smooth fade)
    const glowStyle = useAnimatedStyle(() => {
        // You can adjust the threshold (0.99) as needed
        const shouldGlow = animatedSize.value > 0.9;
        return {
            opacity: withTiming(shouldGlow ? 1 : 0, { duration: 180 }),
            position: 'absolute',
            left: 0,
            top: 0,
            right: 0,
            bottom: 0,
            borderRadius: 20,
            shadowColor: '#fff',
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 1,
            shadowRadius: 10,
            zIndex: 2,
            // Web glow
            ...Platform.select({
                web: {
                    boxShadow: '0 0 5px 8px #ffffff8d',
                },
            }),
        };
    });

    return (
        <Pressable
            onPress={() => {
                if (item.onPress) {
                    try {
                        item.onPress();
                    } catch {
                        // swallow: fallback to selecting index
                        setIndex(index);
                    }
                } else {
                    setIndex(index);
                }
            }}>
            <Animated.View
                style={[
                    {
                        marginHorizontal: 7,
                        marginBottom: 30,
                        alignSelf: 'flex-end',
                        position: 'relative',
                    },
                    sizeStyle,
                ]}>
                <Animated.View
                    style={{
                        width: '100%',
                        height: '100%',
                        borderRadius: 30,
                        // Shadow props for iOS and elevation for Android
                        shadowColor: '#232323ff',
                        shadowOffset: { width: 0, height: 5 },
                        shadowOpacity: 0.8,
                        shadowRadius: 7,
                        elevation: 10, // for Android
                        overflow: Platform.OS === 'android' ? 'hidden' : 'visible',
                    }}>
                    <Animated.Image
                        source={iconSource}
                        style={{
                            width: '100%',
                            height: '100%',
                        }}
                        resizeMode="contain"
                    />
                    <Animated.View
                        style={{
                            pointerEvents: 'none',
                            ...glowStyle,
                        }}
                    />
                </Animated.View>
                {/* One line, centered under the icon. The row is centered on the icon, so a
                    label wider than the icon spreads evenly under its neighbors. */}
                {showLabel && (
                    <View
                        style={{
                            position: 'absolute',
                            left: 0,
                            right: 0,
                            bottom: -labelFontSize * 1.6,
                            alignItems: 'center',
                            pointerEvents: 'none',
                        }}>
                        <Text
                            numberOfLines={1}
                            className="text-white font-bold text-center z-1"
                            style={{
                                width: labelWidth,
                                maxWidth: labelWidth, // React Native Web caps one-line text at the icon's width otherwise
                                fontSize: labelFontSize,
                                lineHeight: labelFontSize * 1.3,
                                textShadowColor: 'rgba(0,0,0,0.75)',
                                textShadowOffset: { width: 0, height: 1 },
                                textShadowRadius: 2,
                            }}>
                            {title}
                        </Text>
                    </View>
                )}
            </Animated.View>
        </Pressable>
    );
}
