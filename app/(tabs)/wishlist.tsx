import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Heart, Trash2, ShoppingBag } from 'lucide-react-native';
import { colors, spacing, fontSize, borderRadius, shadows } from '@/theme';
import { PackageCard, EmptyState, Button } from '@/components/ui';
import { useWishlistStore } from '@/store';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

export default function WishlistScreen() {
  const router = useRouter();
  const { items, removeFromWishlist, clearWishlist } = useWishlistStore();

  if (items.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Wishlist</Text>
          <Text style={styles.headerCount}>0 items</Text>
        </View>
        <EmptyState
          type="wishlist"
          actionLabel="Explore Packages"
          onAction={() => router.push('/')}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Wishlist</Text>
        <Text style={styles.headerCount}>{items.length} items</Text>
      </View>

      {items.length > 0 && (
        <View style={styles.actionBar}>
          <TouchableOpacity style={styles.clearButton} onPress={clearWishlist}>
            <Trash2 size={16} color={colors.error[500]} />
            <Text style={styles.clearText}>Clear All</Text>
          </TouchableOpacity>
        </View>
      )}

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            style={styles.wishlistItem}
            onPress={() => router.push(`/package/${item.id}`)}
            activeOpacity={0.9}
          >
            <PackageCard pkg={item} onPress={() => router.push(`/package/${item.id}`)} variant="horizontal" />
            <View style={styles.itemActions}>
              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => removeFromWishlist(item.id)}
              >
                <Trash2 size={18} color={colors.neutral[400]} />
              </TouchableOpacity>
              <Button
                title="Book Now"
                onPress={() => router.push(`/package/${item.id}?action=book`)}
                size="sm"
              />
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral[50],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: spacing.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.neutral[0],
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  headerTitle: {
    fontSize: fontSize.xxl,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[900],
  },
  headerCount: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
  },
  actionBar: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.neutral[0],
  },
  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  clearText: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Medium',
    color: colors.error[500],
    marginLeft: spacing.xs,
  },
  listContent: {
    padding: spacing.md,
    paddingTop: spacing.lg,
  },
  wishlistItem: {
    marginBottom: spacing.md,
  },
  itemActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginTop: spacing.sm,
    marginRight: spacing.md,
  },
  removeButton: {
    padding: spacing.sm,
    marginRight: spacing.sm,
  },
});
