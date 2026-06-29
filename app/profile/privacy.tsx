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
import { ArrowLeft, Shield, Lock, Eye, Database, UserCheck, Bell, Globe, Mail } from 'lucide-react-native';
import { colors, spacing, fontSize, borderRadius, shadows } from '@/theme';
import Animated, { FadeIn } from 'react-native-reanimated';

export default function PrivacyPolicyScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color={colors.neutral[700]} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacy Policy</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Animated.View entering={FadeIn} style={styles.hero}>
          <View style={styles.heroIcon}>
            <Shield size={40} color={colors.primary[500]} />
          </View>
          <Text style={styles.heroTitle}>Your Privacy Matters</Text>
          <Text style={styles.heroSubtitle}>Last updated: January 2024</Text>
        </Animated.View>

        <Animated.View entering={FadeIn.delay(100)} style={styles.section}>
          <Text style={styles.sectionTitle}>1. Information We Collect</Text>
          <Text style={styles.sectionText}>
            We collect information you provide directly to us, such as when you create an account, make a booking, contact customer support, or otherwise interact with our services. This includes:
          </Text>
          <View style={styles.listItem}>
            <Database size={16} color={colors.primary[500]} />
            <Text style={styles.listText}>Name, email address, phone number</Text>
          </View>
          <View style={styles.listItem}>
            <Database size={16} color={colors.primary[500]} />
            <Text style={styles.listText}>Billing and shipping addresses</Text>
          </View>
          <View style={styles.listItem}>
            <Database size={16} color={colors.primary[500]} />
            <Text style={styles.listText}>Payment information (processed securely)</Text>
          </View>
          <View style={styles.listItem}>
            <Database size={16} color={colors.primary[500]} />
            <Text style={styles.listText}>Event preferences and booking history</Text>
          </View>
        </Animated.View>

        <Animated.View entering={FadeIn.delay(200)} style={styles.section}>
          <Text style={styles.sectionTitle}>2. How We Use Your Information</Text>
          <Text style={styles.sectionText}>
            We use the information we collect to provide, maintain, and improve our services:
          </Text>
          <View style={styles.listItem}>
            <UserCheck size={16} color={colors.accent[500]} />
            <Text style={styles.listText}>Process and manage your bookings</Text>
          </View>
          <View style={styles.listItem}>
            <UserCheck size={16} color={colors.accent[500]} />
            <Text style={styles.listText}>Send booking confirmations and updates</Text>
          </View>
          <View style={styles.listItem}>
            <UserCheck size={16} color={colors.accent[500]} />
            <Text style={styles.listText}>Respond to your comments and questions</Text>
          </View>
          <View style={styles.listItem}>
            <UserCheck size={16} color={colors.accent[500]} />
            <Text style={styles.listText}>Send marketing communications (with your consent)</Text>
          </View>
        </Animated.View>

        <Animated.View entering={FadeIn.delay(300)} style={styles.section}>
          <Text style={styles.sectionTitle}>3. Data Security</Text>
          <Text style={styles.sectionText}>
            We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. This includes:
          </Text>
          <View style={styles.listItem}>
            <Lock size={16} color={colors.warning[500]} />
            <Text style={styles.listText}>256-bit SSL encryption for all data transmission</Text>
          </View>
          <View style={styles.listItem}>
            <Lock size={16} color={colors.warning[500]} />
            <Text style={styles.listText}>Secure payment processing via trusted providers</Text>
          </View>
          <View style={styles.listItem}>
            <Lock size={16} color={colors.warning[500]} />
            <Text style={styles.listText}>Regular security audits and updates</Text>
          </View>
        </Animated.View>

        <Animated.View entering={FadeIn.delay(400)} style={styles.section}>
          <Text style={styles.sectionTitle}>4. Information Sharing</Text>
          <Text style={styles.sectionText}>
            We do not sell your personal information. We may share your information with:
          </Text>
          <View style={styles.listItem}>
            <Globe size={16} color={colors.secondary[500]} />
            <Text style={styles.listText}>Service providers who assist in our operations</Text>
          </View>
          <View style={styles.listItem}>
            <Globe size={16} color={colors.secondary[500]} />
            <Text style={styles.listText}>Event partners and vendors for your bookings</Text>
          </View>
          <View style={styles.listItem}>
            <Globe size={16} color={colors.secondary[500]} />
            <Text style={styles.listText}>Legal authorities when required by law</Text>
          </View>
        </Animated.View>

        <Animated.View entering={FadeIn.delay(500)} style={styles.section}>
          <Text style={styles.sectionTitle}>5. Your Rights</Text>
          <Text style={styles.sectionText}>
            You have the right to access, correct, or delete your personal information. You can:
          </Text>
          <View style={styles.listItem}>
            <Eye size={16} color={colors.primary[500]} />
            <Text style={styles.listText}>Request a copy of your data</Text>
          </View>
          <View style={styles.listItem}>
            <Eye size={16} color={colors.primary[500]} />
            <Text style={styles.listText}>Update or correct your information</Text>
          </View>
          <View style={styles.listItem}>
            <Eye size={16} color={colors.primary[500]} />
            <Text style={styles.listText}>Request deletion of your account</Text>
          </View>
          <View style={styles.listItem}>
            <Bell size={16} color={colors.primary[500]} />
            <Text style={styles.listText}>Opt-out of marketing communications</Text>
          </View>
        </Animated.View>

        <Animated.View entering={FadeIn.delay(600)} style={styles.contactCard}>
          <Text style={styles.contactTitle}>Questions about Privacy?</Text>
          <Text style={styles.contactText}>
            If you have any questions about this Privacy Policy, please contact us at:
          </Text>
          <View style={styles.contactRow}>
            <Mail size={18} color={colors.primary[500]} />
            <Text style={styles.contactEmail}>privacy@eventdeco.com</Text>
          </View>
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
    marginBottom: spacing.sm,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  listText: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[600],
    marginLeft: spacing.sm,
    flex: 1,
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
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  contactEmail: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-SemiBold',
    color: colors.primary[500],
    marginLeft: spacing.sm,
  },
});
