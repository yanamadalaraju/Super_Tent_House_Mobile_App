import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
  TextInput,
  Platform,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Search, Filter, Grid3x3, LayoutGrid, ChevronLeft, Package } from 'lucide-react-native';
import { colors, spacing, fontSize, borderRadius, shadows } from '@/theme';
import { PackageCard, EmptyState } from '@/components/ui';
import { categories, packages } from '@/mock';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - spacing.md * 2 - spacing.md) / 2;

export default function CategoriesScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedId, setSelectedId] = useState<string | null>(params.categoryId as string || null);
  const [showPackages, setShowPackages] = useState(!!params.categoryId);

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredPackages = selectedId
    ? packages.filter(
        (pkg) =>
          pkg.category === categories.find((c) => c.id === selectedId)?.name &&
          pkg.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleCategoryPress = (categoryId: string) => {
    setSelectedId(categoryId);
    setShowPackages(true);
  };

  const handleBackPress = () => {
    setSelectedId(null);
    setShowPackages(false);
  };

  if (showPackages && selectedId) {
    const selectedCategory = categories.find((c) => c.id === selectedId);
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
            <ChevronLeft size={24} color={colors.neutral[700]} />
          </TouchableOpacity>
          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>{selectedCategory?.name}</Text>
            <Text style={styles.headerSubtitle}>{filteredPackages.length} packages</Text>
          </View>
          <View style={styles.viewToggle}>
            <TouchableOpacity
              onPress={() => setViewMode('grid')}
              style={[styles.toggleBtn, viewMode === 'grid' && styles.toggleBtnActive]}
            >
              <LayoutGrid size={16} color={viewMode === 'grid' ? colors.neutral[0] : colors.neutral[400]} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setViewMode('list')}
              style={[styles.toggleBtn, viewMode === 'list' && styles.toggleBtnActive]}
            >
              <Grid3x3 size={16} color={viewMode === 'list' ? colors.neutral[0] : colors.neutral[400]} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Search size={18} color={colors.neutral[400]} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search packages..."
              placeholderTextColor={colors.neutral[400]}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <TouchableOpacity style={styles.filterButton}>
            <Filter size={18} color={colors.neutral[700]} />
          </TouchableOpacity>
        </View>

        {filteredPackages.length === 0 ? (
          <EmptyState type="packages" />
        ) : (
          <FlatList
            data={filteredPackages}
            key={viewMode}
            numColumns={viewMode === 'grid' ? 2 : 1}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            columnWrapperStyle={viewMode === 'grid' ? styles.gridRow : undefined}
            renderItem={({ item }) => (
              <View style={viewMode === 'grid' ? styles.gridItem : styles.listItem}>
                <PackageCard
                  pkg={item}
                  onPress={() => router.push(`/package/${item.id}`)}
                  variant={viewMode === 'grid' ? 'compact' : 'horizontal'}
                  style={{ width: '100%' }}
                />
              </View>
            )}
          />
        )}
      </View>
    );
  }

  const renderCategoryItem = ({ item, index }: { item: typeof categories[0]; index: number }) => (
    <TouchableOpacity
      style={[styles.categoryCard, index % 2 === 0 ? styles.categoryCardLeft : styles.categoryCardRight]}
      onPress={() => handleCategoryPress(item.id)}
      activeOpacity={0.9}
    >
      <Image source={{ uri: item.image }} style={styles.categoryImage} />
      <View style={styles.categoryOverlay}>
        <View style={styles.packageCountBadge}>
          <Package size={12} color={colors.neutral[0]} />
          <Text style={styles.packageCountText}>{item.packageCount}</Text>
        </View>
      </View>
      <View style={styles.categoryContent}>
        <Text style={styles.categoryName} numberOfLines={2}>
          {item.name}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.mainHeader}>
        <Text style={styles.mainTitle}>Categories</Text>
        <Text style={styles.mainSubtitle}>Find the perfect service</Text>
      </View>

      <View style={styles.searchWrapper}>
        <View style={styles.searchBarLarge}>
          <Search size={20} color={colors.neutral[400]} />
          <TextInput
            style={styles.searchInputLarge}
            placeholder="Search categories..."
            placeholderTextColor={colors.neutral[400]}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <FlatList
        data={filteredCategories}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={renderCategoryItem}
        contentContainerStyle={styles.categoriesList}
        columnWrapperStyle={styles.categoryRow}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <Text style={styles.sectionTitle}>{filteredCategories.length} Categories</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral[50],
  },
  mainHeader: {
    paddingHorizontal: spacing.md,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: spacing.md,
    backgroundColor: colors.neutral[0],
  },
  mainTitle: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[900],
    letterSpacing: -0.5,
  },
  mainSubtitle: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
    marginTop: spacing.xs,
  },
  searchWrapper: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    backgroundColor: colors.neutral[0],
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  searchBarLarge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral[50],
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 4,
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  searchInputLarge: {
    flex: 1,
    fontSize: fontSize.md,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[900],
    marginLeft: spacing.sm,
  },
  featuredCard: {
    marginHorizontal: spacing.md,
    marginVertical: spacing.lg,
    height: 140,
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    ...shadows.lg,
  },
  featuredImage: {
    width: '100%',
    height: '100%',
  },
  featuredGradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  featuredOverlay: {
    ...StyleSheet.absoluteFillObject,
    padding: spacing.lg,
    justifyContent: 'space-between',
  },
  featuredBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.95)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    gap: spacing.xs,
  },
  featuredBadgeText: {
    fontSize: fontSize.xs,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[800],
  },
  featuredTitle: {
    fontSize: 22,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[0],
  },
  featuredSubtitle: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[200],
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[500],
    marginBottom: spacing.md,
    paddingHorizontal: spacing.md,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  categoriesList: {
    paddingHorizontal: spacing.md,
    paddingBottom: 120,
  },
  categoryRow: {
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: CARD_WIDTH,
    marginBottom: spacing.md,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    backgroundColor: colors.neutral[0],
    ...shadows.md,
  },
  categoryCardLeft: {
    marginRight: spacing.sm / 2,
  },
  categoryCardRight: {
    marginLeft: spacing.sm / 2,
  },
  categoryImage: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  categoryOverlay: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
  },
  packageCountBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: spacing.sm - 2,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
    gap: 4,
  },
  packageCountText: {
    fontSize: fontSize.xs,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[0],
  },
  categoryContent: {
    padding: spacing.md,
    paddingTop: spacing.sm + 4,
  },
  categoryName: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-SemiBold',
    color: colors.neutral[800],
    lineHeight: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: spacing.md,
    backgroundColor: colors.neutral[0],
    gap: spacing.sm,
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
  },
  headerTitle: {
    fontSize: fontSize.lg,
    fontFamily: 'Inter-Bold',
    color: colors.neutral[900],
  },
  headerSubtitle: {
    fontSize: fontSize.sm,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[500],
    marginTop: 2,
  },
  viewToggle: {
    flexDirection: 'row',
    backgroundColor: colors.neutral[100],
    borderRadius: borderRadius.sm,
    padding: 2,
  },
  toggleBtn: {
    padding: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  toggleBtnActive: {
    backgroundColor: colors.primary[500],
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.neutral[0],
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
    gap: spacing.sm,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral[50],
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
  },
  searchInput: {
    flex: 1,
    fontSize: fontSize.md,
    fontFamily: 'Inter-Regular',
    color: colors.neutral[900],
    marginLeft: spacing.sm,
  },
  filterButton: {
    padding: spacing.sm + 2,
    backgroundColor: colors.neutral[50],
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  listContent: {
    padding: spacing.md,
    paddingBottom: 120,
  },
  gridRow: {
    justifyContent: 'space-between',
  marginBottom: spacing.sm,
  gap: spacing.sm,
  },
  gridItem: {
    flex: 1,
  marginBottom: spacing.sm,
  maxWidth: '48%',
  marginHorizontal: spacing.xs,
  },
  listItem: {
    marginBottom: spacing.md,
  },
});
