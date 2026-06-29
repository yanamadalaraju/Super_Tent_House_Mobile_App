import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  User,
  MapPin,
  Bell,
  HelpCircle,
  Shield,
  FileText,
  LogOut,
  ChevronRight,
  Settings,
  Mail,
  Phone,
  Calendar,
  Edit3,
} from 'lucide-react-native';
import { colors, spacing, fontSize, borderRadius, shadows } from '@/theme';
import { useAuthStore } from '@/store';
import { Divider } from '@/components/ui';
import { useWishlistStore } from '@/store';
import { useBookingStore } from '@/store';
import Animated from 'react-native-reanimated';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout, addresses, notifications } = useAuthStore();
  const wishlistItems = useWishlistStore((state) => state.items.length);
  const { currentBookings, pastBookings } = useBookingStore();

  const unreadNotifications = notifications.filter((n) => !n.read).length;
  const totalBookings = currentBookings.length + pastBookings.length;

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            logout();
            router.replace('/');
          },
        },
      ]
    );
  };

  const menuSections: Array<{
    title: string;
    items: Array<{
      icon: any;
      label: string;
      value?: string;
      badge?: boolean;
      badgeCount?: number;
      onPress: () => void;
    }>;
  }> = [
    {
      title: 'Account',
      items: [
        {
          icon: MapPin,
          label: 'Saved Addresses',
          value: `${addresses.length} address${addresses.length !== 1 ? 'es' : ''}`,
          onPress: () => router.push('/profile/addresses'),
        },
        {
          icon: Bell,
          label: 'Notifications',
          value: unreadNotifications > 0 ? `${unreadNotifications} unread` : 'All caught up',
          badge: unreadNotifications > 0,
          badgeCount: unreadNotifications,
          onPress: () => router.push('/profile/notifications'),
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          icon: HelpCircle,
          label: 'Help & Support',
          onPress: () => router.push('/profile/support'),
        },
        {
          icon: Shield,
          label: 'Privacy Policy',
          onPress: () => router.push('/profile/privacy'),
        },
        {
          icon: FileText,
          label: 'Terms & Conditions',
          onPress: () => router.push('/profile/terms'),
        },
      ],
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            {user?.avatar ? (
              <Image source={{ uri: user.avatar }} style={styles.avatarImage} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <User size={32} color={colors.neutral[0]} />
              </View>
            )}
          </View>
          <View style={styles.profileInfo}>
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => router.push('/profile/edit')}
            >
              <Edit3 size={14} color={colors.primary[500]} />
              <Text style={styles.editText}>Edit</Text>
            </TouchableOpacity>
            <Text style={styles.name}>{user?.name || 'Guest User'}</Text>
            <View style={styles.contactRow}>
              <Mail size={12} color={colors.neutral[400]} />
              <Text style={styles.email}>{user?.email || 'guest@example.com'}</Text>
            </View>
            <View style={styles.contactRow}>
              <Phone size={12} color={colors.neutral[400]} />
              <Text style={styles.phone}>{user?.phone || '+91 98765 43210'}</Text>
            </View>
            <View style={styles.memberSince}>
              <Calendar size={14} color={colors.neutral[400]} />
              <Text style={styles.memberText}>Member since {user?.createdAt || '2024'}</Text>
            </View>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{totalBookings}</Text>
            <Text style={styles.statLabel}>Bookings</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{wishlistItems}</Text>
            <Text style={styles.statLabel}>Wishlist</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {addresses.length}
            </Text>
            <Text style={styles.statLabel}>Addresses</Text>
          </View>
        </View>

        {/* Menu Sections */}
        {menuSections.map((section, sectionIndex) => (
          <View key={sectionIndex} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.menuCard}>
              {section.items.map((item, itemIndex) => (
                <TouchableOpacity
                  key={itemIndex}
                  style={[
                    styles.menuItem,
                    itemIndex < section.items.length - 1 && styles.menuItemBorder,
                  ]}
                  onPress={item.onPress}
                >
                  <View style={styles.menuIconContainer}>
                    <item.icon size={20} color={colors.primary[500]} />
                  </View>
                  <Text style={styles.menuLabel}>{item.label}</Text>
                  {item.badge && item.badgeCount && (
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>{item.badgeCount}</Text>
                    </View>
                  )}
                  {item.value && !item.badge && (
                    <Text style={styles.menuValue}>{item.value}</Text>
                  )}
                  <ChevronRight size={18} color={colors.neutral[300]} />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        {/* Admin Button */}
        <TouchableOpacity
          style={styles.adminButton}
          onPress={() => router.push('/admin')}
        >
          <Settings size={20} color={colors.neutral[500]} />
          <Text style={styles.adminText}>Admin Dashboard</Text>
        </TouchableOpacity>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <LogOut size={20} color={colors.error[500]} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        <Text style={styles.version}>Version 1.0.0</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral[50],
  },
  header: {
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: spacing.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.neutral[0],
  },
  headerTitle: {
    fontSize: fontSize.xxl,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[900],
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral[0],
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    ...shadows.md,
  },
  avatar: {
    marginRight: spacing.md,
  },
  avatarImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary[500],
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInfo: {
    flex: 1,
  },
  editButton: {
    position: 'absolute',
    right: 0,
    top: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  editText: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-SemiBold',
    color: colors.primary[500],
  },
  name: {
    fontSize: fontSize.xl,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[900],
    marginBottom: 4,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
    gap: 6,
  },
  email: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
  },
  phone: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
  },
  memberSince: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  memberText: {
    fontSize: fontSize.xs,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[400],
    marginLeft: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: colors.neutral[0],
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    ...shadows.sm,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: fontSize.xxl,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[900],
  },
  statLabel: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    backgroundColor: colors.neutral[200],
    marginVertical: spacing.xs,
  },
  section: {
    marginTop: spacing.lg,
    paddingHorizontal: spacing.md,
  },
  sectionTitle: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[400],
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  menuCard: {
    backgroundColor: colors.neutral[0],
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.neutral[50],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  menuLabel: {
    flex: 1,
    fontSize: fontSize.md,
    fontFamily: 'Inter-Medium',
    color: colors.neutral[800],
  },
  menuValue: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[400],
    marginRight: spacing.sm,
  },
  badge: {
    backgroundColor: colors.error[500],
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginRight: spacing.sm,
    minWidth: 24,
    alignItems: 'center',
  },
  badgeText: {
    fontSize: fontSize.xs,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[0],
  },
  adminButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xl,
    marginHorizontal: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.neutral[0],
    borderRadius: borderRadius.lg,
    ...shadows.sm,
  },
  adminText: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-Medium',
    color: colors.neutral[600],
    marginLeft: spacing.sm,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.lg,
    marginHorizontal: spacing.md,
    marginBottom: spacing.lg,
    padding: spacing.md,
    backgroundColor: colors.error[50],
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.error[200],
  },
  logoutText: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-SemiBold',
    color: colors.error[500],
    marginLeft: spacing.sm,
  },
  version: {
    textAlign: 'center',
    fontSize: fontSize.xs,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[400],
    paddingBottom: spacing.xl,
  },
});
