import { Tabs } from 'expo-router';
import { Home, Grid3x3, Calendar, Heart, User } from 'lucide-react-native';
import { colors, fontSize, spacing, borderRadius, shadows } from '@/theme';
import { View, StyleSheet, Platform, Text } from 'react-native';
import { useWishlistStore } from '@/store';

function WishlistIcon({ color, size }: { color: string; size: number }) {
  const wishlistCount = useWishlistStore((state) => state.items.length);

  return (
    <View style={styles.iconContainer}>
      <Heart size={size} color={color} />
      {wishlistCount > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {wishlistCount > 99 ? '99+' : wishlistCount}
          </Text>
        </View>
      )}
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: colors.primary[500],
        tabBarInactiveTintColor: colors.neutral[400],
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarShowLabel: true,
        tabBarAllowFontScaling: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Home size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="categories"
        options={{
          title: 'Categories',
          tabBarIcon: ({ color, size }) => (
            <Grid3x3 size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="bookings"
        options={{
          title: 'Bookings',
          tabBarIcon: ({ color, size }) => (
            <Calendar size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="wishlist"
        options={{
          title: 'Wishlist',
          tabBarIcon: ({ color, size }) => (
            <WishlistIcon color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <User size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 65,
    paddingBottom: Platform.OS === 'ios' ? 8 : 6,
    paddingTop: 8,
    paddingHorizontal: 8,
    backgroundColor: colors.neutral[0],
    borderTopWidth: 0,
    elevation: 20,
    shadowColor: colors.neutral[900],
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  tabBarLabel: {
    fontSize: 11,
    fontFamily: 'Inter-Medium',
    marginTop: 4,
  },
  iconContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: -6,
    right: -10,
    backgroundColor: colors.error[500],
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.neutral[0],
  },
  badgeText: {
    color: colors.neutral[0],
    fontSize: 10,
    fontFamily: 'Inter-Bold',
  },
});
