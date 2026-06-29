import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Heart, Star, MapPin } from 'lucide-react-native';
import { Package } from '@/types';
import { colors, borderRadius, shadows, spacing } from '@/theme';
import { useWishlistStore } from '@/store';

interface PackageCardProps {
  pkg: Package;
  onPress: () => void;
  variant?: 'default' | 'compact' | 'horizontal';
  style?: ViewStyle;
}

export function PackageCard({ pkg, onPress, variant = 'default', style }: PackageCardProps) {
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlistStore();
  const isWishlisted = isInWishlist(pkg.id);

  const handleWishlistToggle = () => {
    if (isWishlisted) {
      removeFromWishlist(pkg.id);
    } else {
      addToWishlist(pkg);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  if (variant === 'horizontal') {
    return (
      <TouchableOpacity
        style={[styles.horizontalCard, shadows.md, style]}
        onPress={onPress}
        activeOpacity={0.9}
      >
        <View style={styles.horizontalImageContainer}>
          <Image source={{ uri: pkg.images[0] }} style={styles.horizontalImage} />
          {pkg.discount > 0 && (
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>{pkg.discount}% OFF</Text>
            </View>
          )}
        </View>
        <View style={styles.horizontalContent}>
          <Text style={styles.categoryLabel}>{pkg.category}</Text>
          <Text style={styles.title} numberOfLines={2}>
            {pkg.title}
          </Text>
          <View style={styles.ratingRow}>
            <Star size={14} color={colors.warning[400]} fill={colors.warning[400]} />
            <Text style={styles.rating}>{pkg.rating}</Text>
            <Text style={styles.reviewCount}>({pkg.reviewCount})</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.price}>{formatPrice(pkg.price)}</Text>
            {pkg.originalPrice > pkg.price && (
              <Text style={styles.originalPrice}>{formatPrice(pkg.originalPrice)}</Text>
            )}
          </View>
        </View>
        <TouchableOpacity style={styles.wishlistBtn} onPress={handleWishlistToggle}>
          <Heart
            size={20}
            color={isWishlisted ? colors.error[500] : colors.neutral[400]}
            fill={isWishlisted ? colors.error[500] : 'transparent'}
          />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  }

  if (variant === 'compact') {
    return (
      <TouchableOpacity
        style={[styles.compactCard, shadows.sm, style]}
        onPress={onPress}
        activeOpacity={0.9}
      >
        <Image source={{ uri: pkg.images[0] }} style={styles.compactImage} />
        <View style={styles.compactContent}>
          <Text style={styles.compactTitle} numberOfLines={1}>
            {pkg.title}
          </Text>
          <Text style={styles.compactPrice}>{formatPrice(pkg.price)}</Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={[styles.card, shadows.md, style]}
      onPress={onPress}
      activeOpacity={0.9}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: pkg.images[0] }} style={styles.image} />
        <TouchableOpacity style={styles.wishlistBtn} onPress={handleWishlistToggle}>
          <Heart
            size={20}
            color={isWishlisted ? colors.error[500] : colors.neutral[0]}
            fill={isWishlisted ? colors.error[500] : 'transparent'}
          />
        </TouchableOpacity>
        {pkg.discount > 0 && (
          <LinearGradient
            colors={[colors.error[500], colors.error[600]]}
            style={styles.discountBadge}
          >
            <Text style={styles.discountText}>{pkg.discount}% OFF</Text>
          </LinearGradient>
        )}
        {pkg.trending && (
          <View style={styles.trendingBadge}>
            <Text style={styles.trendingText}>Trending</Text>
          </View>
        )}
      </View>
      <View style={styles.content}>
        <Text style={styles.categoryLabel}>{pkg.category}</Text>
        <Text style={styles.title} numberOfLines={2}>
          {pkg.title}
        </Text>
        <View style={styles.row}>
          <View style={styles.ratingRow}>
            <Star size={14} color={colors.warning[400]} fill={colors.warning[400]} />
            <Text style={styles.rating}>{pkg.rating}</Text>
            <Text style={styles.reviewCount}>({pkg.reviewCount})</Text>
          </View>
          <View style={styles.guestRow}>
            <MapPin size={12} color={colors.neutral[400]} />
            <Text style={styles.guestText}>{pkg.guestLimit} guests</Text>
          </View>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.price}>{formatPrice(pkg.price)}</Text>
          {pkg.originalPrice > pkg.price && (
            <Text style={styles.originalPrice}>{formatPrice(pkg.originalPrice)}</Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.neutral[0],
    borderRadius: borderRadius.lg,
    width: 200,
    marginHorizontal: spacing.sm,
  },
  imageContainer: {
    position: 'relative',
    borderTopLeftRadius: borderRadius.lg,
    borderTopRightRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 140,
    resizeMode: 'cover',
  },
  wishlistBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: borderRadius.full,
    padding: 6,
  },
  discountBadge: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: borderRadius.sm,
  },
  discountText: {
    color: colors.neutral[0],
    fontSize: 10,
    fontWeight: '700',
  },
  trendingBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: colors.primary[500],
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: borderRadius.sm,
  },
  trendingText: {
    color: colors.neutral[0],
    fontSize: 10,
    fontWeight: '600',
  },
  content: {
    padding: spacing.sm,
  },
  categoryLabel: {
    fontSize: 10,
    color: colors.primary[500],
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.neutral[800],
    marginTop: 4,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.neutral[700],
    marginLeft: 4,
  },
  reviewCount: {
    fontSize: 10,
    color: colors.neutral[400],
    marginLeft: 2,
  },
  guestRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  guestText: {
    fontSize: 10,
    color: colors.neutral[400],
    marginLeft: 2,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.neutral[900],
  },
  originalPrice: {
    fontSize: 12,
    color: colors.neutral[400],
    textDecorationLine: 'line-through',
    marginLeft: 6,
  },
  // Horizontal card styles
  horizontalCard: {
    backgroundColor: colors.neutral[0],
    borderRadius: borderRadius.lg,
    flexDirection: 'row',
    padding: spacing.sm,
    marginHorizontal: spacing.md,
    marginVertical: spacing.sm,
  },
  horizontalImageContainer: {
    position: 'relative',
    borderRadius: borderRadius.md,
    overflow: 'hidden',
  },
  horizontalImage: {
    width: 100,
    height: 100,
    borderRadius: borderRadius.md,
  },
  horizontalContent: {
    flex: 1,
    marginLeft: spacing.md,
    justifyContent: 'center',
  },
  // Compact card styles
  compactCard: {
    backgroundColor: colors.neutral[0],
    borderRadius: borderRadius.md,
    width: 140,
    marginHorizontal: spacing.sm,
    overflow: 'hidden',
  },
  compactImage: {
    width: '100%',
    height: 100,
    resizeMode: 'cover',
  },
  compactContent: {
    padding: spacing.sm,
  },
  compactTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.neutral[800],
  },
  compactPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary[500],
    marginTop: 4,
  },
});
