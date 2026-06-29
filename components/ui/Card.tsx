import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, borderRadius, shadows, spacing, fontSize } from '@/theme';

interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'outlined' | 'gradient';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  style?: ViewStyle;
  onPress?: () => void;
}

export function Card({
  children,
  variant = 'default',
  padding = 'md',
  style,
  onPress,
}: CardProps) {
  const paddingStyles = {
    none: 0,
    sm: spacing.sm,
    md: spacing.md,
    lg: spacing.lg,
  };

  const cardVariantStyles = {
    default: {
      backgroundColor: colors.neutral[0],
      ...shadows.sm,
    },
    elevated: {
      backgroundColor: colors.neutral[0],
      ...shadows.lg,
    },
    outlined: {
      backgroundColor: colors.neutral[0],
      borderWidth: 1,
      borderColor: colors.neutral[200],
    },
    gradient: {},
  };

  const Wrapper = onPress ? TouchableOpacity : View;

  if (variant === 'gradient') {
    return (
      <LinearGradient
        colors={[colors.primary[400], colors.primary[600]]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.base, { padding: paddingStyles[padding] }, style]}
      >
        {children}
      </LinearGradient>
    );
  }

  return (
    <Wrapper
      style={[
        styles.base,
        cardVariantStyles[variant],
        { padding: paddingStyles[padding] },
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.9}
    >
      {children}
    </Wrapper>
  );
}

interface SectionProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

export function Section({ children, style }: SectionProps) {
  return <View style={[styles.section, style]}>{children}</View>;
}

interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  onActionPress?: () => void;
}

export function SectionHeader({ title, actionLabel, onActionPress }: SectionHeaderProps) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {actionLabel && (
        <TouchableOpacity onPress={onActionPress}>
          <Text style={styles.sectionAction}>{actionLabel}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

export function Divider({ style }: { style?: ViewStyle }) {
  return <View style={[styles.divider, style]} />;
}

const styles = StyleSheet.create({
  base: {
    borderRadius: borderRadius.lg,
  },
  section: {
    paddingBottom: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: colors.neutral[800],
  },
  sectionAction: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.primary[500],
  },
  divider: {
    height: 1,
    backgroundColor: colors.neutral[200],
    marginVertical: spacing.md,
  },
});
