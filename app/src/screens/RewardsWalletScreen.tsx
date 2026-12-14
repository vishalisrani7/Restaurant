import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenShell } from '../components/ScreenShell';
import { useApp } from '../context/AppContext';
import { colors, fonts, radii, shadowSm, spacing } from '../theme/tokens';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'RewardsWallet'>;

const PERKS = [
  { id: 'p1', title: 'Free Yirgacheffe V60', cost: 250, coral: false },
  { id: 'p2', title: '₹200 Off Table Bill', cost: 200, coral: false },
  { id: 'p3', title: 'Complimentary Cardamom Bun', cost: 150, coral: true },
];

export function RewardsWalletScreen({ navigation }: Props) {
  const { rewardPoints, redeemPoints } = useApp();
  const [applied, setApplied] = useState<string[]>([]);

  const handleRedeem = (id: string, cost: number) => {
    if (applied.includes(id)) return;
    if (redeemPoints(cost)) {
      setApplied((prev) => [...prev, id]);
    }
  };

  return (
    <ScreenShell backLabel="Café" backTo="Welcome" rightText="TABLE 08">
      <View style={styles.loyaltyCard}>
        <View style={styles.rowBetween}>
          <View style={styles.goldBadge}>
            <Text style={styles.goldBadgeText}>AMBER REWARDS · GOLD TIER</Text>
          </View>
          <Text style={styles.memberId}>MEMBER #AR-884</Text>
        </View>
        <View style={styles.pointsRow}>
          <Text style={styles.pointsBig}>{rewardPoints}</Text>
          <Text style={styles.pointsLabel}>AMBER POINTS</Text>
        </View>
        <Text style={styles.cardDesc}>
          Earn 4 points per ₹100 spent and bonus points from Table Games.
        </Text>
      </View>

      <Text style={styles.heading}>Redeem at Table 08</Text>

      <View style={styles.list}>
        {PERKS.map((p) => {
          const isApplied = applied.includes(p.id);
          const disabled = !isApplied && rewardPoints < p.cost;
          return (
            <View key={p.id} style={styles.perkCard}>
              <View style={{ flex: 1, gap: 3 }}>
                <Text style={styles.perkTitle}>{p.title}</Text>
                <Text style={styles.perkCost}>{p.cost} POINTS</Text>
              </View>
              <TouchableOpacity
                disabled={disabled}
                onPress={() => handleRedeem(p.id, p.cost)}
                style={[
                  styles.redeemBtn,
                  isApplied
                    ? styles.appliedBtn
                    : p.coral
                      ? styles.coralBtn
                      : styles.tealBtn,
                  disabled && { opacity: 0.4 },
                ]}
              >
                <Text
                  style={[
                    styles.redeemText,
                    isApplied && { color: colors.deepTeal },
                    p.coral && !isApplied && { color: colors.darkEspresso },
                  ]}
                >
                  {isApplied ? 'Applied' : 'Redeem'}
                </Text>
              </TouchableOpacity>
            </View>
          );
        })}
      </View>

      <TouchableOpacity
        style={styles.backMenuBtn}
        onPress={() => navigation.navigate('Menu')}
      >
        <Text style={styles.backMenuText}>Back to Digital Menu</Text>
      </TouchableOpacity>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  loyaltyCard: {
    borderRadius: radii.md,
    backgroundColor: colors.deepTeal,
    padding: spacing.lg,
    gap: spacing.md,
    ...shadowSm,
  },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  goldBadge: {
    backgroundColor: colors.goldenAmber,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radii.default,
  },
  goldBadgeText: { fontFamily: fonts.bodyBold, fontSize: 10, letterSpacing: 0.8, color: colors.darkEspresso },
  memberId: { fontFamily: fonts.mono, fontSize: 11, color: colors.paleMint },
  pointsRow: { flexDirection: 'row', alignItems: 'baseline', gap: spacing.sm },
  pointsBig: { fontFamily: fonts.display, fontSize: 36, color: colors.pureWhite },
  pointsLabel: { fontFamily: fonts.mono, fontSize: 12, color: colors.goldenAmber },
  cardDesc: { fontFamily: fonts.body, fontSize: 14, color: colors.paleMint },
  heading: { fontFamily: fonts.display, fontSize: 22, color: colors.darkEspresso },
  list: { gap: spacing.md },
  perkCard: {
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
  perkTitle: { fontFamily: fonts.bodyBold, fontSize: 15, color: colors.darkEspresso },
  perkCost: { fontFamily: fonts.mono, fontSize: 12, color: colors.deepTeal },
  redeemBtn: { paddingHorizontal: spacing.md, paddingVertical: 8, borderRadius: radii.default },
  tealBtn: { backgroundColor: colors.deepTeal },
  coralBtn: { backgroundColor: colors.coral },
  appliedBtn: { backgroundColor: colors.paleMint },
  redeemText: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.pureWhite },
  backMenuBtn: {
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.pureWhite,
    borderRadius: radii.default,
    paddingVertical: 14,
    alignItems: 'center',
    ...shadowSm,
  },
  backMenuText: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.darkEspresso },
});
