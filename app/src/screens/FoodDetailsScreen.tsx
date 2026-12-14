import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenShell } from '../components/ScreenShell';
import { CoverImage } from '../components/CoverImage';
import { MENU_ITEMS } from '../data/seed';
import { useApp } from '../context/AppContext';
import { colors, fonts, radii, shadowSm, spacing } from '../theme/tokens';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'FoodDetails'>;

export function FoodDetailsScreen({ route, navigation }: Props) {
  const { addToCart } = useApp();
  const { width } = useWindowDimensions();
  const cardWidth = Math.max(width - spacing.page * 2 - 2, 240);
  const heroHeight = Math.round(cardWidth * 0.72);
  const dish = MENU_ITEMS.find((m) => m.id === route.params.id) ?? MENU_ITEMS[0];
  const prepOptions = dish.prepOptions ?? [
    { label: 'House Standard', value: 'House Standard' },
    { label: 'Lighter Style', value: 'Lighter Style' },
  ];
  const addons = dish.addons ?? [];

  const [selectedPrep, setSelectedPrep] = useState(prepOptions[0].value);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [note, setNote] = useState('');

  const addonsTotal = addons
    .filter((a) => selectedAddons.includes(a.id))
    .reduce((sum, a) => sum + a.price, 0);
  const total = dish.price + addonsTotal;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleAdd = () => {
    const names = addons.filter((a) => selectedAddons.includes(a.id)).map((a) => a.label);
    addToCart({
      menuItemId: dish.id,
      name: dish.name,
      note: [selectedPrep, ...names, note.trim()].filter(Boolean).join(' · '),
      price: total,
      qty: 1,
    });
    navigation.navigate('Cart');
  };

  return (
    <ScreenShell backLabel="Menu" backTo="Menu" rightText="TBL 08">
      <View style={styles.heroWrap}>
        <CoverImage source={dish.image} width={cardWidth} height={heroHeight} />
      </View>

      <View style={styles.metaSection}>
        <View style={styles.rowBetween}>
          <View style={styles.amberBadge}>
            <Text style={styles.amberBadgeText}>{dish.categoryLabel}</Text>
          </View>
          <Text style={styles.prepText}>{dish.prepTime}</Text>
        </View>
        <View style={styles.rowBetween}>
          <Text style={styles.title}>{dish.name}</Text>
          <Text style={styles.price}>₹{dish.price}</Text>
        </View>
        <Text style={styles.desc}>{dish.description}</Text>
      </View>

      {/* Preparation */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preparation</Text>
        <View style={styles.prepGrid}>
          {prepOptions.map((opt) => {
            const active = selectedPrep === opt.value;
            return (
              <TouchableOpacity
                key={opt.value}
                onPress={() => setSelectedPrep(opt.value)}
                style={[styles.prepCard, active && styles.prepCardActive]}
                activeOpacity={0.8}
              >
                <View style={[styles.radio, active && styles.radioActive]}>
                  {active && <View style={styles.radioDot} />}
                </View>
                <Text style={[styles.prepLabel, active && styles.prepLabelActive]}>{opt.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Optional Add-ons */}
      {addons.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Optional Add-ons</Text>
          <View style={styles.addonList}>
            {addons.map((a) => {
              const checked = selectedAddons.includes(a.id);
              return (
                <TouchableOpacity
                  key={a.id}
                  onPress={() => toggleAddon(a.id)}
                  style={styles.addonRow}
                  activeOpacity={0.8}
                >
                  <View style={styles.addonLeft}>
                    <View style={[styles.check, checked && styles.checkActive]}>
                      {checked && <Text style={styles.checkMark}>✓</Text>}
                    </View>
                    <Text style={styles.addonLabel}>{a.label}</Text>
                  </View>
                  <View style={styles.addonPriceBadge}>
                    <Text style={styles.addonPriceText}>
                      {a.price > 0 ? `+₹${a.price}` : 'FREE'}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      )}

      {/* Kitchen Note */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Note for the Kitchen</Text>
        <TextInput
          style={styles.input}
          value={note}
          onChangeText={setNote}
          placeholder="e.g., No garlic, extra crisp sourdough..."
          placeholderTextColor={colors.onSurfaceVariant}
        />
      </View>

      <TouchableOpacity style={styles.cta} onPress={handleAdd} activeOpacity={0.88}>
        <Text style={styles.ctaText}>Add to Order</Text>
        <Text style={styles.ctaPrice}>₹{total.toLocaleString('en-IN')}</Text>
      </TouchableOpacity>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  heroWrap: {
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.pureWhite,
    overflow: 'hidden',
    ...shadowSm,
  },
  heroImg: { width: '100%', aspectRatio: 4 / 3 },
  metaSection: {
    gap: spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: colors.warmSand,
    paddingBottom: spacing.lg,
  },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  amberBadge: {
    backgroundColor: colors.goldenAmber,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radii.default,
  },
  amberBadgeText: {
    fontFamily: fonts.bodyBold,
    fontSize: 10,
    letterSpacing: 1,
    color: colors.darkEspresso,
  },
  prepText: { fontFamily: fonts.mono, fontSize: 12, color: colors.onSurfaceVariant },
  title: { fontFamily: fonts.display, fontSize: 25, lineHeight: 30, color: colors.darkEspresso, flex: 1 },
  price: { fontFamily: fonts.mono, fontSize: 18, color: colors.deepTeal },
  desc: { fontFamily: fonts.body, fontSize: 14, lineHeight: 21, color: colors.onSurfaceVariant },
  section: { gap: spacing.sm },
  sectionTitle: { fontFamily: fonts.bodyBold, fontSize: 16, color: colors.darkEspresso },
  prepGrid: { flexDirection: 'row', gap: spacing.sm },
  prepCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radii.default,
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.pureWhite,
    ...shadowSm,
  },
  prepCardActive: { borderWidth: 2, borderColor: colors.deepTeal, backgroundColor: colors.paleMint },
  radio: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: colors.warmGrey,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioActive: { borderColor: colors.deepTeal },
  radioDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.deepTeal },
  prepLabel: { fontFamily: fonts.body, fontSize: 14, color: colors.darkEspresso },
  prepLabelActive: { fontFamily: fonts.bodyBold },
  addonList: { gap: spacing.sm },
  addonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderRadius: radii.default,
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.pureWhite,
    ...shadowSm,
  },
  addonLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flex: 1 },
  check: {
    width: 18,
    height: 18,
    borderRadius: 3,
    borderWidth: 1.5,
    borderColor: colors.warmGrey,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkActive: { backgroundColor: colors.deepTeal, borderColor: colors.deepTeal },
  checkMark: { color: colors.pureWhite, fontSize: 12, fontWeight: '700' },
  addonLabel: { fontFamily: fonts.body, fontSize: 14, color: colors.darkEspresso },
  addonPriceBadge: {
    backgroundColor: colors.coralSoft,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: radii.default,
  },
  addonPriceText: { fontFamily: fonts.mono, fontSize: 12, color: colors.darkEspresso },
  input: {
    borderWidth: 1,
    borderColor: colors.warmSand,
    borderRadius: radii.default,
    backgroundColor: colors.pureWhite,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.darkEspresso,
  },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.deepTeal,
    paddingHorizontal: spacing.lg,
    paddingVertical: 15,
    borderRadius: radii.default,
    ...shadowSm,
  },
  ctaText: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.pureWhite },
  ctaPrice: { fontFamily: fonts.mono, fontSize: 13, color: colors.pureWhite },
});
