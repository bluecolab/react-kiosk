import { Pressable, Text } from 'react-native';

interface ExpandButtonProps {
    isExpanded: boolean;
    onPress: () => void;
}

export default function ExpandButton({ isExpanded, onPress }: ExpandButtonProps) {
    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={isExpanded ? 'Shrink screen' : 'Expand screen'}
            hitSlop={12}
            className="px-6 py-1 rounded-full">
            <Text className="text-black dark:text-white text-center text-body">
                {isExpanded ? '△ Shrink △' : '▽ Expand ▽'}
            </Text>
        </Pressable>
    );
}
