import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  Dimensions,
  RefreshControl,
  TextInput,
  Animated,
  Modal,
  Platform,
  Linking,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, useLocalSearchParams } from 'expo-router';
import {
  Search,
  Bell,
  MapPin,
  ChevronRight,
  Star,
  Phone,
  MessageCircle,
  Heart,
  Shield,
  Award,
  Clock,
  Users,
  X,
  ChevronLeft,
  Calendar,
  CreditCard,
  Tag,
  Settings,
  Plus,
  Check,
} from 'lucide-react-native';
import { colors, spacing, fontSize, borderRadius, shadows, layout } from '@/theme';
import { PackageCard, CategoryCard, Section, SectionHeader, Badge, Button } from '@/components/ui';
import { packages, categories, heroBanners, mockReviews } from '@/mock';
import { useWishlistStore, useAuthStore } from '@/store';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);
  const [bannerIndex, setBannerIndex] = useState(0);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const scrollY = useRef(new Animated.Value(0)).current;

  const { notifications, addresses, markNotificationRead, setDefaultAddress } = useAuthStore();
  const unreadCount = notifications.filter((n) => !n.read).length;
  const defaultAddress = addresses.find((a) => a.isDefault);

  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const featuredPackages = packages.filter((p) => p.featured);
  const trendingPackages = packages.filter((p) => p.trending);

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const handleNotificationPress = () => {
    setShowNotifications(true);
  };

  const handleLocationPress = () => {
    setShowLocationModal(true);
  };

  const handleSearchPress = () => {
    setShowSearchModal(true);
  };

  const handleCallNow = () => {
    Linking.openURL('tel:+919876543210');
  };

  const handleWhatsApp = () => {
    Linking.openURL('whatsapp://send?phone=919876543210&text=Hi, I need help with event planning');
  };

  const iconMap: Record<string, any> = {
    booking: Calendar,
    payment: CreditCard,
    reminder: Bell,
    offer: Tag,
    system: Settings,
  };

  const iconColors: Record<string, string> = {
    booking: colors.primary[500],
    payment: colors.accent[500],
    reminder: colors.warning[500],
    offer: colors.secondary[500],
    system: colors.neutral[500],
  };

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  const renderBanner = ({ item }: { item: typeof heroBanners[0] }) => (
    <TouchableOpacity activeOpacity={0.95} style={styles.bannerContainer}>
      <Image source={{ uri: item.image }} style={styles.bannerImage} />
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.7)']}
        style={styles.bannerOverlay}
      >
        <Text style={styles.bannerTitle}>{item.title}</Text>
        <Text style={styles.bannerSubtitle}>{item.subtitle}</Text>
        <View style={styles.exploreButton}>
          <Text style={styles.exploreText}>Explore Now</Text>
          <ChevronRight size={16} color={colors.primary[500]} />
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  const renderCategory = ({ item }: { item: typeof categories[0] }) => (
    <CategoryCard
      category={item}
      onPress={() => router.push(`/categories?categoryId=${item.id}`)}
      variant="compact"
    />
  );

  const renderReview = ({ item }: { item: typeof mockReviews[0] }) => (
    <View style={styles.reviewCard}>
      <View style={styles.reviewHeader}>
        {item.userAvatar && (
          <Image source={{ uri: item.userAvatar }} style={styles.avatar} />
        )}
        <View style={styles.reviewMeta}>
          <Text style={styles.reviewerName}>{item.userName}</Text>
          <View style={styles.ratingRow}>
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={12}
                color={i < item.rating ? colors.warning[400] : colors.neutral[300]}
                fill={i < item.rating ? colors.warning[400] : 'transparent'}
              />
            ))}
          </View>
        </View>
      </View>
      <Text style={styles.reviewText} numberOfLines={3}>
        {item.comment}
      </Text>
    </View>
  );

  const searchResults = searchQuery.trim()
    ? packages.filter(
        (p) =>
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.stickyHeader, { opacity: headerOpacity }]}>
        <LinearGradient
          colors={[colors.neutral[0], colors.neutral[50]]}
          style={styles.headerGradient}
        />
      </Animated.View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary[500]}
            colors={[colors.primary[500]]}
          />
        }
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.searchContainer}>
          <TouchableOpacity style={styles.locationRow} onPress={handleLocationPress}>
            <MapPin size={16} color={colors.primary[500]} />
            <View style={styles.locationTextContainer}>
              <Text style={styles.locationLabel}>Deliver to</Text>
              <Text style={styles.locationText} numberOfLines={1}>
                {defaultAddress ? `${defaultAddress.city}, ${defaultAddress.state}` : 'Select Location'}
              </Text>
            </View>
            <ChevronRight size={16} color={colors.neutral[400]} />
          </TouchableOpacity>
          <View style={styles.searchRow}>
            <TouchableOpacity style={styles.searchBar} onPress={handleSearchPress}>
              <Search size={18} color={colors.neutral[400]} />
              <Text style={styles.searchPlaceholder}>Search packages, events...</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton} onPress={handleNotificationPress}>
              <Bell size={20} color={colors.neutral[700]} />
              {unreadCount > 0 && (
                <View style={styles.notificationBadge}>
                  <Text style={styles.notificationBadgeText}>
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>

        <FlatList
          data={heroBanners}
          renderItem={renderBanner}
          keyExtractor={(item) => item.id}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(e) =>
            setBannerIndex(Math.round(e.nativeEvent.contentOffset.x / width))
          }
          style={styles.bannerList}
        />
        <View style={styles.bannerDots}>
          {heroBanners.map((_, i) => (
            <View
              key={i}
              style={[styles.dot, i === bannerIndex && styles.activeDot]}
            />
          ))}
        </View>

        <Section>
          <SectionHeader
            title="Popular Categories"
            actionLabel="See All"
            onActionPress={() => router.push('/categories')}
          />
          <FlatList
            data={categories.slice(0, 8)}
            renderItem={renderCategory}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
        </Section>

        <Section>
          <SectionHeader
            title="Featured Packages"
            actionLabel="View All"
            onActionPress={() => router.push('/categories')}
          />
          <FlatList
            data={featuredPackages}
            renderItem={({ item }) => (
              <PackageCard
                pkg={item}
                onPress={() => router.push(`/package/${item.id}`)}
              />
            )}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
        </Section>

        <Section>
          <View style={styles.offerBanner}>
            <LinearGradient
              colors={[colors.primary[400], colors.primary[600]]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.offerGradient}
            >
              <View style={styles.offerContent}>
                <Text style={styles.offerTag}>Limited Time</Text>
                <Text style={styles.offerTitle}>Wedding Season</Text>
                <Text style={styles.offerDiscount}>Up to 25% OFF</Text>
                <Text style={styles.offerSubtitle}>On Premium Packages</Text>
              </View>
              <Image
                source={{ uri: 'https://images.pexels.com/photos/1114425/pexels-photo-1114425.jpeg?auto=compress&cs=tinysrgb&w=200' }}
                style={styles.offerImage}
              />
            </LinearGradient>
          </View>
        </Section>

        <Section>
          <SectionHeader
            title="Trending Now"
            actionLabel="View All"
            onActionPress={() => router.push('/categories')}
          />
          <FlatList
            data={trendingPackages}
            renderItem={({ item }) => (
              <PackageCard
                pkg={item}
                onPress={() => router.push(`/package/${item.id}`)}
                variant="horizontal"
              />
            )}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            scrollEnabled={false}
          />
        </Section>

        <Section>
          <SectionHeader
            title="Customer Reviews"
            actionLabel="All Reviews"
          />
          <FlatList
            data={mockReviews.slice(0, 3)}
            renderItem={renderReview}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
        </Section>

        <Section>
          <View style={styles.featuresContainer}>
            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Shield size={24} color={colors.primary[500]} />
              </View>
              <Text style={styles.featureTitle}>Trusted Service</Text>
              <Text style={styles.featureText}>10+ years of experience</Text>
            </View>
            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Award size={24} color={colors.accent[500]} />
              </View>
              <Text style={styles.featureTitle}>Premium Quality</Text>
              <Text style={styles.featureText}>Top-rated decorations</Text>
            </View>
            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Clock size={24} color={colors.secondary[500]} />
              </View>
              <Text style={styles.featureTitle}>Timely Delivery</Text>
              <Text style={styles.featureText}>On-time setup guaranteed</Text>
            </View>
            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Users size={24} color={colors.warning[500]} />
              </View>
              <Text style={styles.featureTitle}>5000+ Events</Text>
              <Text style={styles.featureText}>Happy customers</Text>
            </View>
          </View>
        </Section>

        <View style={styles.ctaSection}>
          <LinearGradient
            colors={[colors.neutral[900], colors.neutral[800]]}
            style={styles.ctaGradient}
          >
            <Text style={styles.ctaTitle}>Ready to Plan Your Event?</Text>
            <Text style={styles.ctaSubtitle}>
              Contact us for personalized packages and special offers
            </Text>
            <View style={styles.ctaButtons}>
              <TouchableOpacity style={styles.ctaButton} onPress={handleCallNow}>
                <Phone size={18} color={colors.neutral[0]} />
                <Text style={styles.ctaButtonText}>Call Now</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.ctaButtonPrimary} onPress={handleWhatsApp}>
                <MessageCircle size={18} color={colors.neutral[0]} />
                <Text style={styles.ctaButtonText}>WhatsApp</Text>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.fab} onPress={handleWhatsApp}>
        <MessageCircle size={24} color={colors.neutral[0]} />
      </TouchableOpacity>

      {/* Search Modal */}
      <Modal
        visible={showSearchModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowSearchModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setShowSearchModal(false)}>
                <X size={24} color={colors.neutral[700]} />
              </TouchableOpacity>
              <View style={styles.modalSearchBar}>
                <Search size={20} color={colors.neutral[400]} />
                <TextInput
                  style={styles.modalSearchInput}
                  placeholder="Search packages, events..."
                  placeholderTextColor={colors.neutral[400]}
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  autoFocus
                  returnKeyType="search"
                />
                {searchQuery.length > 0 && (
                  <TouchableOpacity onPress={() => setSearchQuery('')}>
                    <X size={18} color={colors.neutral[400]} />
                  </TouchableOpacity>
                )}
              </View>
            </View>

            {searchQuery.trim() && (
              <ScrollView style={styles.searchResults} showsVerticalScrollIndicator={false}>
                <Text style={styles.resultsTitle}>
                  {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} found
                </Text>
                {searchResults.length > 0 ? (
                  searchResults.slice(0, 5).map((item) => (
                    <TouchableOpacity
                      key={item.id}
                      style={styles.searchResultItem}
                      onPress={() => {
                        setShowSearchModal(false);
                        setSearchQuery('');
                        router.push(`/package/${item.id}`);
                      }}
                    >
                      <Image source={{ uri: item.images[0] }} style={styles.resultImage} />
                      <View style={styles.resultContent}>
                        <Text style={styles.resultTitle}>{item.title}</Text>
                        <Text style={styles.resultCategory}>{item.category}</Text>
                        <Text style={styles.resultPrice}>
                          from {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(item.price)}
                        </Text>
                      </View>
                      <ChevronRight size={18} color={colors.neutral[300]} />
                    </TouchableOpacity>
                  ))
                ) : (
                  <View style={styles.noResults}>
                    <Text style={styles.noResultsText}>No packages found</Text>
                    <Text style={styles.noResultsHint}>Try a different search term</Text>
                  </View>
                )}
                {searchResults.length > 5 && (
                  <TouchableOpacity
                    style={styles.viewAllBtn}
                    onPress={() => {
                      setShowSearchModal(false);
                      router.push(`/categories?search=${encodeURIComponent(searchQuery)}`);
                      setSearchQuery('');
                    }}
                  >
                    <Text style={styles.viewAllText}>View All {searchResults.length} Results</Text>
                    <ChevronRight size={16} color={colors.primary[500]} />
                  </TouchableOpacity>
                )}
              </ScrollView>
            )}

            {!searchQuery.trim() && (
              <View style={styles.suggestions}>
                <Text style={styles.suggestionsTitle}>Popular Searches</Text>
                {['Wedding Decoration', 'Birthday', 'Reception', 'Flower', 'Stage'].map((term) => (
                  <TouchableOpacity
                    key={term}
                    style={styles.suggestionItem}
                    onPress={() => setSearchQuery(term)}
                  >
                    <Search size={16} color={colors.neutral[400]} />
                    <Text style={styles.suggestionText}>{term}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </View>
      </Modal>

      {/* Notifications Modal */}
      <Modal
        visible={showNotifications}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowNotifications(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, styles.notificationsModal]}>
            <View style={styles.notificationsHeader}>
              <TouchableOpacity onPress={() => setShowNotifications(false)}>
                <ChevronLeft size={24} color={colors.neutral[700]} />
              </TouchableOpacity>
              <Text style={styles.notificationsTitle}>Notifications</Text>
              <TouchableOpacity onPress={() => setShowNotifications(false)}>
                <Text style={styles.viewAllLink}>View All</Text>
              </TouchableOpacity>
            </View>

            {notifications.length === 0 ? (
              <View style={styles.emptyNotifications}>
                <View style={styles.emptyNotificationIcon}>
                  <Bell size={40} color={colors.neutral[300]} />
                </View>
                <Text style={styles.emptyNotificationTitle}>No Notifications</Text>
                <Text style={styles.emptyNotificationText}>
                  You're all caught up! Check back later for updates.
                </Text>
              </View>
            ) : (
              <ScrollView showsVerticalScrollIndicator={false}>
                {notifications.slice(0, 5).map((notification) => {
                  const IconComponent = iconMap[notification.type] || Bell;
                  const iconColor = iconColors[notification.type] || colors.neutral[500];

                  return (
                    <TouchableOpacity
                      key={notification.id}
                      style={[
                        styles.notificationItem,
                        !notification.read && styles.notificationItemUnread,
                      ]}
                      onPress={() => {
                        markNotificationRead(notification.id);
                        if (notification.data?.bookingId) {
                          setShowNotifications(false);
                          router.push(`/booking/${notification.data.bookingId}`);
                        }
                      }}
                    >
                      <View style={[styles.notificationIcon, { backgroundColor: `${iconColor}15` }]}>
                        <IconComponent size={20} color={iconColor} />
                      </View>
                      <View style={styles.notificationContent}>
                        <Text style={styles.notificationTitle}>{notification.title}</Text>
                        <Text style={styles.notificationMessage} numberOfLines={2}>
                          {notification.message}
                        </Text>
                        <Text style={styles.notificationTime}>
                          {formatTime(notification.createdAt)}
                        </Text>
                      </View>
                      {!notification.read && <View style={styles.unreadDot} />}
                    </TouchableOpacity>
                  );
                })}

                {notifications.length > 5 && (
                  <TouchableOpacity
                    style={styles.viewAllNotifications}
                    onPress={() => {
                      setShowNotifications(false);
                      router.push('/profile/notifications');
                    }}
                  >
                    <Text style={styles.viewAllNotificationsText}>
                      View All Notifications
                    </Text>
                    <ChevronRight size={16} color={colors.primary[500]} />
                  </TouchableOpacity>
                )}
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>

      {/* Location Modal */}
      <Modal
        visible={showLocationModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowLocationModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, styles.locationModal]}>
            <View style={styles.locationHeader}>
              <TouchableOpacity onPress={() => setShowLocationModal(false)}>
                <ChevronLeft size={24} color={colors.neutral[700]} />
              </TouchableOpacity>
              <Text style={styles.locationTitle}>Select Location</Text>
              <TouchableOpacity onPress={() => setShowLocationModal(false)}>
                <X size={24} color={colors.neutral[700]} />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.currentLocationBtn}
              onPress={() => {
                setShowLocationModal(false);
                router.push('/profile/addresses');
              }}
            >
              <View style={styles.currentLocationIcon}>
                <MapPin size={20} color={colors.primary[500]} />
              </View>
              <View style={styles.currentLocationContent}>
                <Text style={styles.currentLocationTitle}>Use Current Location</Text>
                <Text style={styles.currentLocationSubtitle}>
                  Enable location services
                </Text>
              </View>
              <ChevronRight size={18} color={colors.neutral[400]} />
            </TouchableOpacity>

            <View style={styles.savedLocationsSection}>
              <View style={styles.savedLocationsHeader}>
                <Text style={styles.savedLocationsTitle}>Saved Addresses</Text>
                <TouchableOpacity
                  onPress={() => {
                    setShowLocationModal(false);
                    router.push('/profile/addresses');
                  }}
                >
                  <Plus size={20} color={colors.primary[500]} />
                </TouchableOpacity>
              </View>

              {addresses.length === 0 ? (
                <View style={styles.noAddressContainer}>
                  <Text style={styles.noAddressText}>No saved addresses</Text>
                  <TouchableOpacity
                    style={styles.addAddressBtn}
                    onPress={() => {
                      setShowLocationModal(false);
                      router.push('/profile/addresses');
                    }}
                  >
                    <Plus size={16} color={colors.primary[500]} />
                    <Text style={styles.addAddressText}>Add New Address</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                addresses.map((address) => (
                  <TouchableOpacity
                    key={address.id}
                    style={[
                      styles.addressItem,
                      address.isDefault && styles.addressItemDefault,
                    ]}
                    onPress={() => {
                      setDefaultAddress(address.id);
                      setShowLocationModal(false);
                    }}
                  >
                    <View style={styles.addressItemIcon}>
                      <MapPin size={18} color={address.isDefault ? colors.primary[500] : colors.neutral[400]} />
                    </View>
                    <View style={styles.addressItemContent}>
                      <Text style={styles.addressItemName}>{address.name}</Text>
                      <Text style={styles.addressItemAddress} numberOfLines={2}>
                        {address.address}, {address.city}, {address.state} - {address.pincode}
                      </Text>
                      <Text style={styles.addressItemPhone}>{address.phone}</Text>
                    </View>
                    {address.isDefault && (
                      <View style={styles.defaultCheck}>
                        <Check size={16} color={colors.neutral[0]} />
                      </View>
                    )}
                  </TouchableOpacity>
                ))
              )}
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral[50],
  },
  scrollContent: {
    paddingBottom: 120,
  },
  stickyHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    height: 100,
  },
  headerGradient: {
    height: '100%',
  },
  searchContainer: {
    paddingHorizontal: spacing.md,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    marginBottom: spacing.md,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    backgroundColor: colors.primary[50],
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.md,
  },
  locationTextContainer: {
    flex: 1,
    marginLeft: spacing.xs,
  },
  locationLabel: {
    fontSize: fontSize.xs,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
  },
  locationText: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[900],
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral[0],
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    ...shadows.sm,
  },
  searchPlaceholder: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[400],
    marginLeft: spacing.sm,
  },
  iconButton: {
    marginLeft: spacing.md,
    position: 'relative',
    padding: spacing.sm,
  },
  notificationBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: colors.error[500],
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  notificationBadgeText: {
    color: colors.neutral[0],
    fontSize: 10,
    fontFamily: 'Inter-Bold',
  },
  bannerList: {
    marginBottom: spacing.md,
  },
  bannerContainer: {
    width,
    height: 200,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  bannerOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.lg,
    paddingTop: spacing.xxl,
  },
  bannerTitle: {
    fontSize: fontSize.xxl,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[0],
    marginBottom: spacing.xs,
  },
  bannerSubtitle: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[200],
    marginBottom: spacing.md,
  },
  exploreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral[0],
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
  },
  exploreText: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-SemiBold',
    color: colors.primary[500],
  },
  bannerDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.neutral[300],
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: colors.primary[500],
    width: 24,
  },
  listContent: {
    paddingHorizontal: spacing.md,
  },
  section: {
    marginBottom: spacing.lg,
  },
  offerBanner: {
    marginHorizontal: spacing.md,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  offerGradient: {
    flexDirection: 'row',
    padding: spacing.lg,
  },
  offerContent: {
    flex: 1,
  },
  offerTag: {
    fontSize: fontSize.xs,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[0],
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
    marginBottom: spacing.sm,
  },
  offerTitle: {
    fontSize: fontSize.xl,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[0],
  },
  offerDiscount: {
    fontSize: fontSize.xxxl,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[0],
  },
  offerSubtitle: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[200],
  },
  offerImage: {
    width: 100,
    height: 100,
    borderRadius: borderRadius.md,
  },
  reviewCard: {
    backgroundColor: colors.neutral[0],
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    width: 280,
    marginRight: spacing.md,
    ...shadows.sm,
  },
  reviewHeader: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: spacing.sm,
  },
  reviewMeta: {
    flex: 1,
  },
  reviewerName: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[800],
  },
  ratingRow: {
    flexDirection: 'row',
    marginTop: 2,
  },
  reviewText: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[600],
    lineHeight: 20,
  },
  featuresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
  },
  featureItem: {
    width: '48%',
    backgroundColor: colors.neutral[0],
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    alignItems: 'center',
    ...shadows.sm,
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.neutral[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  featureTitle: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[800],
    textAlign: 'center',
  },
  featureText: {
    fontSize: fontSize.xs,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
    textAlign: 'center',
    marginTop: 2,
  },
  ctaSection: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  ctaGradient: {
    padding: spacing.lg,
    alignItems: 'center',
  },
  ctaTitle: {
    fontSize: fontSize.xl,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[0],
    textAlign: 'center',
  },
  ctaSubtitle: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[400],
    textAlign: 'center',
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  ctaButtons: {
    flexDirection: 'row',
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral[800],
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm + 2,
    borderRadius: borderRadius.full,
    marginRight: spacing.md,
  },
  ctaButtonPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accent[500],
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm + 2,
    borderRadius: borderRadius.full,
  },
  ctaButtonText: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[0],
    marginLeft: spacing.sm,
  },
  fab: {
    position: 'absolute',
    bottom: 100,
    right: spacing.md,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.accent[500],
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.lg,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: colors.neutral[0],
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    maxHeight: '80%',
    minHeight: '50%',
    paddingBottom: 34,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
    gap: spacing.sm,
  },
  modalSearchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral[50],
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
  },
  modalSearchInput: {
    flex: 1,
    fontSize: fontSize.md,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[900],
    marginLeft: spacing.sm,
  },
  searchResults: {
    flex: 1,
    padding: spacing.md,
  },
  resultsTitle: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Medium',
    color: colors.neutral[500],
    marginBottom: spacing.md,
  },
  searchResultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  resultImage: {
    width: 60,
    height: 60,
    borderRadius: borderRadius.md,
  },
  resultContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
  resultTitle: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[800],
  },
  resultCategory: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
    marginTop: 2,
  },
  resultPrice: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-SemiBold',
    color: colors.primary[500],
    marginTop: 4,
  },
  noResults: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  noResultsText: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[700],
  },
  noResultsHint: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
    marginTop: 4,
  },
  viewAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
  },
  viewAllText: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-SemiBold',
    color: colors.primary[500],
  },
  suggestions: {
    padding: spacing.md,
  },
  suggestionsTitle: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[500],
    marginBottom: spacing.md,
  },
  suggestionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm + 2,
  },
  suggestionText: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[700],
    marginLeft: spacing.sm,
  },
  notificationsModal: {
    maxHeight: '75%',
  },
  notificationsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  notificationsTitle: {
    fontSize: fontSize.lg,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[900],
  },
  viewAllLink: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Medium',
    color: colors.primary[500],
  },
  emptyNotifications: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
  },
  emptyNotificationIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.neutral[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  emptyNotificationTitle: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[800],
    marginBottom: spacing.xs,
  },
  emptyNotificationText: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
    textAlign: 'center',
    paddingHorizontal: spacing.xl,
  },
  notificationItem: {
    flexDirection: 'row',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  notificationItemUnread: {
    backgroundColor: colors.primary[50],
  },
  notificationIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[900],
    marginBottom: 2,
  },
  notificationMessage: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[600],
    lineHeight: 18,
  },
  notificationTime: {
    fontSize: fontSize.xs,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[400],
    marginTop: 4,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary[500],
    marginLeft: spacing.sm,
  },
  viewAllNotifications: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
  },
  viewAllNotificationsText: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-SemiBold',
    color: colors.primary[500],
    marginRight: spacing.xs,
  },
  locationModal: {
    maxHeight: '70%',
  },
  locationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  locationTitle: {
    fontSize: fontSize.lg,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[900],
  },
  currentLocationBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.primary[50],
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.primary[200],
  },
  currentLocationIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.neutral[0],
    justifyContent: 'center',
    alignItems: 'center',
  },
  currentLocationContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
  currentLocationTitle: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[900],
  },
  currentLocationSubtitle: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
    marginTop: 2,
  },
  savedLocationsSection: {
    padding: spacing.md,
  },
  savedLocationsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  savedLocationsTitle: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[700],
  },
  noAddressContainer: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  noAddressText: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
    marginBottom: spacing.md,
  },
  addAddressBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.primary[50],
    borderRadius: borderRadius.md,
    gap: spacing.xs,
  },
  addAddressText: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Medium',
    color: colors.primary[500],
  },
  addressItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: spacing.md,
    backgroundColor: colors.neutral[50],
    borderRadius: borderRadius.lg,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  addressItemDefault: {
    borderColor: colors.primary[500],
    backgroundColor: colors.primary[50],
  },
  addressItemIcon: {
    marginRight: spacing.sm,
    marginTop: 2,
  },
  addressItemContent: {
    flex: 1,
  },
  addressItemName: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[900],
  },
  addressItemAddress: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[600],
    marginTop: 4,
  },
  addressItemPhone: {
    fontSize: fontSize.xs,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
    marginTop: 4,
  },
  defaultCheck: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.primary[500],
    justifyContent: 'center',
    alignItems: 'center',
  },
});
