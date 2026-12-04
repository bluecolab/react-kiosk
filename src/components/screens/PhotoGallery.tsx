import React, { useState, useCallback, useMemo, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Pressable,
    Modal,
    Dimensions,
    FlatList,
    Image as RNImage,
} from 'react-native';
import { Image as ExpoImage } from 'expo-image';
import { images } from '@/hooks/useGalleryImages';

export default function PhotoGallery() {
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
    const [currentPage, setCurrentPage] = useState(0);
    const { width: W, height: H } = Dimensions.get('window');
    const pageSize = 6;
    const pageCount = Math.ceil(images.length / pageSize);
    const pageImages = images.slice(currentPage * pageSize, (currentPage + 1) * pageSize);

    const open = useCallback((i: number) => setSelectedIndex(i), []);
    const close = useCallback(() => setSelectedIndex(null), []);
    const prev = useCallback(() => {
        setSelectedIndex((cur) => (cur !== null ? (cur + images.length - 1) % images.length : cur));
    }, []);
    const next = useCallback(() => {
        setSelectedIndex((cur) => (cur !== null ? (cur + 1) % images.length : cur));
    }, []);

    // Grid sizing and spacing (responsive)
    const numColumns = 3;
    const containerPadding = 20; // same as contentContainerStyle
    const itemMargin = 8; // applied around each item
    const ITEM_WIDTH = useMemo(() => {
        const totalMargins = itemMargin * 2 * numColumns;
        const available = W - containerPadding * 2 - totalMargins;
        return Math.floor(available / numColumns);
    }, [W]);
    const ITEM_HEIGHT = Math.round(ITEM_WIDTH * 0.7);

    const keyExtractor = useCallback(
        (item: any, i: number) =>
            item?.source?.uri ? String(item.source.uri) : `gallery-img-${i}`,
        []
    );

    const renderItem = useCallback(
        ({ item, index }: { item: any; index: number }) => {
            return (
                <Pressable
                    onPress={() => open(currentPage * pageSize + index)}
                    style={{ margin: itemMargin }}>
                    <ExpoImage
                        source={item.source}
                        style={{
                            width: ITEM_WIDTH,
                            height: ITEM_HEIGHT,
                            borderRadius: 12,
                            borderWidth: 1,
                            borderColor: '#ccc',
                        }}
                        contentFit="cover"
                        transition={200}
                        priority="normal"
                    />
                </Pressable>
            );
        },
        [ITEM_WIDTH, ITEM_HEIGHT, currentPage, open, pageSize]
    );

    const getItemLayout = useCallback(
        (_: any, index: number) => {
            const row = Math.floor(index / numColumns);
            const length = ITEM_HEIGHT + itemMargin * 2;
            return { length, offset: length * row, index };
        },
        [ITEM_HEIGHT, itemMargin]
    );

    // Prefetch a small batch of image URIs into OS cache to smooth scrolling
    useEffect(() => {
        const uris = images
            .map((it: any) => it?.source?.uri)
            .filter(Boolean)
            .slice(0, 20) as string[];

        uris.forEach((u) => {
            try {
                RNImage.prefetch(u);
            } catch (e) {
                console.error(e);
                // ignore prefetch errors
            }
        });
    }, []);

    return (
        <View className="flex-1">
            <FlatList
                data={pageImages}
                keyExtractor={keyExtractor}
                numColumns={numColumns}
                contentContainerStyle={{ padding: containerPadding, alignItems: 'center' }}
                renderItem={renderItem}
                initialNumToRender={pageSize}
                maxToRenderPerBatch={pageSize}
                windowSize={5}
                removeClippedSubviews
                getItemLayout={getItemLayout}
                showsVerticalScrollIndicator={false}
            />

            <View className="flex-row items-center justify-center gap-6 pb-4">
                <Pressable
                    onPress={() => setCurrentPage((page) => page - 1)}
                    disabled={currentPage === 0}
                    className="rounded-md bg-gray-200 px-4 py-2"
                    style={{ opacity: currentPage === 0 ? 0.45 : 1 }}>
                    <Text>Previous</Text>
                </Pressable>
                <Text>{`Page ${currentPage + 1} of ${pageCount}`}</Text>
                <Pressable
                    onPress={() => setCurrentPage((page) => page + 1)}
                    disabled={currentPage >= pageCount - 1}
                    className="rounded-md bg-gray-200 px-4 py-2"
                    style={{ opacity: currentPage >= pageCount - 1 ? 0.45 : 1 }}>
                    <Text>Next</Text>
                </Pressable>
            </View>

            {/* Lightbox Modal */}
            <Modal visible={selectedIndex !== null} transparent onRequestClose={close}>
                <View
                    className="flex-1 justify-center items-center"
                    style={{ backgroundColor: 'rgba(0,0,0,0.85)' }}>
                    {/* Tapping anywhere outside the arrows closes the viewer. */}
                    <Pressable
                        style={StyleSheet.absoluteFill}
                        onPress={close}
                        accessibilityLabel="Close photo"
                    />

                    <View className="flex-row items-center">
                        <Pressable
                            onPress={prev}
                            className="px-6 py-10"
                            accessibilityLabel="Previous photo">
                            <Text className="text-white text-6xl font-bold">‹</Text>
                        </Pressable>

                        {selectedIndex !== null && (
                            <Pressable onPress={close} accessibilityLabel="Close photo">
                                <ExpoImage
                                    source={images[selectedIndex].source}
                                    accessibilityLabel={images[selectedIndex].alt}
                                    style={{ borderRadius: 10, width: W * 0.8, height: H * 0.8 }}
                                    contentFit="contain"
                                    transition={200}
                                    priority="high"
                                />
                            </Pressable>
                        )}

                        <Pressable
                            onPress={next}
                            className="px-6 py-10"
                            accessibilityLabel="Next photo">
                            <Text className="text-white text-6xl font-bold">›</Text>
                        </Pressable>
                    </View>

                    {/* Big close button for the touchscreen */}
                    <Pressable
                        onPress={close}
                        accessibilityLabel="Close photo"
                        className="absolute top-6 right-6 rounded-full items-center justify-center"
                        style={{ width: 72, height: 72, backgroundColor: 'rgba(255,255,255,0.2)' }}>
                        <Text className="text-white text-4xl font-bold">✕</Text>
                    </Pressable>
                </View>
            </Modal>
        </View>
    );
}
