import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, fontSize, borderRadius } from '@/theme';
import { Button, Input } from '@/components/ui';
import { ArrowLeft } from 'lucide-react-native';
import Animated, { FadeIn, SlideInUp } from 'react-native-reanimated';

interface ForgotPasswordScreenProps {
  onBack: () => void;
  onOtpSent: (email: string) => void;
}

export function ForgotPasswordScreen({ onBack, onOtpSent }: ForgotPasswordScreenProps) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSendOtp = async () => {
    if (!email) {
      setError('Please enter your email');
      return;
    }

    setError('');
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setLoading(false);
    onOtpSent(email);
  };

  return (
    <LinearGradient
      colors={[colors.neutral[900], colors.neutral[800]]}
      style={styles.container}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <ArrowLeft size={24} color={colors.neutral[0]} />
        </TouchableOpacity>

        <Animated.View entering={FadeIn.delay(200)} style={styles.header}>
          <Text style={styles.title}>Forgot Password?</Text>
          <Text style={styles.subtitle}>
            Enter your email address and we'll send you a verification code
          </Text>
        </Animated.View>

        <Animated.View entering={SlideInUp.delay(400)} style={styles.form}>
          <Input
            label="Email"
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          {error ? (
            <Text style={styles.errorText}>{error}</Text>
          ) : null}

          <Button
            title="Send Verification Code"
            onPress={handleSendOtp}
            loading={loading}
            fullWidth
            style={styles.sendButton}
          />
        </Animated.View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

interface OtpVerificationScreenProps {
  email: string;
  onBack: () => void;
  onVerified: () => void;
}

export function OtpVerificationScreen({ email, onBack, onVerified }: OtpVerificationScreenProps) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleOtpChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 5) {
      const nextInput = index + 1;
    }
  };

  const handleVerify = async () => {
    const otpValue = otp.join('');
    if (otpValue.length !== 6) {
      setError('Please enter complete OTP');
      return;
    }

    setError('');
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setLoading(false);

    if (otpValue === '123456') {
      onVerified();
    } else {
      setError('Invalid OTP. Use: 123456');
    }
  };

  return (
    <LinearGradient
      colors={[colors.neutral[900], colors.neutral[800]]}
      style={styles.container}
    >
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <ArrowLeft size={24} color={colors.neutral[0]} />
      </TouchableOpacity>

      <Animated.View entering={FadeIn.delay(200)} style={styles.header}>
        <Text style={styles.title}>Verify OTP</Text>
        <Text style={styles.subtitle}>
          Enter the 6-digit code sent to {email}
        </Text>
      </Animated.View>

      <Animated.View entering={SlideInUp.delay(400)} style={styles.form}>
        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <View key={index} style={styles.otpInputContainer}>
              <Input
                placeholder="-"
                value={digit}
                onChangeText={(text) => handleOtpChange(text.slice(-1), index)}
                keyboardType="numeric"
                inputStyle={styles.otpInput}
                containerStyle={styles.otpInputWrapper}
              />
            </View>
          ))}
        </View>

        {error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : null}

        <Button
          title="Verify"
          onPress={handleVerify}
          loading={loading}
          fullWidth
          style={styles.verifyButton}
        />

        <TouchableOpacity style={styles.resendContainer}>
          <Text style={styles.resendText}>Didn't receive code? </Text>
          <Text style={styles.resendLink}>Resend OTP</Text>
        </TouchableOpacity>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: Platform.OS === 'ios' ? 100 : 80,
  },
  backButton: {
    marginBottom: spacing.lg,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    marginBottom: spacing.xl,
  },
  title: {
    fontSize: fontSize.xxl,
    fontWeight: '700',
    color: colors.neutral[0],
  },
  subtitle: {
    fontSize: fontSize.md,
    color: colors.neutral[400],
    marginTop: spacing.sm,
    lineHeight: 22,
  },
  form: {
    backgroundColor: colors.neutral[0],
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
  },
  sendButton: {
    marginTop: spacing.sm,
  },
  errorText: {
    color: colors.error[500],
    fontSize: fontSize.sm,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  otpInputContainer: {
    flex: 1,
    marginHorizontal: 4,
  },
  otpInputWrapper: {
    marginBottom: 0,
  },
  otpInput: {
    textAlign: 'center',
    fontSize: 24,
    fontWeight: '600',
  },
  verifyButton: {
    marginTop: spacing.sm,
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.lg,
  },
  resendText: {
    color: colors.neutral[500],
    fontSize: fontSize.sm,
  },
  resendLink: {
    color: colors.primary[500],
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
});
