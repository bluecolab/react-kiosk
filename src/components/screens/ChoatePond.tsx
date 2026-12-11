import { View, useWindowDimensions } from 'react-native';
import { useConfigs } from '@/hooks/useConfigs';
import { useContentHeight, useIsExpanded } from '@/hooks/useIsExpanded';
import PondApp from '../pond/PondApp';

// Space inside the content card used by things other than the pond:
// the card padding, the screen title and the Expand button
const RESERVED_HEIGHT = 150;
const RESERVED_WIDTH = 50;

// "The Pond Wakes Up": a live, animated picture of Choate Pond driven by real sensor data.
// Built by Zoheb Khan for the Pace Coding Club hackathon (fall 2026). See src/components/pond/README.md.
export default function ChoatePond() {
    const { width: W } = useWindowDimensions();
    const { SHRUNKEN, EXPANDED } = useConfigs();
    const view = useIsExpanded() ? EXPANDED : SHRUNKEN;
    const cardHeight = useContentHeight();

    return (
        <View
            style={{
                width: W * view.VIEW_AREA_WIDTH - RESERVED_WIDTH,
                height: Math.max(300, cardHeight - RESERVED_HEIGHT),
            }}>
            <PondApp />
        </View>
    );
}
