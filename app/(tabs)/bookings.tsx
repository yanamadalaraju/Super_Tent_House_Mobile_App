import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Calendar, CheckCircle, Clock, X, ChevronRight } from 'lucide-react-native';
import { colors, spacing, fontSize, borderRadius, shadows } from '@/theme';
import { Badge, BookingStatusBadge } from '@/components/ui';
import { mockBookings } from '@/mock';
import { Booking } from '@/types';
import { useBookingStore } from '@/store';
import Animated, { FadeIn } from 'react-native-reanimated';

type TabType = 'upcoming' | 'completed' | 'cancelled';

export default function BookingsScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabType>('upcoming');
  const [refreshing, setRefreshing] = useState(false);
  const { currentBookings, pastBookings, fetchBookings } = useBookingStore();

  useEffect(() => {
    fetchBookings();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    fetchBookings();
    setRefreshing(false);
  };

  const tabs: { key: TabType; label: string }[] = [
    { key: 'upcoming', label: 'Upcoming' },
    { key: 'completed', label: 'Completed' },
    { key: 'cancelled', label: 'Cancelled' },
  ];

  const getBookingDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const getFilteredBookings = () => {
    if (activeTab === 'upcoming') {
      return currentBookings.filter((b) => b.status !== 'cancelled');
    } else if (activeTab === 'completed') {
      return pastBookings.filter((b) => b.status === 'completed');
    }
    return [...currentBookings, ...pastBookings].filter((b) => b.status === 'cancelled');
  };

  const renderBookingCard = ({ item }: { item: Booking }) => (
    <TouchableOpacity
      style={styles.bookingCard}
      onPress={() => router.push(`/booking/${item.id}`)}
      activeOpacity={0.9}
    >
      <View style={styles.bookingHeader}>
        <View style={styles.bookingHeaderLeft}>
          <Text style={styles.bookingTitle}>{item.package.title}</Text>
          <Text style={styles.bookingId}>#{item.id}</Text>
        </View>
        <BookingStatusBadge status={item.status} />
      </View>

      <View style={styles.bookingDetails}>
        <View style={styles.detailRow}>
          <Calendar size={16} color={colors.neutral[400]} />
          <Text style={styles.detailText}>{getBookingDate(item.eventDate)}</Text>
          <Clock size={16} color={colors.neutral[400]} style={{ marginLeft: 12 }} />
          <Text style={styles.detailText}>{item.eventTime}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.venueLabel}>Venue:</Text>
          <Text style={styles.venueText} numberOfLines={1}>{item.venue}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.guestLabel}>Guests:</Text>
          <Text style={styles.guestText}>{item.guestCount}</Text>
        </View>
      </View>

      <View style={styles.bookingFooter}>
        <View style={styles.pricing}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalAmount}>
            Rs. {new Intl.NumberFormat('en-IN').format(item.total)}
          </Text>
        </View>
        <ChevronRight size={20} color={colors.neutral[400]} />
      </View>

      {activeTab === 'upcoming' && item.status !== 'confirmed' && (
        <View style={styles.timelinePreview}>
          <View style={styles.timelineItem}>
            <View style={[styles.timelineDot, styles.timelineDotActive]} />
            <Text style={styles.timelineText}>Booking Submitted</Text>
          </View>
          <View style={styles.timelineLine}>
            <View style={[styles.timelineLineFill, { width: '50%' }]} />
          </View>
          <View style={styles.timelineItem}>
            <View style={styles.timelineDot} />
            <Text style={styles.timelineText}>Team Assigned</Text>
          </View>
        </View>
      )}
    </TouchableOpacity>
  );

  const filteredBookings = getFilteredBookings();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Bookings</Text>
      </View>

      <View style={styles.tabs}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tab, activeTab === tab.key && styles.tabActive]}
            onPress={() => setActiveTab(tab.key)}
          >
            <Text
              style={[styles.tabText, activeTab === tab.key && styles.tabTextActive]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {filteredBookings.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Animated.View entering={FadeIn}>
            <View style={styles.emptyIcon}>
              {activeTab === 'upcoming' ? (
                <Calendar size={48} color={colors.neutral[300]} />
              ) : activeTab === 'completed' ? (
                <CheckCircle size={48} color={colors.neutral[300]} />
              ) : (
                <X size={48} color={colors.neutral[300]} />
              )}
            </View>
            <Text style={styles.emptyTitle}>
              {activeTab === 'upcoming'
                ? 'No Upcoming Events'
                : activeTab === 'completed'
                ? 'No Completed Events'
                : 'No Cancelled Events'}
            </Text>
            <Text style={styles.emptyText}>
              {activeTab === 'upcoming'
                ? 'Book your first event to get started'
                : 'Events will appear here once completed'}
            </Text>
            {activeTab === 'upcoming' && (
              <TouchableOpacity
                style={styles.exploreButton}
                onPress={() => router.push('/')}
              >
                <Text style={styles.exploreText}>Explore Packages</Text>
              </TouchableOpacity>
            )}
          </Animated.View>
        </View>
      ) : (
        <FlatList
          data={filteredBookings}
          keyExtractor={(item) => item.id}
          renderItem={renderBookingCard}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={colors.primary[500]}
            />
          }
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral[50],
  },
  header: {
    paddingTop: 60,
    paddingBottom: spacing.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.neutral[0],
  },
  headerTitle: {
    fontSize: fontSize.xxl,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[900],
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: colors.neutral[0],
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  tab: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    marginRight: spacing.md,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: colors.primary[500],
  },
  tabText: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-Medium',
    color: colors.neutral[500],
  },
  tabTextActive: {
    color: colors.primary[500],
    fontFamily: 'Inter-SemiBold',
  },
  listContent: {
    padding: spacing.md,
    paddingTop: spacing.lg,
  },
  bookingCard: {
    backgroundColor: colors.neutral[0],
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.md,
  },
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  bookingHeaderLeft: {
    flex: 1,
  },
  bookingTitle: {
    fontSize: fontSize.lg,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[800],
  },
  bookingId: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[400],
    marginTop: 2,
  },
  bookingDetails: {
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
    paddingBottom: spacing.md,
    marginBottom: spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  detailText: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[600],
    marginLeft: spacing.xs,
  },
  venueLabel: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Medium',
    color: colors.neutral[500],
  },
  venueText: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[700],
    marginLeft: spacing.xs,
    flex: 1,
  },
  guestLabel: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Medium',
    color: colors.neutral[500],
  },
  guestText: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[900],
    marginLeft: spacing.xs,
  },
  bookingFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pricing: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  totalLabel: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
    marginRight: spacing.xs,
  },
  totalAmount: {
    fontSize: fontSize.lg,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[900],
  },
  timelinePreview: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.neutral[100],
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  timelineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.neutral[300],
    marginRight: spacing.xs,
  },
  timelineDotActive: {
    backgroundColor: colors.accent[500],
  },
  timelineText: {
    fontSize: fontSize.xs,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
  },
  timelineLine: {
    height: 2,
    backgroundColor: colors.neutral[200],
    marginHorizontal: spacing.sm,
    flex: 1,
    marginBottom: 14,
  },
  timelineLineFill: {
    height: '100%',
    backgroundColor: colors.accent[500],
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  emptyIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.neutral[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  emptyTitle: {
    fontSize: fontSize.lg,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[800],
    textAlign: 'center',
  },
  emptyText: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
    textAlign: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  exploreButton: {
    backgroundColor: colors.primary[500],
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm + 4,
    borderRadius: borderRadius.full,
  },
  exploreText: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[0],
  },
});
