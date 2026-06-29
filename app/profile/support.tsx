import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Platform,
  TextInput,
  KeyboardAvoidingView,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  Phone,
  Mail,
  MessageCircle,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Send,
  Clock,
  MapPin,
} from 'lucide-react-native';
import { colors, spacing, fontSize, borderRadius, shadows } from '@/theme';
import { Button } from '@/components/ui';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

const faqs: FAQItem[] = [
  {
    id: '1',
    question: 'How do I book a package?',
    answer: 'Browse our categories, select a package, choose your event date and time, fill in venue details, add any services you want, and complete the payment. You will receive a confirmation instantly.',
    category: 'booking',
  },
  {
    id: '2',
    question: 'Can I cancel my booking?',
    answer: 'Yes, you can cancel your booking up to 48 hours before the event for a full refund. Cancellations within 48 hours may incur a cancellation fee. Please contact support for assistance.',
    category: 'booking',
  },
  {
    id: '3',
    question: 'What payment methods do you accept?',
    answer: 'We accept UPI (GPay, PhonePe, Paytm), Credit/Debit cards, Net Banking, and popular wallets. Cash on delivery is available for select packages.',
    category: 'payment',
  },
  {
    id: '4',
    question: 'How do I reschedule my booking?',
    answer: 'To reschedule, please contact our support team at least 72 hours before your event. We will check availability and update your booking accordingly.',
    category: 'booking',
  },
  {
    id: '5',
    question: 'What is included in the package price?',
    answer: 'Each package includes detailed inclusions listed on the package page. Generally, it covers setup, decoration items, labor, and dismantling. Add-ons can be purchased separately.',
    category: 'packages',
  },
  {
    id: '6',
    question: 'How do I track my booking status?',
    answer: 'You can track your booking in real-time from the Bookings section. You will see the status progression from confirmation to team assignment to completion.',
    category: 'tracking',
  },
  {
    id: '7',
    question: 'Do you provide services outside my city?',
    answer: 'We currently operate in major cities across India. Enter your location during booking to check availability. Additional travel charges may apply for remote areas.',
    category: 'service',
  },
  {
    id: '8',
    question: 'What if I am not satisfied with the service?',
    answer: 'Your satisfaction is our priority. If you are not happy with the service, contact us within 24 hours. We will work to resolve the issue or provide appropriate compensation.',
    category: 'service',
  },
];

export default function SupportScreen() {
  const router = useRouter();
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);
  const [showContactForm, setShowContactForm] = useState(false);
  const [contactForm, setContactForm] = useState({
    subject: '',
    message: '',
  });
  const [sending, setSending] = useState(false);

  const handleCall = () => {
    Linking.openURL('tel:+919876543210');
  };

  const handleEmail = () => {
    Linking.openURL('mailto:support@eventdeco.com');
  };

  const handleWhatsApp = () => {
    Linking.openURL('whatsapp://send?phone=919876543210&text=Hi, I need support');
  };

  const toggleFaq = (id: string) => {
    setExpandedFaq(expandedFaq === id ? null : id);
  };

  const handleSubmitTicket = async () => {
    if (!contactForm.subject.trim() || !contactForm.message.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    setSending(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setSending(false);
    setShowContactForm(false);
    setContactForm({ subject: '', message: '' });
    Alert.alert('Success', 'Your support ticket has been submitted. Our team will contact you shortly.');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color={colors.neutral[700]} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help & Support</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Quick Actions */}
        <Animated.View entering={FadeIn} style={styles.quickActions}>
          <TouchableOpacity style={styles.quickActionCard} onPress={handleCall}>
            <View style={[styles.quickActionIcon, { backgroundColor: colors.primary[50] }]}>
              <Phone size={24} color={colors.primary[500]} />
            </View>
            <Text style={styles.quickActionTitle}>Call Us</Text>
            <Text style={styles.quickActionValue}>+91 98765 43210</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.quickActionCard} onPress={handleWhatsApp}>
            <View style={[styles.quickActionIcon, { backgroundColor: colors.accent[50] }]}>
              <MessageCircle size={24} color={colors.accent[500]} />
            </View>
            <Text style={styles.quickActionTitle}>WhatsApp</Text>
            <Text style={styles.quickActionValue}>Quick Support</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.quickActionCard} onPress={handleEmail}>
            <View style={[styles.quickActionIcon, { backgroundColor: colors.secondary[50] }]}>
              <Mail size={24} color={colors.secondary[500]} />
            </View>
            <Text style={styles.quickActionTitle}>Email</Text>
            <Text style={styles.quickActionValue}>support@eventdeco.com</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Working Hours */}
        <Animated.View entering={FadeIn.delay(100)} style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Clock size={20} color={colors.primary[500]} />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Working Hours</Text>
              <Text style={styles.infoValue}>Mon - Sat: 9 AM - 8 PM</Text>
              <Text style={styles.infoValue}>Sunday: 10 AM - 6 PM</Text>
            </View>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoRow}>
            <MapPin size={20} color={colors.primary[500]} />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Office Address</Text>
              <Text style={styles.infoValue}>123 Business Park, Mumbai</Text>
              <Text style={styles.infoValue}>Maharashtra - 400001</Text>
            </View>
          </View>
        </Animated.View>

        {/* FAQ Section */}
        <Animated.View entering={FadeIn.delay(200)} style={styles.faqSection}>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          <Text style={styles.sectionSubtitle}>
            Find quick answers to common questions
          </Text>

          {faqs.map((faq) => (
            <TouchableOpacity
              key={faq.id}
              style={styles.faqCard}
              onPress={() => toggleFaq(faq.id)}
              activeOpacity={0.9}
            >
              <View style={styles.faqHeader}>
                <HelpCircle size={18} color={colors.primary[500]} />
                <Text style={styles.faqQuestion}>{faq.question}</Text>
                {expandedFaq === faq.id ? (
                  <ChevronUp size={18} color={colors.neutral[400]} />
                ) : (
                  <ChevronDown size={18} color={colors.neutral[400]} />
                )}
              </View>
              {expandedFaq === faq.id && (
                <Animated.View entering={SlideInDown}>
                  <Text style={styles.faqAnswer}>{faq.answer}</Text>
                </Animated.View>
              )}
            </TouchableOpacity>
          ))}
        </Animated.View>

        {/* Contact Form */}
        <Animated.View entering={FadeIn.delay(300)} style={styles.contactSection}>
          <Text style={styles.sectionTitle}>Still need help?</Text>
          <Text style={styles.sectionSubtitle}>
            Submit a support ticket and we will get back to you within 24 hours
          </Text>

          <Button
            title={showContactForm ? 'Cancel' : 'Submit a Ticket'}
            onPress={() => setShowContactForm(!showContactForm)}
            variant={showContactForm ? 'outline' : 'primary'}
            fullWidth
            style={styles.toggleFormBtn}
          />

          {showContactForm && (
            <Animated.View entering={SlideInDown} style={styles.contactForm}>
              <Text style={styles.inputLabel}>Subject</Text>
              <TextInput
                style={styles.input}
                placeholder="What is your issue about?"
                placeholderTextColor={colors.neutral[400]}
                value={contactForm.subject}
                onChangeText={(text) => setContactForm({ ...contactForm, subject: text })}
              />

              <Text style={styles.inputLabel}>Message</Text>
              <TextInput
                style={[styles.input, styles.inputMultiline]}
                placeholder="Describe your issue in detail..."
                placeholderTextColor={colors.neutral[400]}
                multiline
                numberOfLines={5}
                value={contactForm.message}
                onChangeText={(text) => setContactForm({ ...contactForm, message: text })}
              />

              <Button
                title={sending ? 'Sending...' : 'Submit Ticket'}
                onPress={handleSubmitTicket}
                loading={sending}
                fullWidth
              />
            </Animated.View>
          )}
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
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  quickActionCard: {
    flex: 1,
    backgroundColor: colors.neutral[0],
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    alignItems: 'center',
    ...shadows.sm,
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  quickActionTitle: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[800],
    marginBottom: 2,
  },
  quickActionValue: {
    fontSize: fontSize.xs,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
    textAlign: 'center',
  },
  infoCard: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    backgroundColor: colors.neutral[0],
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.sm,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  infoContent: {
    marginLeft: spacing.md,
    flex: 1,
  },
  infoLabel: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[800],
    marginBottom: 4,
  },
  infoValue: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
  },
  infoDivider: {
    height: 1,
    backgroundColor: colors.neutral[100],
    marginVertical: spacing.md,
  },
  faqSection: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[900],
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
    marginBottom: spacing.md,
  },
  faqCard: {
    backgroundColor: colors.neutral[0],
    borderRadius: borderRadius.lg,
    marginBottom: spacing.sm,
    padding: spacing.md,
    ...shadows.sm,
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  faqQuestion: {
    flex: 1,
    fontSize: fontSize.md,
    fontFamily: 'Inter-Medium',
    color: colors.neutral[800],
    marginHorizontal: spacing.sm,
  },
  faqAnswer: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[600],
    lineHeight: 22,
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.neutral[100],
  },
  contactSection: {
    paddingHorizontal: spacing.md,
  },
  toggleFormBtn: {
    marginBottom: spacing.md,
  },
  contactForm: {
    backgroundColor: colors.neutral[0],
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.sm,
  },
  inputLabel: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Medium',
    color: colors.neutral[700],
    marginBottom: spacing.sm,
  },
  input: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[900],
    backgroundColor: colors.neutral[50],
    borderWidth: 1,
    borderColor: colors.neutral[200],
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  inputMultiline: {
    height: 120,
    textAlignVertical: 'top',
  },
});
