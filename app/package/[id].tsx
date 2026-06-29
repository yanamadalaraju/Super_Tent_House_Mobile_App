import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  Dimensions,
  Platform,
  Share,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ArrowLeft,
  Heart,
  Share2,
  Star,
  Users,
  Clock,
  Check,
  ChevronRight,
  Calendar,
  MapPin,
  Phone,
  MessageCircle,
} from 'lucide-react-native';
import { colors, spacing, fontSize, borderRadius, shadows } from '@/theme';
import { Button, Badge, Divider } from '@/components/ui';
import { packages, mockReviews, addOnServices } from '@/mock';
import { useWishlistStore, useBookingStore } from '@/store';
import { Package } from '@/types';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  FadeIn,
  SlideInUp,
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

export default function PackageDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlistStore();
  const { setPackage } = useBookingStore();

  const [pkg, setPkg] = useState<Package | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const found = packages.find((p) => p.id === id);
    if (found) {
      setPkg(found);
    }
    setLoading(false);
  }, [id]);

  const isWishlisted = pkg ? isInWishlist(pkg.id) : false;

  const handleWishlistToggle = () => {
    if (pkg) {
      if (isWishlisted) {
        removeFromWishlist(pkg.id);
      } else {
        addToWishlist(pkg);
      }
    }
  };

  const handleShare = async () => {
    if (pkg) {
      await Share.share({
        message: `Check out ${pkg.title}! Get premium event decoration at Super Tent House.\n\nRs.${pkg.price.toLocaleString('en-IN')}`,
      });
    }
  };

  const handleBookNow = () => {
    if (pkg) {
      setPackage(pkg);
      router.push(`/booking/${id}`);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary[500]} />
      </View>
    );
  }

  if (!pkg) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>Package not found</Text>
        <Button title="Go Back" onPress={() => router.back()} style={{ marginTop: spacing.md }} />
      </View>
    );
  }

  const relatedPackages = packages.filter((p) => p.category === pkg.category && p.id !== pkg.id).slice(0, 4);

  const reviews = mockReviews.filter((r) => r.packageId === pkg.id);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <View style={styles.container}>
      <View style={styles.imageCarousel}>
        <FlatList
          data={pkg.images}
          keyExtractor={(item, index) => index.toString()}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(e) =>
            setCurrentImageIndex(
              Math.round(e.nativeEvent.contentOffset.x / width)
            )
          }
          renderItem={({ item }) => (
            <Image source={{ uri: item }} style={styles.image} />
          )}
        />
        <LinearGradient
          colors={['rgba(0,0,0,0.5)', 'transparent']}
          style={styles.headerGradient}
        >
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => router.back()}
          >
            <ArrowLeft size={24} color={colors.neutral[0]} />
          </TouchableOpacity>
          <View style={styles.headerButtons}>
            <TouchableOpacity style={styles.headerButton} onPress={handleShare}>
              <Share2 size={22} color={colors.neutral[0]} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.headerButton}
              onPress={handleWishlistToggle}
            >
              <Heart
                size={22}
                color={isWishlisted ? colors.error[500] : colors.neutral[0]}
                fill={isWishlisted ? colors.error[500] : 'transparent'}
              />
            </TouchableOpacity>
          </View>
        </LinearGradient>
        <View style={styles.imageIndicator}>
          <Text style={styles.indicatorText}>
            {currentImageIndex + 1} / {pkg.images.length}
          </Text>
        </View>
        {pkg.discount > 0 && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>{pkg.discount}% OFF</Text>
          </View>
        )}
      </View>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View entering={FadeIn.delay(100)} style={styles.mainContent}>
          <View style={styles.titleSection}>
            <View style={styles.categoryRow}>
              <Badge
                text={pkg.type.toUpperCase()}
                variant={pkg.type === 'luxury' ? 'primary' : pkg.type === 'premium' ? 'info' : 'default'}
              />
              {pkg.trending && (
                <Badge text="Trending" variant="warning" style={{ marginLeft: spacing.sm }} />
              )}
            </View>
            <Text style={styles.title}>{pkg.title}</Text>
            <View style={styles.ratingRow}>
              <Star size={16} color={colors.warning[400]} fill={colors.warning[400]} />
              <Text style={styles.rating}>{pkg.rating}</Text>
              <Text style={styles.reviewCount}>({pkg.reviewCount} reviews)</Text>
              <Text style={styles.divider}>|</Text>
              <Users size={16} color={colors.neutral[400]} />
              <Text style={styles.guestLimit}>Up to {pkg.guestLimit} guests</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About this Package</Text>
            <Text style={styles.description}>{pkg.description}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>What's Included</Text>
            <View style={styles.includedContainer}>
              {pkg.includedServices.map((service, index) => (
                <View key={index} style={styles.includedItem}>
                  <View style={styles.checkCircle}>
                    <Check size={14} color={colors.accent[600]} />
                  </View>
                  <Text style={styles.includedText}>{service}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.detailsGrid}>
              <View style={styles.detailItem}>
                <Users size={20} color={colors.primary[500]} />
                <Text style={styles.detailLabel}>Guest Capacity</Text>
                <Text style={styles.detailValue}>{pkg.guestLimit} guests</Text>
              </View>
              <View style={styles.detailItem}>
                <Clock size={20} color={colors.primary[500]} />
                <Text style={styles.detailLabel}>Duration</Text>
                <Text style={styles.detailValue}>{pkg.duration}</Text>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Customer Reviews</Text>
              <TouchableOpacity>
                <Text style={styles.seeAllText}>See All</Text>
              </TouchableOpacity>
            </View>
            {reviews.length > 0 ? (
              reviews.map((review) => (
                <View key={review.id} style={styles.reviewCard}>
                  <View style={styles.reviewHeader}>
                    {review.userAvatar && (
                      <Image source={{ uri: review.userAvatar }} style={styles.avatar} />
                    )}
                    <View style={styles.reviewMeta}>
                      <Text style={styles.reviewerName}>{review.userName}</Text>
                      <View style={styles.ratingStars}>
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={12}
                            color={i < review.rating ? colors.warning[400] : colors.neutral[300]}
                            fill={i < review.rating ? colors.warning[400] : 'transparent'}
                          />
                        ))}
                      </View>
                    </View>
                    <Text style={styles.reviewDate}>
                      {new Date(review.date).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                    </Text>
                  </View>
                  <Text style={styles.reviewText}>{review.comment}</Text>
                </View>
              ))
            ) : (
              <Text style={styles.noReviews}>No reviews yet. Be the first to review!</Text>
            )}
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Available Add-ons</Text>
            </View>
            {addOnServices.slice(0, 4).map((addon) => (
              <View key={addon.id} style={styles.addonItem}>
                <Text style={styles.addonName}>{addon.name}</Text>
                <Text style={styles.addonPrice}>
                  + {formatPrice(addon.price)}/{addon.unit}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.contactSection}>
            <Text style={styles.sectionTitle}>Need Help?</Text>
            <View style={styles.contactButtons}>
              <TouchableOpacity style={styles.contactButton}>
                <Phone size={18} color={colors.primary[500]} />
                <Text style={styles.contactText}>Call Us</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.contactButton}>
                <MessageCircle size={18} color={colors.accent[500]} />
                <Text style={styles.contactText}>WhatsApp</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Animated.View>
      </ScrollView>

      <Animated.View entering={SlideInUp} style={styles.footer}>
        <View style={styles.pricing}>
          <Text style={styles.priceLabel}>Price from</Text>
          <View style={styles.priceRow}>
            <Text style={styles.price}>{formatPrice(pkg.price)}</Text>
            {pkg.originalPrice > pkg.price && (
              <Text style={styles.originalPrice}>{formatPrice(pkg.originalPrice)}</Text>
            )}
          </View>
        </View>
        <Button
          title="Book Now"
          onPress={handleBookNow}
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.neutral[50],
  },
  errorText: {
    fontSize: fontSize.lg,
    fontFamily: 'Inter-Medium',
    color: colors.neutral[500],
  },
  imageCarousel: {
    position: 'relative',
    height: 300,
  },
  image: {
    width,
    height: 300,
    resizeMode: 'cover',
  },
  headerGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: spacing.xl,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerButtons: {
    flexDirection: 'row',
  },
  imageIndicator: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
  },
  indicatorText: {
    color: colors.neutral[0],
    fontSize: fontSize.xs,
    fontFamily: 'Inter-Medium',
  },
  discountBadge: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 110 : 90,
    left: spacing.md,
    backgroundColor: colors.error[500],
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.sm,
  },
  discountText: {
    color: colors.neutral[0],
    fontSize: fontSize.xs,
    fontFamily: 'Inter-Bold',
  },
  content: {
    flex: 1,
    backgroundColor: colors.neutral[50],
    borderTopLeftRadius: spacing.lg,
    borderTopRightRadius: spacing.lg,
    marginTop: -spacing.lg,
  },
  mainContent: {
    padding: spacing.md,
  },
  titleSection: {
    paddingTop: spacing.md,
  },
  categoryRow: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: fontSize.xxl,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[900],
    marginBottom: spacing.sm,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[700],
    marginLeft: 4,
  },
  reviewCount: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[400],
    marginLeft: 4,
  },
  divider: {
    color: colors.neutral[300],
    marginHorizontal: spacing.sm,
  },
  guestLimit: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
    marginLeft: 4,
  },
  section: {
    marginTop: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[800],
    marginBottom: spacing.sm,
  },
  seeAllText: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Medium',
    color: colors.primary[500],
  },
  description: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[600],
    lineHeight: 24,
  },
  includedContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing.sm,
  },
  includedItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '50%',
    marginBottom: spacing.sm,
  },
  checkCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.accent[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  includedText: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[700],
    flex: 1,
  },
  detailsGrid: {
    flexDirection: 'row',
    backgroundColor: colors.neutral[0],
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    ...shadows.sm,
  },
  detailItem: {
    flex: 1,
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: fontSize.xs,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
    marginTop: spacing.xs,
  },
  detailValue: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[800],
    marginTop: 2,
  },
  reviewCard: {
    backgroundColor: colors.neutral[0],
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginTop: spacing.sm,
    ...shadows.sm,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: spacing.sm,
  },
  reviewMeta: {
    flex: 1,
  },
  reviewerName: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[800],
  },
  ratingStars: {
    flexDirection: 'row',
    marginTop: 2,
  },
  reviewDate: {
    fontSize: fontSize.xs,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[400],
  },
  reviewText: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[600],
    marginTop: spacing.sm,
    lineHeight: 20,
  },
  noReviews: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[400],
    fontStyle: 'italic',
  },
  addonItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.neutral[0],
    borderRadius: borderRadius.sm,
    padding: spacing.sm,
    marginBottom: spacing.xs,
  },
  addonName: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Medium',
    color: colors.neutral[700],
  },
  addonPrice: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-SemiBold',
    color: colors.primary[500],
  },
  contactSection: {
    paddingBottom: 120,
  },
  contactButtons: {
    flexDirection: 'row',
    marginTop: spacing.sm,
  },
  contactButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.neutral[0],
    paddingVertical: spacing.sm + 4,
    borderRadius: borderRadius.md,
    marginRight: spacing.sm,
    ...shadows.sm,
  },
  contactText: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[700],
    marginLeft: spacing.xs,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral[0],
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    paddingBottom: Platform.OS === 'ios' ? 34 : spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.neutral[100],
    ...shadows.lg,
  },
  pricing: {
    flex: 1,
    marginRight: spacing.md,
  },
  priceLabel: {
    fontSize: fontSize.xs,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  price: {
    fontSize: fontSize.xxl,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[900],
  },
  originalPrice: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[400],
    textDecorationLine: 'line-through',
    marginLeft: spacing.xs,
  },
});
