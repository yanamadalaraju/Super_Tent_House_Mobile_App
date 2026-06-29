import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Category } from '@/types';
import { colors, borderRadius, shadows, spacing } from '@/theme';

interface CategoryCardProps {
  category: Category;
  onPress: () => void;
  variant?: 'default' | 'compact';
  style?: ViewStyle;
}

export function CategoryCard({ category, onPress, variant = 'default', style }: CategoryCardProps) {
  if (variant === 'compact') {
    return (
      <TouchableOpacity
        style={[styles.compactCard, shadows.sm, style]}
        onPress={onPress}
        activeOpacity={0.8}
      >
        <View style={styles.compactIconContainer}>
          <Image source={{ uri: category.image }} style={styles.compactImage} />
        </View>
        <Text style={styles.compactName} numberOfLines={1}>
          {category.name}
        </Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={[styles.card, shadows.md, style]}
      onPress={onPress}
      activeOpacity={0.9}
    >
      <Image source={{ uri: category.image }} style={styles.image} />
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.8)']}
        style={styles.overlay}
      >
        <Text style={styles.name}>{category.name}</Text>
        <Text style={styles.count}>{category.packageCount} packages</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 160,
    height: 120,
    marginHorizontal: spacing.sm,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.sm,
    paddingTop: 40,
  },
  name: {
    color: colors.neutral[0],
    fontSize: 14,
    fontWeight: '600',
  },
  count: {
    color: colors.neutral[200],
    fontSize: 10,
    marginTop: 2,
  },
  // Compact styles
  compactCard: {
    alignItems: 'center',
    marginHorizontal: spacing.sm,
  },
  compactIconContainer: {
    width: 60,
    height: 60,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
    backgroundColor: colors.neutral[100],
  },
  compactImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  compactName: {
    fontSize: 11,
    fontWeight: '500',
    color: colors.neutral[700],
    marginTop: spacing.xs,
    textAlign: 'center',
    maxWidth: 70,
  },
});
