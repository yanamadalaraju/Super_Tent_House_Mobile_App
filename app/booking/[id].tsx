import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  Linking,
  Platform,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Users,
  Phone,
  MessageCircle,
  Check,
  X,
  ChevronRight,
  Package,
  CreditCard,
  AlertCircle,
  Truck,
  Wrench,
} from 'lucide-react-native';
import { colors, spacing, fontSize, borderRadius, shadows } from '@/theme';
import { Button, Badge, BookingStatusBadge, Divider } from '@/components/ui';
import { useBookingStore } from '@/store';
import { Booking, BookingStatus, BookingTimelineItem } from '@/types';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';

const statusSteps: { status: BookingStatus; label: string; icon: any }[] = [
  { status: 'pending', label: 'Confirmed', icon: Check },
  { status: 'confirmed', label: 'Team Assigned', icon: Users },
  { status: 'team_assigned', label: 'On the Way', icon: Truck },
  { status: 'on_the_way', label: 'Setup Started', icon: Wrench },
  { status: 'setup_started', label: 'Completed', icon: Check },
];

const statusDescriptions: Record<BookingStatus, string> = {
  pending: 'Your booking request has been received. We are reviewing the details.',
  confirmed: 'Your booking is confirmed. Our team is being assigned to your event.',
  team_assigned: 'A dedicated team has been assigned to your event. They will contact you shortly.',
  on_the_way: 'Our team is on the way to your venue with all the equipment.',
  setup_started: 'Setup has begun at your venue. Everything is progressing smoothly.',
  completed: 'Your event setup is complete. Thank you for choosing us!',
  cancelled: 'This booking has been cancelled.',
};

export default function BookingDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { currentBookings, pastBookings, updateBookingStatus } = useBookingStore();
  const [showCancelModal, setShowCancelModal] = useState(false);

  const allBookings = [...currentBookings, ...pastBookings];
  const booking = allBookings.find((b) => b.id === id);

  useEffect(() => {
    if (!booking) {
      router.back();
    }
  }, [booking]);

  if (!booking) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </View>
    );
  }

  const getCurrentStepIndex = () => {
    if (booking.status === 'cancelled') return -1;
    if (booking.status === 'completed') return statusSteps.length - 1;
    return statusSteps.findIndex((s) => s.status === booking.status);
  };

  const handleCallSupport = () => {
    Linking.openURL('tel:+919876543210');
  };

  const handleWhatsApp = () => {
    Linking.openURL('whatsapp://send?phone=919876543210&text=Hi, I need help with my booking ${booking.id}');
  };

  const handleCancelBooking = () => {
    Alert.alert(
      'Cancel Booking',
      'Are you sure you want to cancel this booking? This action cannot be undone.',
      [
        { text: 'No, Keep it', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: () => {
            updateBookingStatus(booking.id, 'cancelled');
            router.back();
          },
        },
      ]
    );
  };

  const handleReschedule = () => {
    Alert.alert(
      'Reschedule Booking',
      'Please contact our support team to reschedule your booking.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call Support', onPress: handleCallSupport },
      ]
    );
  };

  const currentStepIndex = getCurrentStepIndex();
  const isActive = !['completed', 'cancelled'].includes(booking.status);
  const canCancel = isActive && currentStepIndex < 2;

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color={colors.neutral[700]} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Booking Details</Text>
          <Text style={styles.headerSubtitle}>#{booking.id}</Text>
        </View>
        <View style={styles.headerRight}>
          <BookingStatusBadge status={booking.status} />
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Status Timeline */}
        {booking.status !== 'cancelled' && (
          <Animated.View entering={FadeIn} style={styles.timelineCard}>
            <Text style={styles.timelineTitle}>Booking Progress</Text>
            <Text style={styles.timelineSubtitle}>
              {statusDescriptions[booking.status]}
            </Text>

            <View style={styles.timeline}>
              {statusSteps.map((step, index) => {
                const isCompleted = index < currentStepIndex || booking.status === 'completed';
                const isCurrent = index === currentStepIndex;
                const IconComponent = step.icon;

                return (
                  <View key={step.status} style={styles.timelineStepContainer}>
                    <View style={styles.timelineStep}>
                      <View
                        style={[
                          styles.timelineIcon,
                          isCompleted && styles.timelineIconCompleted,
                          isCurrent && styles.timelineIconCurrent,
                        ]}
                      >
                        <IconComponent
                          size={16}
                          color={isCompleted || isCurrent ? colors.neutral[0] : colors.neutral[400]}
                        />
                      </View>
                      <Text
                        style={[
                          styles.timelineStepLabel,
                          (isCompleted || isCurrent) && styles.timelineStepLabelActive,
                        ]}
                      >
                        {step.label}
                      </Text>
                    </View>
                    {index < statusSteps.length - 1 && (
                      <View style={styles.timelineConnector}>
                        <View
                          style={[
                            styles.timelineConnectorFill,
                            isCompleted && styles.timelineConnectorFillComplete,
                          ]}
                        />
                      </View>
                    )}
                  </View>
                );
              })}
            </View>
          </Animated.View>
        )}

        {/* Cancelled Status Card */}
        {booking.status === 'cancelled' && (
          <Animated.View entering={FadeIn} style={styles.cancelledCard}>
            <View style={styles.cancelledIcon}>
              <X size={32} color={colors.error[500]} />
            </View>
            <Text style={styles.cancelledTitle}>Booking Cancelled</Text>
            <Text style={styles.cancelledText}>
              This booking was cancelled on {formatDate(booking.timeline[booking.timeline.length - 1]?.timestamp || booking.createdAt)}
            </Text>
          </Animated.View>
        )}

        {/* Package Info */}
        <Animated.View entering={FadeIn.delay(100)} style={styles.packageCard}>
          <Image
            source={{ uri: booking.package.images[0] }}
            style={styles.packageImage}
          />
          <View style={styles.packageInfo}>
            <Text style={styles.packageTitle}>{booking.package.title}</Text>
            <Text style={styles.packageCategory}>{booking.package.category}</Text>
            <View style={styles.packageRating}>
              <Text style={styles.ratingText}>{booking.package.rating}</Text>
              <Text style={styles.ratingLabel}> ({booking.package.reviewCount} reviews)</Text>
            </View>
          </View>
        </Animated.View>

        {/* Event Details */}
        <Animated.View entering={FadeIn.delay(200)} style={styles.detailsCard}>
          <Text style={styles.detailsTitle}>Event Details</Text>

          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Calendar size={18} color={colors.primary[500]} />
            </View>
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Date</Text>
              <Text style={styles.detailValue}>{formatDate(booking.eventDate)}</Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Clock size={18} color={colors.primary[500]} />
            </View>
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Time</Text>
              <Text style={styles.detailValue}>{booking.eventTime}</Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <MapPin size={18} color={colors.primary[500]} />
            </View>
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Venue</Text>
              <Text style={styles.detailValue}>{booking.venue}</Text>
              <Text style={styles.detailSubValue}>
                {booking.address.address}, {booking.address.city}
              </Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Users size={18} color={colors.primary[500]} />
            </View>
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Guests</Text>
              <Text style={styles.detailValue}>{booking.guestCount} guests</Text>
            </View>
          </View>
        </Animated.View>

        {/* Add-ons */}
        {booking.addOns.length > 0 && (
          <Animated.View entering={FadeIn.delay(300)} style={styles.addonsCard}>
            <Text style={styles.addonsTitle}>Add-on Services</Text>
            {booking.addOns.map((addon, index) => (
              <View key={addon.service.id} style={styles.addonRow}>
                <View style={styles.addonInfo}>
                  <Text style={styles.addonName}>{addon.service.name}</Text>
                  <Text style={styles.addonQty}>x{addon.quantity}</Text>
                </View>
                <Text style={styles.addonPrice}>
                  {formatPrice(addon.service.price * addon.quantity)}
                </Text>
              </View>
            ))}
          </Animated.View>
        )}

        {/* Payment Summary */}
        <Animated.View entering={FadeIn.delay(400)} style={styles.paymentCard}>
          <Text style={styles.paymentTitle}>Payment Summary</Text>

          <View style={styles.paymentRow}>
            <Text style={styles.paymentLabel}>Package Price</Text>
            <Text style={styles.paymentValue}>{formatPrice(booking.package.price)}</Text>
          </View>

          {booking.addOns.length > 0 && (
            <View style={styles.paymentRow}>
              <Text style={styles.paymentLabel}>Add-ons</Text>
              <Text style={styles.paymentValue}>
                {formatPrice(booking.addOns.reduce((sum, a) => sum + a.service.price * a.quantity, 0))}
              </Text>
            </View>
          )}

          {booking.discount > 0 && (
            <View style={styles.paymentRow}>
              <Text style={[styles.paymentLabel, { color: colors.accent[600] }]}>Discount</Text>
              <Text style={[styles.paymentValue, { color: colors.accent[600] }]}>
                -{formatPrice(booking.discount)}
              </Text>
            </View>
          )}

          <View style={styles.paymentRow}>
            <Text style={styles.paymentLabel}>Taxes (18%)</Text>
            <Text style={styles.paymentValue}>{formatPrice(booking.taxes)}</Text>
          </View>

          <Divider style={styles.divider} />

          <View style={styles.paymentRow}>
            <Text style={styles.totalLabel}>Total Amount</Text>
            <Text style={styles.totalValue}>{formatPrice(booking.total)}</Text>
          </View>

          <View style={styles.paymentMethodRow}>
            <CreditCard size={16} color={colors.neutral[500]} />
            <Text style={styles.paymentMethodText}>
              Paid via {booking.paymentMethod}
            </Text>
            <View style={[styles.paymentStatus, booking.paymentStatus === 'paid' && styles.paymentStatusPaid]}>
              <Text style={styles.paymentStatusText}>
                {booking.paymentStatus === 'paid' ? 'Paid' : 'Pending'}
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Activity Timeline */}
        <Animated.View entering={FadeIn.delay(500)} style={styles.activityCard}>
          <Text style={styles.activityTitle}>Activity</Text>
          {booking.timeline.map((item, index) => (
            <View key={index} style={styles.activityItem}>
              <View style={styles.activityDot} />
              <View style={styles.activityContent}>
                <Text style={styles.activityStatus}>
                  {item.status.replace('_', ' ').replace(/\b\w/g, (l) => l.toUpperCase())}
                </Text>
                <Text style={styles.activityDesc}>{item.description}</Text>
                <Text style={styles.activityTime}>
                  {new Date(item.timestamp).toLocaleString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </Text>
              </View>
            </View>
          ))}
        </Animated.View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Bottom Actions */}
      {isActive && (
        <Animated.View entering={SlideInDown} style={styles.bottomActions}>
          <View style={styles.contactButtons}>
            <TouchableOpacity style={styles.contactBtn} onPress={handleCallSupport}>
              <Phone size={20} color={colors.primary[500]} />
              <Text style={styles.contactBtnText}>Call</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.contactBtn} onPress={handleWhatsApp}>
              <MessageCircle size={20} color={colors.accent[500]} />
              <Text style={styles.contactBtnText}>WhatsApp</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.actionButtons}>
            {canCancel && (
              <TouchableOpacity style={styles.cancelBtn} onPress={handleCancelBooking}>
                <X size={18} color={colors.error[500]} />
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity style={styles.rescheduleBtn} onPress={handleReschedule}>
              <Calendar size={18} color={colors.primary[500]} />
              <Text style={styles.rescheduleBtnText}>Reschedule</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral[50],
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: spacing.md,
    backgroundColor: colors.neutral[0],
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.neutral[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCenter: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  headerTitle: {
    fontSize: fontSize.lg,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[900],
  },
  headerSubtitle: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
  },
  headerRight: {
    marginLeft: spacing.sm,
  },
  scrollView: {
    flex: 1,
  },
  timelineCard: {
    margin: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.neutral[0],
    borderRadius: borderRadius.xl,
    ...shadows.md,
  },
  timelineTitle: {
    fontSize: fontSize.lg,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[900],
    marginBottom: spacing.xs,
  },
  timelineSubtitle: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
    marginBottom: spacing.lg,
    lineHeight: 20,
  },
  timeline: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  timelineStepContainer: {
    flex: 1,
    alignItems: 'center',
  },
  timelineStep: {
    alignItems: 'center',
  },
  timelineIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.neutral[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  timelineIconCompleted: {
    backgroundColor: colors.accent[500],
  },
  timelineIconCurrent: {
    backgroundColor: colors.primary[500],
    ...shadows.md,
  },
  timelineStepLabel: {
    fontSize: fontSize.xs,
    fontFamily: 'Inter-Medium',
    color: colors.neutral[400],
    textAlign: 'center',
  },
  timelineStepLabelActive: {
    color: colors.neutral[800],
  },
  timelineConnector: {
    position: 'absolute',
    top: 18,
    left: '50%',
    right: '-50%',
    height: 3,
    backgroundColor: colors.neutral[200],
    zIndex: -1,
  },
  timelineConnectorFill: {
    height: '100%',
    backgroundColor: colors.neutral[200],
    width: '0%',
  },
  timelineConnectorFillComplete: {
    backgroundColor: colors.accent[500],
    width: '100%',
  },
  cancelledCard: {
    margin: spacing.md,
    padding: spacing.xl,
    backgroundColor: colors.error[50],
    borderRadius: borderRadius.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.error[200],
  },
  cancelledIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.error[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  cancelledTitle: {
    fontSize: fontSize.lg,
    fontFamily: 'Inter-Bold',
    color: colors.error[700],
    marginBottom: spacing.xs,
  },
  cancelledText: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.error[600],
    textAlign: 'center',
  },
  packageCard: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    flexDirection: 'row',
    backgroundColor: colors.neutral[0],
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    ...shadows.sm,
  },
  packageImage: {
    width: 80,
    height: 80,
    borderRadius: borderRadius.md,
  },
  packageInfo: {
    flex: 1,
    marginLeft: spacing.md,
    justifyContent: 'center',
  },
  packageTitle: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[900],
    marginBottom: 2,
  },
  packageCategory: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
    marginBottom: 4,
  },
  packageRating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-SemiBold',
    color: colors.warning[500],
  },
  ratingLabel: {
    fontSize: fontSize.xs,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[400],
  },
  detailsCard: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.neutral[0],
    borderRadius: borderRadius.lg,
    ...shadows.sm,
  },
  detailsTitle: {
    fontSize: fontSize.lg,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[900],
    marginBottom: spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  detailIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary[50],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  detailContent: {
    flex: 1,
  },
  detailLabel: {
    fontSize: fontSize.xs,
    fontFamily: 'Inter-Medium',
    color: colors.neutral[400],
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  detailValue: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[800],
  },
  detailSubValue: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
    marginTop: 2,
  },
  addonsCard: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.neutral[0],
    borderRadius: borderRadius.lg,
    ...shadows.sm,
  },
  addonsTitle: {
    fontSize: fontSize.lg,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[900],
    marginBottom: spacing.md,
  },
  addonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  addonInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  addonName: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Medium',
    color: colors.neutral[700],
  },
  addonQty: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[400],
    marginLeft: spacing.sm,
  },
  addonPrice: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[800],
  },
  paymentCard: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.neutral[0],
    borderRadius: borderRadius.lg,
    ...shadows.sm,
  },
  paymentTitle: {
    fontSize: fontSize.lg,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[900],
    marginBottom: spacing.md,
  },
  paymentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  paymentLabel: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
  },
  paymentValue: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Medium',
    color: colors.neutral[700],
  },
  divider: {
    marginVertical: spacing.sm,
  },
  totalLabel: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[900],
  },
  totalValue: {
    fontSize: fontSize.xl,
    fontFamily: 'Inter-Bold',
    color: colors.primary[500],
  },
  paymentMethodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.neutral[100],
  },
  paymentMethodText: {
    flex: 1,
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
    marginLeft: spacing.sm,
  },
  paymentStatus: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.warning[100],
  },
  paymentStatusPaid: {
    backgroundColor: colors.accent[100],
  },
  paymentStatusText: {
    fontSize: fontSize.xs,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[700],
  },
  activityCard: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.neutral[0],
    borderRadius: borderRadius.lg,
    ...shadows.sm,
  },
  activityTitle: {
    fontSize: fontSize.lg,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[900],
    marginBottom: spacing.md,
  },
  activityItem: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  activityDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary[500],
    marginTop: 4,
    marginRight: spacing.md,
  },
  activityContent: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
    paddingBottom: spacing.md,
  },
  activityStatus: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[800],
    marginBottom: 2,
  },
  activityDesc: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
    marginBottom: 4,
  },
  activityTime: {
    fontSize: fontSize.xs,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[400],
  },
  bottomActions: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.neutral[0],
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    paddingBottom: Platform.OS === 'ios' ? 36 : 16,
    borderTopWidth: 1,
    borderTopColor: colors.neutral[100],
    ...shadows.lg,
  },
  contactButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.md,
    marginBottom: spacing.sm,
  },
  contactBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: colors.neutral[100],
    gap: spacing.xs,
  },
  contactBtnText: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[700],
  },
  actionButtons: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  cancelBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm + 4,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.error[50],
    borderWidth: 1,
    borderColor: colors.error[200],
    gap: spacing.xs,
  },
  cancelBtnText: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-SemiBold',
    color: colors.error[500],
  },
  rescheduleBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm + 4,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.primary[500],
    gap: spacing.xs,
  },
  rescheduleBtnText: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[0],
  },
});
