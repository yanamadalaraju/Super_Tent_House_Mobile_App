import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  RefreshControl,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  Users,
  Calendar,
  IndianRupee,
  Package,
  TrendingUp,
  Bell,
  Settings,
  ChevronRight,
  Plus,
  Edit,
  Trash2,
  Check,
  X,
  Eye,
} from 'lucide-react-native';
import { colors, spacing, fontSize, borderRadius, shadows } from '@/theme';
import { Button, Badge, Divider } from '@/components/ui';
import { adminStats, mockBookings, packages, mockUsers } from '@/mock';
import { Booking, Package as PackageType, User } from '@/types';
import Animated, { FadeIn, SlideInUp } from 'react-native-reanimated';

type AdminTab = 'dashboard' | 'bookings' | 'packages' | 'customers';

export default function AdminDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const tabs: { key: AdminTab; label: string; icon: any }[] = [
    { key: 'dashboard', label: 'Dashboard', icon: TrendingUp },
    { key: 'bookings', label: 'Bookings', icon: Calendar },
    { key: 'packages', label: 'Packages', icon: Package },
    { key: 'customers', label: 'Customers', icon: Users },
  ];

  const renderDashboard = () => (
    <ScrollView
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <Animated.View entering={FadeIn}>
        <View style={styles.statsGrid}>
          <View style={[styles.statCard, { borderLeftColor: colors.primary[500] }]}>
            <View style={[styles.statIcon, { backgroundColor: colors.primary[50] }]}>
              <Users size={20} color={colors.primary[500]} />
            </View>
            <Text style={styles.statValue}>{adminStats.totalCustomers}</Text>
            <Text style={styles.statLabel}>Total Customers</Text>
          </View>

          <View style={[styles.statCard, { borderLeftColor: colors.accent[500] }]}>
            <View style={[styles.statIcon, { backgroundColor: colors.accent[50] }]}>
              <Calendar size={20} color={colors.accent[500]} />
            </View>
            <Text style={styles.statValue}>{adminStats.totalBookings}</Text>
            <Text style={styles.statLabel}>Total Bookings</Text>
          </View>

          <View style={[styles.statCard, { borderLeftColor: colors.warning[500] }]}>
            <View style={[styles.statIcon, { backgroundColor: colors.warning[50] }]}>
              <IndianRupee size={20} color={colors.warning[500]} />
            </View>
            <Text style={styles.statValue}>{formatPrice(adminStats.totalRevenue)}</Text>
            <Text style={styles.statLabel}>Total Revenue</Text>
          </View>

          <View style={[styles.statCard, { borderLeftColor: colors.secondary[500] }]}>
            <View style={[styles.statIcon, { backgroundColor: colors.secondary[50] }]}>
              <TrendingUp size={20} color={colors.secondary[500]} />
            </View>
            <Text style={styles.statValue}>{formatPrice(adminStats.monthlyRevenue)}</Text>
            <Text style={styles.statLabel}>Monthly Revenue</Text>
          </View>

          <View style={[styles.statCard, { borderLeftColor: colors.error[500] }]}>
            <View style={[styles.statIcon, { backgroundColor: colors.error[50] }]}>
              <Clock size={20} color={colors.error[500]} />
            </View>
            <Text style={styles.statValue}>{adminStats.pendingEvents}</Text>
            <Text style={styles.statLabel}>Pending Events</Text>
          </View>

          <View style={[styles.statCard, { borderLeftColor: colors.accent[600] }]}>
            <View style={[styles.statIcon, { backgroundColor: colors.accent[100] }]}>
              <Eye size={20} color={colors.accent[600]} />
            </View>
            <Text style={styles.statValue}>{adminStats.activeCustomers}</Text>
            <Text style={styles.statLabel}>Active Customers</Text>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Today's Bookings</Text>
            <TouchableOpacity onPress={() => setActiveTab('bookings')}>
              <Text style={styles.seeAll}>View All</Text>
            </TouchableOpacity>
          </View>

          {mockBookings.slice(0, 3).map((booking) => (
            <View key={booking.id} style={styles.bookingItem}>
              <View style={styles.bookingInfo}>
                <Text style={styles.bookingTitle}>{booking.package.title}</Text>
                <Text style={styles.bookingCustomer}>{booking.eventName}</Text>
                <Text style={styles.bookingDate}>
                  {new Date(booking.eventDate).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                  })}
                </Text>
              </View>
              <View style={styles.bookingRight}>
                <Text style={styles.bookingAmount}>{formatPrice(booking.total)}</Text>
                <Badge
                  text={booking.status.replace('_', ' ')}
                  variant={booking.status === 'confirmed' ? 'success' : 'warning'}
                />
              </View>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
          </View>

          <View style={styles.quickActions}>
            <TouchableOpacity style={styles.actionCard}>
              <View style={[styles.actionIcon, { backgroundColor: colors.primary[100] }]}>
                <Plus size={24} color={colors.primary[600]} />
              </View>
              <Text style={styles.actionText}>Add Package</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard}>
              <View style={[styles.actionIcon, { backgroundColor: colors.accent[100] }]}>
                <Bell size={24} color={colors.accent[600]} />
              </View>
              <Text style={styles.actionText}>Send Notification</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard}>
              <View style={[styles.actionIcon, { backgroundColor: colors.secondary[100] }]}>
                <Settings size={24} color={colors.secondary[600]} />
              </View>
              <Text style={styles.actionText}>Settings</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>
    </ScrollView>
  );

  const renderBookings = () => (
    <FlatList
      data={mockBookings}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.listContent}
      renderItem={({ item }) => (
        <View style={styles.bookingListItem}>
          <View style={styles.listItemHeader}>
            <Text style={styles.listItemId}>#{item.id}</Text>
            <Badge
              text={item.status.replace('_', ' ')}
              variant={
                item.status === 'completed'
                  ? 'success'
                  : item.status === 'confirmed'
                  ? 'info'
                  : item.status === 'cancelled'
                  ? 'error'
                  : 'warning'
              }
            />
          </View>
          <Text style={styles.listItemTitle}>{item.package.title}</Text>
          <View style={styles.listItemDetails}>
            <Text style={styles.listItemDetail}>
              {new Date(item.eventDate).toLocaleDateString('en-IN')}
            </Text>
            <Text style={styles.listItemDetail}>{item.eventTime}</Text>
            <Text style={styles.listItemDetail}>{item.guestCount} guests</Text>
          </View>
          <View style={styles.listItemFooter}>
            <Text style={styles.listItemAmount}>{formatPrice(item.total)}</Text>
            <View style={styles.listItemActions}>
              <TouchableOpacity style={styles.iconBtn}>
                <Eye size={16} color={colors.neutral[500]} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconBtn}>
                <Check size={16} color={colors.accent[500]} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconBtn}>
                <X size={16} color={colors.error[500]} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    />
  );

  const renderPackages = () => (
    <FlatList
      data={packages}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.listContent}
      numColumns={2}
      columnWrapperStyle={styles.gridRow}
      renderItem={({ item }) => (
        <View style={styles.packageCard}>
          {item.images[0] && (
            <Image source={{ uri: item.images[0] }} style={styles.packageImage} />
          )}
          <View style={styles.packageInfo}>
            <Text style={styles.packageTitle} numberOfLines={1}>
              {item.title}
            </Text>
            <Badge
              text={item.type.toUpperCase()}
              variant={item.type === 'luxury' ? 'primary' : 'default'}
              size="sm"
            />
            <Text style={styles.packagePrice}>{formatPrice(item.price)}</Text>
          </View>
          <View style={styles.packageActions}>
            <TouchableOpacity style={styles.packageActionBtn}>
              <Edit size={14} color={colors.neutral[500]} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.packageActionBtn}>
              <Trash2 size={14} color={colors.error[500]} />
            </TouchableOpacity>
          </View>
        </View>
      )}
      ListHeaderComponent={
        <TouchableOpacity style={styles.addPackageBtn}>
          <Plus size={24} color={colors.primary[500]} />
          <Text style={styles.addPackageText}>Add New Package</Text>
        </TouchableOpacity>
      }
    />
  );

  const renderCustomers = () => (
    <FlatList
      data={mockUsers.filter((u) => u.role === 'customer')}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.listContent}
      renderItem={({ item }) => (
        <View style={styles.customerCard}>
          {item.avatar ? (
            <Image source={{ uri: item.avatar }} style={styles.customerAvatar} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Users size={20} color={colors.neutral[0]} />
            </View>
          )}
          <View style={styles.customerInfo}>
            <Text style={styles.customerName}>{item.name}</Text>
            <Text style={styles.customerEmail}>{item.email}</Text>
            <Text style={styles.customerDate}>
              Joined {new Date(item.createdAt).toLocaleDateString('en-IN')}
            </Text>
          </View>
          <TouchableOpacity style={styles.iconBtn}>
            <Eye size={16} color={colors.neutral[500]} />
          </TouchableOpacity>
        </View>
      )}
    />
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[colors.neutral[900], colors.neutral[800]]}
        style={styles.header}
      >
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <ArrowLeft size={24} color={colors.neutral[0]} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Admin Dashboard</Text>
        <TouchableOpacity style={styles.headerIcon}>
          <Bell size={20} color={colors.neutral[0]} />
          <View style={styles.notificationBadge} />
        </TouchableOpacity>
      </LinearGradient>

      <View style={styles.tabs}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tab, activeTab === tab.key && styles.tabActive]}
            onPress={() => setActiveTab(tab.key)}
          >
            <tab.icon
              size={16}
              color={activeTab === tab.key ? colors.primary[500] : colors.neutral[400]}
            />
            <Text
              style={[
                styles.tabText,
                activeTab === tab.key && styles.tabTextActive,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {activeTab === 'dashboard' && renderDashboard()}
      {activeTab === 'bookings' && renderBookings()}
      {activeTab === 'packages' && renderPackages()}
      {activeTab === 'customers' && renderCustomers()}
    </View>
  );
}

const Clock = ({ size, color }: { size: number; color: string }) => (
  <View style={{ width: size, height: size, borderRadius: size / 2, borderWidth: 2, borderColor: color }} />
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral[50],
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: fontSize.lg,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[0],
  },
  headerIcon: {
    position: 'relative',
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.error[500],
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: colors.neutral[0],
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm + 4,
  },
  tabActive: {
    borderBottomWidth: 2,
    borderBottomColor: colors.primary[500],
  },
  tabText: {
    fontSize: fontSize.xs,
    fontFamily: 'Inter-Medium',
    color: colors.neutral[400],
    marginLeft: 4,
  },
  tabTextActive: {
    color: colors.primary[500],
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: spacing.sm,
  },
  statCard: {
    width: '50%',
    padding: spacing.sm,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  statValue: {
    fontSize: fontSize.xl,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[900],
  },
  statLabel: {
    fontSize: fontSize.xs,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
    marginTop: 2,
  },
  section: {
    padding: spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[800],
  },
  seeAll: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Medium',
    color: colors.primary[500],
  },
  bookingItem: {
    flexDirection: 'row',
    backgroundColor: colors.neutral[0],
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.sm,
    ...shadows.sm,
  },
  bookingInfo: {
    flex: 1,
  },
  bookingTitle: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[800],
  },
  bookingCustomer: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
    marginTop: 2,
  },
  bookingDate: {
    fontSize: fontSize.xs,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[400],
    marginTop: 4,
  },
  bookingRight: {
    alignItems: 'flex-end',
  },
  bookingAmount: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[900],
    marginBottom: 4,
  },
  quickActions: {
    flexDirection: 'row',
  },
  actionCard: {
    flex: 1,
    backgroundColor: colors.neutral[0],
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    marginRight: spacing.sm,
    alignItems: 'center',
    ...shadows.sm,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  actionText: {
    fontSize: fontSize.xs,
    fontFamily: 'Inter-Medium',
    color: colors.neutral[600],
    textAlign: 'center',
  },
  listContent: {
    padding: spacing.md,
  },
  bookingListItem: {
    backgroundColor: colors.neutral[0],
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.sm,
    ...shadows.sm,
  },
  listItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  listItemId: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[400],
  },
  listItemTitle: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[800],
    marginBottom: spacing.xs,
  },
  listItemDetails: {
    flexDirection: 'row',
  },
  listItemDetail: {
    fontSize: fontSize.xs,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
    marginRight: spacing.md,
  },
  listItemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.neutral[100],
    paddingTop: spacing.sm,
  },
  listItemAmount: {
    fontSize: fontSize.lg,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[900],
  },
  listItemActions: {
    flexDirection: 'row',
  },
  iconBtn: {
    padding: spacing.sm,
    marginLeft: spacing.xs,
  },
  gridRow: {
    marginBottom: spacing.sm,
  },
  packageCard: {
    flex: 1,
    backgroundColor: colors.neutral[0],
    marginHorizontal: spacing.xs,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.sm,
  },
  packageImage: {
    width: '100%',
    height: 100,
    resizeMode: 'cover',
  },
  packageInfo: {
    padding: spacing.sm,
  },
  packageTitle: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[800],
  },
  packagePrice: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-Bold',
    color: colors.primary[500],
    marginTop: spacing.xs,
  },
  packageActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: spacing.xs,
  },
  packageActionBtn: {
    padding: spacing.xs,
    marginLeft: spacing.xs,
  },
  addPackageBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.neutral[0],
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
    borderWidth: 2,
    borderColor: colors.primary[200],
    borderStyle: 'dashed',
  },
  addPackageText: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-SemiBold',
    color: colors.primary[500],
    marginLeft: spacing.sm,
  },
  customerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral[0],
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.sm,
    ...shadows.sm,
  },
  customerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  avatarPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary[500],
    justifyContent: 'center',
    alignItems: 'center',
  },
  customerInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  customerName: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[800],
  },
  customerEmail: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
  },
  customerDate: {
    fontSize: fontSize.xs,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[400],
    marginTop: 2,
  },
});
