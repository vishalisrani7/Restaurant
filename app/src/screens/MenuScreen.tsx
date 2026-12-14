import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaterialIcons } from '@expo/vector-icons';
import { ScreenShell } from '../components/ScreenShell';
import { CoverImage } from '../components/CoverImage';
import { MENU_ITEMS, type MenuCategory } from '../data/seed';
import { useApp } from '../context/AppContext';
import { colors, fonts, radii, shadowSm, spacing } from '../theme/tokens';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Menu'>;

const TABS: { id: 'all' | MenuCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'coffee', label: 'Slow Bar' },
  { id: 'kitchen', label: 'Kitchen' },
  { id: 'pastry', label: 'Patisserie' },
];

export function MenuScreen({ navigation }: Props) {
  const { addToCart } = useApp();
  const { width } = useWindowDimensions();
  const cardWidth = Math.max(width - spacing.page * 2 - 2, 240);
  const featuredHeight = Math.round(cardWidth * 0.68);
  const [cat, setCat] = useState<'all' | MenuCategory>('all');

  const items = MENU_ITEMS.filter((m) => cat === 'all' || m.category === cat);
  const featured = items.find((m) => m.featured);
  const list = items.filter((m) => !m.featured);

  return (
    <ScreenShell showBrandHeader showCartActions>
      {/* Editorial Intro */}
      <View style={styles.intro}>
        <Text style={styles.eyebrow}>ALL-DAY ROASTERY &amp; KITCHEN</Text>
        <Text style={styles.title}>Curated for the Table</Text>
      </View>

      {/* Category Tabs */}
      <View style={styles.tabs}>
        {TABS.map((t) => {
          const active = cat === t.id;
          return (
            <TouchableOpacity
              key={t.id}
              onPress={() => setCat(t.id)}
              style={[styles.tab, active ? styles.tabActive : styles.tabIdle]}
              activeOpacity={0.8}
            >
              <Text style={[styles.tabText, active ? styles.tabTextActive : styles.tabTextIdle]}>
                {t.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Featured Dish */}
      {featured && (
        <TouchableOpacity
          style={styles.featuredCard}
          activeOpacity={0.88}
          onPress={() => navigation.navigate('FoodDetails', { id: featured.id })}
        >
          <View style={styles.featuredImgWrap}>
            <CoverImage source={featured.image} width={cardWidth} height={featuredHeight} />
            <View style={styles.signatureBadge}>
              <Text style={styles.signatureBadgeText}>HOUSE SIGNATURE</Text>
            </View>
          </View>
          <View style={styles.featuredBody}>
            <View style={styles.rowBetween}>
              <Text style={styles.featuredTitle}>{featured.name}</Text>
              <Text style={styles.priceMono}>₹{featured.price}</Text>
            </View>
            <Text style={styles.desc}>{featured.description}</Text>
            <View style={styles.rowBetween}>
              <Text style={styles.availText}>AVAILABLE NOW</Text>
              <View style={styles.customRow}>
                <Text style={styles.customText}>Customize</Text>
                <MaterialIcons name="arrow-forward" size={14} color={colors.deepTeal} />
              </View>
            </View>
          </View>
        </TouchableOpacity>
      )}

      {/* List Items */}
      <View style={styles.list}>
        {list.map((item) => (
          <View key={item.id} style={styles.itemCard}>
            <TouchableOpacity
              onPress={() => navigation.navigate('FoodDetails', { id: item.id })}
              activeOpacity={0.85}
            >
              <CoverImage source={item.image} width={88} height={88} borderRadius={radii.default} />
            </TouchableOpacity>
            <View style={styles.itemBody}>
              <View style={styles.rowBetween}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('FoodDetails', { id: item.id })}
                  style={{ flex: 1 }}
                >
                  <Text style={styles.itemTitle}>{item.shortName}</Text>
                </TouchableOpacity>
                <Text style={styles.priceMono}>₹{item.price}</Text>
              </View>
              <Text style={styles.itemDesc} numberOfLines={2}>
                {item.shortDesc}
              </Text>
              <View style={styles.rowBetween}>
                <Text style={styles.catLabel}>{item.categoryLabel}</Text>
                <TouchableOpacity
                  style={styles.addBtn}
                  activeOpacity={0.85}
                  onPress={() =>
                    addToCart({
                      menuItemId: item.id,
                      name: item.name,
                      note: item.categoryLabel,
                      price: item.price,
                      qty: 1,
                    })
                  }
                >
                  <Text style={styles.addBtnText}>+ ADD</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  intro: { gap: 4 },
  eyebrow: {
    fontFamily: fonts.bodyBold,
    fontSize: 11,
    letterSpacing: 1.2,
    color: colors.deepTeal,
  },
  title: { fontFamily: fonts.display, fontSize: 26, lineHeight: 32, color: colors.darkEspresso },
  tabs: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingBottom: spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: colors.warmSand,
    flexWrap: 'wrap',
  },
  tab: { paddingHorizontal: spacing.md, paddingVertical: 6, borderRadius: radii.default },
  tabActive: { backgroundColor: colors.deepTeal },
  tabIdle: {
    backgroundColor: colors.pureWhite,
    borderWidth: 1,
    borderColor: colors.warmSand,
  },
  tabText: { fontFamily: fonts.bodyBold, fontSize: 13 },
  tabTextActive: { color: colors.pureWhite },
  tabTextIdle: { color: colors.onSurfaceVariant },
  featuredCard: {
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.pureWhite,
    overflow: 'hidden',
    ...shadowSm,
  },
  featuredImgWrap: { position: 'relative' },
  featuredImg: { width: '100%', aspectRatio: 4 / 3 },
  signatureBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: colors.goldenAmber,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radii.default,
  },
  signatureBadgeText: {
    fontFamily: fonts.bodyBold,
    fontSize: 10,
    letterSpacing: 1,
    color: colors.darkEspresso,
  },
  featuredBody: { padding: spacing.md, gap: spacing.xs },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  featuredTitle: { fontFamily: fonts.display, fontSize: 20, color: colors.darkEspresso, flex: 1 },
  priceMono: { fontFamily: fonts.mono, fontSize: 12, color: colors.deepTeal },
  desc: { fontFamily: fonts.body, fontSize: 14, lineHeight: 20, color: colors.onSurfaceVariant },
  availText: {
    fontFamily: fonts.bodyBold,
    fontSize: 11,
    letterSpacing: 1,
    color: colors.success,
  },
  customRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  customText: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.deepTeal },
  list: { gap: spacing.md },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.pureWhite,
    ...shadowSm,
  },
  itemImg: { width: 88, height: 88, borderRadius: radii.default },
  itemBody: { flex: 1, gap: 4 },
  itemTitle: { fontFamily: fonts.bodyBold, fontSize: 15, color: colors.darkEspresso },
  itemDesc: { fontFamily: fonts.body, fontSize: 13, lineHeight: 18, color: colors.onSurfaceVariant },
  catLabel: {
    fontFamily: fonts.bodyBold,
    fontSize: 10,
    letterSpacing: 1,
    color: colors.onSurfaceVariant,
  },
  addBtn: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 5,
    borderRadius: radii.default,
    backgroundColor: colors.coral,
  },
  addBtnText: { fontFamily: fonts.bodyBold, fontSize: 11, color: colors.darkEspresso },
});
