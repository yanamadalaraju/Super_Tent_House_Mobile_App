import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, FileText, Check, AlertTriangle, CreditCard, Calendar, X } from 'lucide-react-native';
import { colors, spacing, fontSize, borderRadius, shadows } from '@/theme';
import Animated, { FadeIn } from 'react-native-reanimated';

export default function TermsConditionsScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color={colors.neutral[700]} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Terms & Conditions</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Animated.View entering={FadeIn} style={styles.hero}>
          <View style={styles.heroIcon}>
            <FileText size={40} color={colors.primary[500]} />
          </View>
          <Text style={styles.heroTitle}>Terms of Service</Text>
          <Text style={styles.heroSubtitle}>Last updated: January 2024</Text>
        </Animated.View>

        <Animated.View entering={FadeIn.delay(100)} style={styles.section}>
          <Text style={styles.sectionTitle}>1. Acceptance of Terms</Text>
          <Text style={styles.sectionText}>
            By accessing or using our services, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
          </Text>
        </Animated.View>

        <Animated.View entering={FadeIn.delay(200)} style={styles.section}>
          <Text style={styles.sectionTitle}>2. Booking & Services</Text>
          <Text style={styles.sectionText}>
            All bookings are subject to availability. Once a booking is confirmed, the following terms apply:
          </Text>
          <View style={styles.listItem}>
            <Calendar size={16} color={colors.primary[500]} />
            <Text style={styles.listText}>Event date must be confirmed at least 72 hours in advance</Text>
          </View>
          <View style={styles.listItem}>
            <Calendar size={16} color={colors.primary[500]} />
            <Text style={styles.listText}>Changes to bookings must be requested 48 hours before the event</Text>
          </View>
          <View style={styles.listItem}>
            <Calendar size={16} color={colors.primary[500]} />
            <Text style={styles.listText}>Final guest count must be confirmed 24 hours before the event</Text>
          </View>
        </Animated.View>

        <Animated.View entering={FadeIn.delay(300)} style={styles.section}>
          <Text style={styles.sectionTitle}>3. Payment Terms</Text>
          <Text style={styles.sectionText}>
            Payment for services must be made at the time of booking unless otherwise arranged:
          </Text>
          <View style={styles.listItem}>
            <CreditCard size={16} color={colors.accent[500]} />
            <Text style={styles.listText}>A booking is only confirmed upon successful payment</Text>
          </View>
          <View style={styles.listItem}>
            <CreditCard size={16} color={colors.accent[500]} />
            <Text style={styles.listText}>All prices are in Indian Rupees (INR) and include applicable taxes</Text>
          </View>
          <View style={styles.listItem}>
            <CreditCard size={16} color={colors.accent[500]} />
            <Text style={styles.listText}>Payment methods include UPI, cards, net banking, and wallets</Text>
          </View>
        </Animated.View>

        <Animated.View entering={FadeIn.delay(400)} style={styles.section}>
          <Text style={styles.sectionTitle}>4. Cancellation Policy</Text>
          <View style={styles.highlightBox}>
            <AlertTriangle size={20} color={colors.warning[500]} />
            <View style={styles.highlightContent}>
              <Text style={styles.highlightTitle}>Cancellation Timeline</Text>
              <Text style={styles.highlightText}>
                More than 7 days before event: Full refund{'\n'}
                3-7 days before event: 50% refund{'\n'}
                Less than 48 hours: No refund
              </Text>
            </View>
          </View>
          <Text style={styles.sectionText}>
            Cancellations must be submitted in writing via email or through the app. Refunds will be processed within 5-7 business days.
          </Text>
        </Animated.View>

        <Animated.View entering={FadeIn.delay(500)} style={styles.section}>
          <Text style={styles.sectionTitle}>5. Service Delivery</Text>
          <Text style={styles.sectionText}>
            Our team will arrive at the venue at the agreed time. Service delivery includes:
          </Text>
          <View style={styles.listItem}>
            <Check size={16} color={colors.accent[500]} />
            <Text style={styles.listText}>Setup of all included decoration items</Text>
          </View>
          <View style={styles.listItem}>
            <Check size={16} color={colors.accent[500]} />
            <Text style={styles.listText}>Professional installation by trained staff</Text>
          </View>
          <View style={styles.listItem}>
            <Check size={16} color={colors.accent[500]} />
            <Text style={styles.listText}>Dismantling and cleanup after the event</Text>
          </View>
          <View style={styles.listItem}>
            <Check size={16} color={colors.accent[500]} />
            <Text style={styles.listText}>Coordination with venue management</Text>
          </View>
        </Animated.View>

        <Animated.View entering={FadeIn.delay(600)} style={styles.section}>
          <Text style={styles.sectionTitle}>6. Liability</Text>
          <Text style={styles.sectionText}>
            We are not liable for any indirect, incidental, or consequential damages arising from our services. Our liability is limited to the total amount paid for the booking. We are not responsible for:
          </Text>
          <View style={styles.listItem}>
            <X size={16} color={colors.error[500]} />
            <Text style={styles.listText}>Delays caused by venue restrictions or third parties</Text>
          </View>
          <View style={styles.listItem}>
            <X size={16} color={colors.error[500]} />
            <Text style={styles.listText}>Damage caused by guests or venue conditions</Text>
          </View>
          <View style={styles.listItem}>
            <X size={16} color={colors.error[500]} />
            <Text style={styles.listText}>Weather-related issues for outdoor events</Text>
          </View>
        </Animated.View>

        <Animated.View entering={FadeIn.delay(700)} style={styles.section}>
          <Text style={styles.sectionTitle}>7. Force Majeure</Text>
          <Text style={styles.sectionText}>
            We shall not be held responsible for any failure or delay in performing our obligations due to circumstances beyond our reasonable control, including natural disasters, government actions, pandemics, or other unforeseeable events.
          </Text>
        </Animated.View>

        <Animated.View entering={FadeIn.delay(800)} style={styles.section}>
          <Text style={styles.sectionTitle}>8. Intellectual Property</Text>
          <Text style={styles.sectionText}>
            All content, designs, and images on our platform are our property or licensed to us. You may not reproduce, distribute, or use any content without our written permission.
          </Text>
        </Animated.View>

        <Animated.View entering={FadeIn.delay(900)} style={styles.section}>
          <Text style={styles.sectionTitle}>9. Governing Law</Text>
          <Text style={styles.sectionText}>
            These terms are governed by the laws of India. Any disputes shall be resolved through arbitration in Mumbai, Maharashtra.
          </Text>
        </Animated.View>

        <Animated.View entering={FadeIn.delay(1000)} style={styles.contactCard}>
          <Text style={styles.contactTitle}>Questions about Terms?</Text>
          <Text style={styles.contactText}>
            For any questions about these Terms & Conditions, please contact us at:
          </Text>
          <Text style={styles.contactEmail}>legal@eventdeco.com</Text>
        </Animated.View>

        <View style={{ height: 100 }} />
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  headerTitle: {
    fontSize: fontSize.lg,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[900],
  },
  placeholder: {
    width: 40,
  },
  scrollContent: {
    padding: spacing.md,
  },
  hero: {
    alignItems: 'center',
    marginBottom: spacing.xl,
    paddingVertical: spacing.lg,
  },
  heroIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary[50],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  heroTitle: {
    fontSize: fontSize.xl,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[900],
    marginBottom: 4,
  },
  heroSubtitle: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
  },
  section: {
    backgroundColor: colors.neutral[0],
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  sectionTitle: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[900],
    marginBottom: spacing.sm,
  },
  sectionText: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[600],
    lineHeight: 22,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: spacing.xs,
  },
  listText: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[600],
    marginLeft: spacing.sm,
    flex: 1,
    lineHeight: 20,
  },
  highlightBox: {
    flexDirection: 'row',
    backgroundColor: colors.warning[50],
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.warning[200],
  },
  highlightContent: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  highlightTitle: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-SemiBold',
    color: colors.warning[700],
    marginBottom: 4,
  },
  highlightText: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.warning[600],
    lineHeight: 20,
  },
  contactCard: {
    backgroundColor: colors.primary[50],
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.primary[100],
  },
  contactTitle: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[900],
    marginBottom: 4,
  },
  contactText: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[600],
    marginBottom: spacing.sm,
  },
  contactEmail: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-SemiBold',
    color: colors.primary[500],
  },
});
