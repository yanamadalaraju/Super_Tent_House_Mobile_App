import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Package, Calendar, Heart, Bell, Search } from 'lucide-react-native';
import { Button } from './Button';
import { colors, spacing, fontSize, borderRadius } from '@/theme';

type EmptyStateType = 'bookings' | 'wishlist' | 'notifications' | 'search' | 'packages';

interface EmptyStateProps {
  type?: EmptyStateType;
  title?: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
  style?: ViewStyle;
}

const config: Record<EmptyStateType, { defaultTitle: string; defaultMessage: string; Icon: any }> = {
  bookings: {
    defaultTitle: 'No Bookings Yet',
    defaultMessage: 'Your event journey starts here. Book your first package!',
    Icon: Calendar,
  },
  wishlist: {
    defaultTitle: 'Wishlist is Empty',
    defaultMessage: 'Save packages you love by tapping the heart icon',
    Icon: Heart,
  },
  notifications: {
    defaultTitle: 'No Notifications',
    defaultMessage: 'You are all caught up!',
    Icon: Bell,
  },
  search: {
    defaultTitle: 'No Results Found',
    defaultMessage: 'Try adjusting your search or filters',
    Icon: Search,
  },
  packages: {
    defaultTitle: 'No Packages',
    defaultMessage: 'No packages available in this category',
    Icon: Package,
  },
};

export function EmptyState({
  type = 'packages',
  title,
  message,
  actionLabel,
  onAction,
  style,
}: EmptyStateProps) {
  const { Icon } = config[type];

  return (
    <View style={[styles.container, style]}>
      <View style={styles.iconContainer}>
        <Icon size={48} color={colors.neutral[300]} />
      </View>
      <Text style={styles.title}>{title || config[type].defaultTitle}</Text>
      <Text style={styles.message}>{message || config[type].defaultMessage}</Text>
      {actionLabel && onAction && (
        <Button title={actionLabel} onPress={onAction} variant="primary" size="md" style={styles.button} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xxl,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: borderRadius.full,
    backgroundColor: colors.neutral[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.neutral[800],
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  message: {
    fontSize: fontSize.md,
    color: colors.neutral[500],
    textAlign: 'center',
    lineHeight: 22,
  },
  button: {
    marginTop: spacing.lg,
  },
});
