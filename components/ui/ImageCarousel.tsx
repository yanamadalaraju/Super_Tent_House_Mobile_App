import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Dimensions,
  Animated,
} from 'react-native';
import { colors, borderRadius, spacing, fontSize } from '@/theme';

interface ImageCarouselProps {
  images: string[];
  showIndicator?: boolean;
  autoPlay?: boolean;
  height?: number;
  borderRadius?: number;
}

const { width } = Dimensions.get('window');

export function ImageCarousel({
  images,
  showIndicator = true,
  height = 200,
  borderRadius: radius = 0,
}: ImageCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const renderItem = ({ item }: { item: string }) => (
    <Image
      source={{ uri: item }}
      style={[
        styles.image,
        { width, height, borderRadius: radius },
      ]}
    />
  );

  const onMomentumScrollEnd = (event: any) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    setActiveIndex(index);
  };

  return (
    <View>
      <FlatList
        ref={flatListRef}
        data={images}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onMomentumScrollEnd}
      />
      {showIndicator && images.length > 1 && (
        <View style={styles.indicatorContainer}>
          <View style={styles.indicator}>
            <Text style={styles.indicatorText}>
              {activeIndex + 1} / {images.length}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}

const DOT_SIZE = 8;

interface DotIndicatorProps {
  total: number;
  activeIndex: number;
}

export function DotIndicator({ total, activeIndex }: DotIndicatorProps) {
  return (
    <View style={dotStyles.container}>
      {Array.from({ length: total }).map((_, index) => (
        <View
          key={index}
          style={[
            dotStyles.dot,
            index === activeIndex && dotStyles.activeDot,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    resizeMode: 'cover',
  },
  indicatorContainer: {
    position: 'absolute',
    bottom: 16,
    right: 16,
  },
  indicator: {
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
  },
  indicatorText: {
    color: colors.neutral[0],
    fontSize: fontSize.sm,
    fontWeight: '500',
  },
});

const dotStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
    backgroundColor: colors.neutral[300],
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: colors.primary[500],
    width: DOT_SIZE * 2,
  },
});
