import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaterialIcons } from '@expo/vector-icons';
import { Monogram } from '../components/Monogram';
import { CoverImage } from '../components/CoverImage';
import { IMAGES } from '../data/seed';
import { colors, fonts, radii, shadowSm, spacing } from '../theme/tokens';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Welcome'>;

export function WelcomeScreen({ navigation }: Props) {
  const { width } = useWindowDimensions();
  const cardWidth = Math.max(width - spacing.page * 2 - 2, 240);
  const heroHeight = Math.round(cardWidth * 0.68);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      {/* Top Brand Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Monogram size={32} />
          <Text style={styles.branchText}>JAIPUR · MAIN BRANCH</Text>
        </View>
        <View style={styles.statusPill}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>OPEN</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Cinematic Cafe Hero Image */}
        <View style={styles.heroCard}>
          <CoverImage source={IMAGES.hero} width={cardWidth} height={heroHeight} />
          <View style={styles.heroCaption}>
            <Text style={styles.monoMeta}>TABLE 08</Text>
            <Text style={styles.captionHours}>08:00 – 22:30</Text>
          </View>
        </View>

        {/* Cafe Identity & Editorial Copy */}
        <View style={styles.copySection}>
          <Text style={styles.eyebrow}>COFFEE · FOOD · GOOD COMPANY</Text>
          <Text style={styles.displayTitle}>THE AMBER ROOM</Text>
          <Text style={styles.tagline}>A little pause, beautifully served.</Text>
          <Text style={styles.body}>
            Welcome to your table. Discover our menu, explore today&apos;s specials and enjoy your
            time with us.
          </Text>
        </View>

        {/* Primary & Secondary Entry Actions */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.primaryBtn}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('Menu')}
          >
            <MaterialIcons name="restaurant-menu" size={18} color={colors.pureWhite} />
            <Text style={styles.primaryBtnText}>Explore Menu</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryBtn}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('PlayTogether')}
          >
            <MaterialIcons name="sports-esports" size={18} color={colors.coral} />
            <Text style={styles.secondaryBtnText}>Play Together</Text>
          </TouchableOpacity>
        </View>

        {/* Today's Special Highlight */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Today at the Bar</Text>
            <View style={styles.amberBadge}>
              <Text style={styles.amberBadgeText}>SEASONAL</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.specialCard}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('FoodDetails', { id: 'espresso-tonic' })}
          >
            <CoverImage source={IMAGES.special} width={108} height={118} />
            <View style={styles.specialBody}>
              <View>
                <Text style={styles.specialTitle}>Espresso Tonic &amp; Cardamom Bun</Text>
                <Text style={styles.specialDesc}>
                  Single-origin Ethiopian pull over botanical tonic, paired warm.
                </Text>
              </View>
              <View style={styles.specialFooter}>
                <Text style={styles.priceMono}>₹480</Text>
                <Text style={styles.pairingLabel}>CHEF&apos;S PAIRING</Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* Guest Wi-Fi Quick Utility */}
        <TouchableOpacity
          style={styles.wifiCard}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('GuestWifi')}
        >
          <View style={styles.wifiLeft}>
            <MaterialIcons name="wifi" size={20} color={colors.deepTeal} />
            <View>
              <Text style={styles.wifiTitle}>Guest Wi-Fi</Text>
              <Text style={styles.wifiMeta}>AMBER_GUEST · Tap to connect</Text>
            </View>
          </View>
          <MaterialIcons name="arrow-forward" size={18} color={colors.onSurfaceVariant} />
        </TouchableOpacity>

        {/* Discreet Platform Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>TABLE 08 · POWERED BY NEVER PLAIN</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.warmIvory },
  header: {
    paddingHorizontal: spacing.page,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colors.warmSand,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  branchText: {
    fontFamily: fonts.mono,
    fontSize: 11,
    color: colors.deepTeal,
    letterSpacing: 0.8,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radii.full,
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.paleMint,
  },
  statusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.success },
  statusText: {
    fontFamily: fonts.bodyBold,
    fontSize: 10,
    letterSpacing: 1,
    color: colors.deepTeal,
  },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: spacing.page,
    paddingTop: spacing.lg,
    gap: spacing.lg,
  },
  heroCard: {
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.pureWhite,
    overflow: 'hidden',
    ...shadowSm,
  },
  heroImgWrap: { width: '100%', overflow: 'hidden', backgroundColor: colors.paleMint },
  heroCaption: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.warmSand,
  },
  monoMeta: { fontFamily: fonts.mono, fontSize: 12, color: colors.onSurfaceVariant },
  captionHours: {
    fontFamily: fonts.bodyBold,
    fontSize: 11,
    letterSpacing: 1,
    color: colors.deepTeal,
  },
  copySection: { gap: spacing.xs },
  eyebrow: {
    fontFamily: fonts.bodyBold,
    fontSize: 11,
    letterSpacing: 1.2,
    color: colors.deepTeal,
  },
  displayTitle: {
    fontFamily: fonts.display,
    fontSize: 32,
    lineHeight: 36,
    letterSpacing: -0.25,
    color: colors.darkEspresso,
  },
  tagline: {
    fontFamily: fonts.displayItalic,
    fontSize: 21,
    lineHeight: 27,
    color: colors.deepTeal,
  },
  body: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 21,
    color: colors.onSurfaceVariant,
  },
  actions: { gap: spacing.sm },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.deepTeal,
    borderRadius: radii.default,
    paddingVertical: 14,
    ...shadowSm,
  },
  primaryBtnText: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.pureWhite },
  secondaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.pureWhite,
    borderWidth: 1,
    borderColor: colors.coral,
    borderRadius: radii.default,
    paddingVertical: 14,
    ...shadowSm,
  },
  secondaryBtnText: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.darkEspresso },
  section: { gap: spacing.sm, paddingTop: spacing.xs },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: { fontFamily: fonts.bodyBold, fontSize: 16, color: colors.darkEspresso },
  amberBadge: {
    backgroundColor: colors.goldenAmber,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radii.default,
  },
  amberBadgeText: { fontFamily: fonts.mono, fontSize: 11, color: colors.darkEspresso },
  specialCard: {
    flexDirection: 'row',
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.pureWhite,
    overflow: 'hidden',
    ...shadowSm,
  },
  specialImgWrap: { width: 108, height: 118, overflow: 'hidden', backgroundColor: colors.paleMint },
  specialImg: { width: 108, height: 118 },
  specialBody: {
    flex: 1,
    padding: spacing.md,
    justifyContent: 'space-between',
    gap: spacing.xs,
  },
  specialTitle: { fontFamily: fonts.display, fontSize: 15, color: colors.darkEspresso },
  specialDesc: {
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 18,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  specialFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 4,
  },
  priceMono: { fontFamily: fonts.mono, fontSize: 12, color: colors.deepTeal },
  pairingLabel: {
    fontFamily: fonts.bodyBold,
    fontSize: 10,
    letterSpacing: 1,
    color: colors.deepTeal,
  },
  wifiCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.pureWhite,
    ...shadowSm,
  },
  wifiLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  wifiTitle: { fontFamily: fonts.bodyBold, fontSize: 15, color: colors.darkEspresso },
  wifiMeta: { fontFamily: fonts.mono, fontSize: 12, color: colors.onSurfaceVariant },
  footer: {
    paddingVertical: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.warmSand,
    alignItems: 'center',
  },
  footerText: {
    fontFamily: fonts.mono,
    fontSize: 11,
    letterSpacing: 0.8,
    color: colors.onSurfaceVariant,
  },
});
