import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { CheckCircle, Download, Share2, Home, Calendar, Phone, MessageCircle } from 'lucide-react-native';
import { colors, spacing, fontSize, borderRadius, shadows } from '@/theme';
import { Button } from '@/components/ui';
import { useBookingStore } from '@/store';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
  withTiming,
  FadeIn,
  SlideInUp,
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

export default function BookingSuccessScreen() {
  const router = useRouter();
  const { selectedPackage, eventDate, eventTime, venue, guestCount, calculateTotal, resetBooking } = useBookingStore();

  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    scale.value = withDelay(200, withSpring(1, { damping: 10, stiffness: 100 }));
    opacity.value = withDelay(200, withTiming(1));
  }, []);

  const handleDownloadInvoice = () => {
    alert('Invoice download is mocked. In production, this would generate a PDF.');
  };

  const handleShare = async () => {
    const message = `Event Booked Successfully!\n\nPackage: ${selectedPackage?.title}\nDate: ${eventDate}\nTime: ${eventTime?.label}\nVenue: ${venue}\n\nBooked via Super Tent House`;
    alert(`Share: ${message}`);
  };

  const handleContinue = () => {
    resetBooking();
    router.replace('/(tabs)');
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  if (!selectedPackage) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>No booking found</Text>
        <Button title="Go Home" onPress={() => router.replace('/(tabs)')} style={{ marginTop: spacing.md }} />
      </View>
    );
  }

  const bookingId = `STH${Date.now().toString().slice(-8)}`;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[colors.accent[500], colors.accent[600]]}
        style={styles.headerGradient}
      />

      <View style={styles.content}>
        <Animated.View style={[styles.successIcon, animatedStyle]}>
          <CheckCircle size={64} color={colors.neutral[0]} />
        </Animated.View>

        <Animated.View entering={FadeIn.delay(400)} style={styles.messageContainer}>
          <Text style={styles.successTitle}>Booking Confirmed!</Text>
          <Text style={styles.successMessage}>
            Your event has been booked successfully. Our team will contact you within 24 hours.
          </Text>
        </Animated.View>

        <Animated.View entering={FadeIn.delay(600)} style={styles.bookingCard}>
          <View style={styles.bookingHeader}>
            <Text style={styles.bookingId}>Booking ID: {bookingId}</Text>
            <Animated.View entering={FadeIn.delay(1000)} style={styles.qrCode}>
              <View style={styles.qrPlaceholder}>
                <Text style={styles.qrText}>QR</Text>
              </View>
            </Animated.View>
          </View>

          <View style={styles.divider} />

          <Text style={styles.packageTitle}>{selectedPackage.title}</Text>

          <View style={styles.detailRow}>
            <Calendar size={16} color={colors.primary[500]} />
            <Text style={styles.detailLabel}>Event Date</Text>
            <Text style={styles.detailValue}>
              {new Date(eventDate).toLocaleDateString('en-IN', {
                weekday: 'short',
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Calendar size={16} color={colors.primary[500]} />
            <Phone size={16} color={colors.neutral[400]} />
            <Text style={styles.detailLabel}>Time</Text>
            <Text style={styles.detailValue}>{eventTime?.label}</Text>
          </View>

          <View style={styles.detailRow}>
            <MessageCircle size={16} color={colors.primary[500]} />
            <Text style={styles.detailLabel}>Venue</Text>
            <Text style={styles.detailValue} numberOfLines={1}>{venue}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Amount Paid</Text>
            <Text style={styles.totalValue}>{formatPrice(calculateTotal())}</Text>
          </View>

          <Animated.View entering={SlideInUp.delay(800)} style={styles.actionButtons}>
            <TouchableOpacity style={styles.actionButton} onPress={handleDownloadInvoice}>
              <Download size={20} color={colors.neutral[600]} />
              <Text style={styles.actionText}>Invoice</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
              <Share2 size={20} color={colors.neutral[600]} />
              <Text style={styles.actionText}>Share</Text>
            </TouchableOpacity>
          </Animated.View>
        </Animated.View>

        <View style={styles.supportSection}>
          <Text style={styles.supportTitle}>Need Help?</Text>
          <View style={styles.supportButtons}>
            <TouchableOpacity style={styles.supportButton}>
              <Phone size={16} color={colors.primary[500]} />
              <Text style={styles.supportText}>Call Support</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.supportButton}>
              <MessageCircle size={16} color={colors.accent[500]} />
              <Text style={styles.supportText}>WhatsApp</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <Animated.View entering={FadeIn.delay(1000)} style={styles.footer}>
        <Button
          title="Continue Browsing"
          onPress={handleContinue}
          icon={<Home size={18} color={colors.neutral[0]} />}
          iconPosition="left"
          fullWidth
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral[50],
  },
  errorText: {
    fontSize: fontSize.lg,
    fontFamily: 'Inter-Medium',
    color: colors.neutral[500],
    textAlign: 'center',
  },
  headerGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 200,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: Platform.OS === 'ios' ? 80 : 60,
  },
  successIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.accent[500],
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: spacing.lg,
    ...shadows.xl,
    shadowColor: colors.accent[500],
    shadowOpacity: 0.4,
    shadowRadius: 20,
  },
  messageContainer: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  successTitle: {
    fontSize: fontSize.xxl,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[900],
  },
  successMessage: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
    textAlign: 'center',
    marginTop: spacing.sm,
    lineHeight: 22,
  },
  bookingCard: {
    backgroundColor: colors.neutral[0],
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    ...shadows.lg,
  },
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bookingId: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[500],
  },
  qrCode: {
    width: 60,
    height: 60,
    borderRadius: spacing.xs,
    backgroundColor: colors.neutral[50],
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: colors.neutral[200],
  },
  qrPlaceholder: {
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrText: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[400],
  },
  divider: {
    height: 1,
    backgroundColor: colors.neutral[200],
    marginVertical: spacing.md,
  },
  packageTitle: {
    fontSize: fontSize.lg,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[800],
    marginBottom: spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  detailLabel: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Medium',
    color: colors.neutral[500],
    marginLeft: spacing.xs,
    flex: 1,
  },
  detailValue: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[800],
    flex: 1,
    textAlign: 'right',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 0,
  },
  totalLabel: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[700],
  },
  totalValue: {
    fontSize: fontSize.xl,
    fontFamily: 'Inter-Bold',
    color: colors.primary[500],
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.md,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    backgroundColor: colors.neutral[50],
    borderRadius: borderRadius.full,
    marginHorizontal: spacing.sm,
  },
  actionText: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Medium',
    color: colors.neutral[600],
    marginLeft: spacing.xs,
  },
  supportSection: {
    marginTop: spacing.lg,
    alignItems: 'center',
  },
  supportTitle: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-Medium',
    color: colors.neutral[600],
    marginBottom: spacing.sm,
  },
  supportButtons: {
    flexDirection: 'row',
  },
  supportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.neutral[0],
    borderRadius: borderRadius.full,
    marginHorizontal: spacing.xs,
    ...shadows.sm,
  },
  supportText: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[700],
    marginLeft: spacing.xs,
  },
  footer: {
    padding: spacing.lg,
    paddingBottom: Platform.OS === 'ios' ? 34 : spacing.lg,
    backgroundColor: colors.neutral[0],
    borderTopWidth: 1,
    borderTopColor: colors.neutral[100],
  },
});
