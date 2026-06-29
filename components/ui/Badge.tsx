import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors, borderRadius, spacing } from '@/theme';

type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'info' | 'primary';

interface BadgeProps {
  text: string;
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  style?: ViewStyle;
}

const variantColors: Record<BadgeVariant, { bg: string; text: string }> = {
  default: { bg: colors.neutral[100], text: colors.neutral[700] },
  success: { bg: colors.accent[100], text: colors.accent[700] },
  warning: { bg: colors.warning[100], text: colors.warning[700] },
  error: { bg: colors.error[100], text: colors.error[700] },
  info: { bg: colors.secondary[100], text: colors.secondary[700] },
  primary: { bg: colors.primary[100], text: colors.primary[700] },
};

export function Badge({ text, variant = 'default', size = 'md', style }: BadgeProps) {
  const colorSet = variantColors[variant];
  const isSmall = size === 'sm';

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: colorSet.bg,
          paddingHorizontal: isSmall ? 6 : 10,
          paddingVertical: isSmall ? 2 : 4,
        },
        style,
      ]}
    >
      <Text
        style={[
          styles.text,
          { color: colorSet.text, fontSize: isSmall ? 10 : 12 },
        ]}
      >
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
  },
  text: {
    fontWeight: '600',
  },
});

export function BookingStatusBadge({ status }: { status: string }) {
  const statusConfig: Record<string, { label: string; variant: BadgeVariant }> = {
    pending: { label: 'Pending', variant: 'warning' },
    confirmed: { label: 'Confirmed', variant: 'success' },
    team_assigned: { label: 'Team Assigned', variant: 'info' },
    on_the_way: { label: 'On The Way', variant: 'info' },
    setup_started: { label: 'Setup Started', variant: 'primary' },
    completed: { label: 'Completed', variant: 'success' },
    cancelled: { label: 'Cancelled', variant: 'error' },
  };

  const config = statusConfig[status] || { label: status, variant: 'default' };

  return <Badge text={config.label} variant={config.variant} />;
}
