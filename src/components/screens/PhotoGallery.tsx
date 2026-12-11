import React, { useState, useCallback, useMemo, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Pressable,
    Modal,
    useWindowDimensions,
    Image as RNImage,
} from 'react-native';
import { Image as ExpoImage } from 'expo-image';
import { images } from '@/hooks/useGalleryImages';
import { useConfigs } from '@/hooks/useConfigs';
import { useContentHeight, useIsExpanded } from '@/hooks/useIsExpanded';

// Grid layout: 4 photos per row. Shrunk shows 2 rows, expanded (full screen) shows 3.
const NUM_COLUMNS = 4;
const ROWS_SHRUNK = 2;
const ROWS_EXPANDED = 3;

// Space inside the content card used by things other than the photos:
// the card padding, the "Photo Gallery" title, the page buttons and the Expand bar.
const RESERVED_HEIGHT = 230;
const RESERVED_WIDTH = 60;

// What a screen reader says for a photo: its description from useGalleryImages.ts,
// or a numbered fallback when no description has been written yet.
const describe = (i: number) =>
    images[i].alt.trim() || `Gallery photo ${i + 1} of ${images.length}`;

export default function PhotoGallery() {
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
    // Index of the first photo on screen. Kept as a photo index (not a page number) so that
    // expanding or shrinking stays on the page with the same photos.
    const [firstIndex, setFirstIndex] = useState(0);
    const { width: W, height: H } = useWindowDimensions();
    const { SHRUNKEN, EXPANDED } = useConfigs();
    const isExpanded = useIsExpanded();
    const cardHeight = useContentHeight();
    const view = isExpanded ? EXPANDED : SHRUNKEN;
    const numColumns = NUM_COLUMNS;
    const numRows = isExpanded ? ROWS_EXPANDED : ROWS_SHRUNK;
    const pageSize = numColumns * numRows;
    const pageCount = Math.ceil(images.length / pageSize);
    const currentPage = Math.min(Math.floor(firstIndex / pageSize), pageCount - 1);
    const pageImages = images.slice(currentPage * pageSize, (currentPage + 1) * pageSize);

    const open = useCallback((i: number) => setSelectedIndex(i), []);
    const close = useCallback(() => setSelectedIndex(null), []);
    const prev = useCallback(() => {
        setSelectedIndex((cur) => (cur !== null ? (cur + images.length - 1) % images.length : cur));
    }, []);
    const next = useCallback(() => {
        setSelectedIndex((cur) => (cur !== null ? (cur + 1) % images.length : cur));
    }, []);

    const itemMargin = 8; // applied around each item
    const PHOTO_RATIO = 0.7; // height = width * 0.7
    // Size photos to fit the content card, so the bottom row and page buttons are never
    // hidden behind the Expand bar or the dock
    const gridWidth = W * view.VIEW_AREA_WIDTH - RESERVED_WIDTH;
    const gridHeight = cardHeight - RESERVED_HEIGHT;
    const ITEM_WIDTH = useMemo(() => {
        const fromWidth = gridWidth / numColumns - itemMargin * 2;
        const fromHeight = (gridHeight / numRows - itemMargin * 2) / PHOTO_RATIO;
        return Math.max(80, Math.floor(Math.min(fromWidth, fromHeight)));
    }, [gridWidth, gridHeight, numColumns, numRows]);
    const ITEM_HEIGHT = Math.round(ITEM_WIDTH * PHOTO_RATIO);

    const goToPage = useCallback(
        (page: number) => setFirstIndex(Math.min(Math.max(page, 0), pageCount - 1) * pageSize),
        [pageCount, pageSize]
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
        <View className="w-full">
            {/* Photo grid: sized to fit, so nothing is hidden */}
            <View
                className="flex-row flex-wrap self-center"
                style={{
                    width: (ITEM_WIDTH + itemMargin * 2) * numColumns,
                }}>
                {pageImages.map((item, index) => (
                    <Pressable
                        key={`gallery-img-${currentPage * pageSize + index}`}
                        onPress={() => open(currentPage * pageSize + index)}
                        accessibilityRole="imagebutton"
                        accessibilityLabel={describe(currentPage * pageSize + index)}
                        accessibilityHint="Opens the photo full screen"
                        style={{ margin: itemMargin }}>
                        <ExpoImage
                            source={item.source}
                            alt={describe(currentPage * pageSize + index)}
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
                ))}
            </View>

            {/* Page buttons: large touch targets, same blue as the dock icons */}
            <View className="flex-row items-center justify-center gap-8 pt-2 pb-2">
                <Pressable
                    onPress={() => goToPage(currentPage - 1)}
                    disabled={currentPage === 0}
                    accessibilityLabel="Previous page"
                    className="rounded-full bg-[#3fb3e2] dark:bg-[#1e3a8a] px-8 py-3"
                    style={{ opacity: currentPage === 0 ? 0.35 : 1 }}>
                    <Text className="text-white text-button font-bold">‹ Previous</Text>
                </Pressable>
                <Text className="text-black dark:text-white text-body">{`Page ${currentPage + 1} of ${pageCount}`}</Text>
                <Pressable
                    onPress={() => goToPage(currentPage + 1)}
                    disabled={currentPage >= pageCount - 1}
                    accessibilityLabel="Next page"
                    className="rounded-full bg-[#3fb3e2] dark:bg-[#1e3a8a] px-8 py-3"
                    style={{ opacity: currentPage >= pageCount - 1 ? 0.35 : 1 }}>
                    <Text className="text-white text-button font-bold">Next ›</Text>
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
                                    alt={describe(selectedIndex)}
                                    accessibilityLabel={describe(selectedIndex)}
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
