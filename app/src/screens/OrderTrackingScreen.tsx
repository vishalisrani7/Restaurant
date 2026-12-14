import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaterialIcons } from '@expo/vector-icons';
import { ScreenShell } from '../components/ScreenShell';
import { useApp } from '../context/AppContext';
import { colors, fonts, radii, shadowSm, spacing } from '../theme/tokens';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'OrderTracking'>;

export function OrderTrackingScreen({ navigation }: Props) {
  const { activeOrderId } = useApp();
  const [called, setCalled] = useState(false);

  return (
    <ScreenShell backLabel="Menu" backTo="Menu" rightText={activeOrderId}>
      {/* Live Status Banner */}
      <View style={styles.banner}>
        <View style={styles.rowBetween}>
          <Text style={styles.eyebrow}>TABLE 08 · LIVE STATUS</Text>
          <View style={styles.estBadge}>
            <Text style={styles.estText}>EST. 11 MIN</Text>
          </View>
        </View>
        <Text style={styles.bannerTitle}>Crafting your order at the bar.</Text>
        <Text style={styles.bannerDesc}>
          Our kitchen and slow bar have received your ticket and started preparation.
        </Text>
      </View>

      {/* Step Timeline */}
      <View style={styles.timeline}>
        <View style={styles.step}>
          <View style={[styles.stepCircle, { backgroundColor: colors.success }]}>
            <MaterialIcons name="check" size={16} color={colors.pureWhite} />
          </View>
          <View style={styles.stepText}>
            <Text style={styles.stepTitle}>Order Received</Text>
            <Text style={styles.stepMono}>10:14 AM · Sent to Kitchen &amp; Bar</Text>
          </View>
        </View>

        <View style={styles.step}>
          <View style={[styles.stepCircle, { backgroundColor: colors.deepTeal }]}>
            <MaterialIcons name="restaurant" size={16} color={colors.pureWhite} />
          </View>
          <View style={styles.stepText}>
            <Text style={[styles.stepTitle, { color: colors.deepTeal }]}>
              Preparing &amp; Brewing
            </Text>
            <Text style={styles.stepDesc}>
              Truffle Tartine on the pass; Uji Matcha whisking now.
            </Text>
          </View>
        </View>

        <View style={styles.step}>
          <View style={styles.stepCircleIdle}>
            <MaterialIcons name="room-service" size={16} color={colors.onSurfaceVariant} />
          </View>
          <View style={styles.stepText}>
            <Text style={[styles.stepTitle, { color: colors.onSurfaceVariant }]}>
              Served to Table 08
            </Text>
            <Text style={styles.stepDesc}>Brought directly to your table.</Text>
          </View>
        </View>
      </View>

      {/* While You Wait */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>While You Wait</Text>
        <TouchableOpacity
          style={styles.playCard}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('PlayTogether')}
        >
          <View style={styles.playIcon}>
            <MaterialIcons name="sports-esports" size={20} color={colors.darkEspresso} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.stepTitle}>Play Together at Table 08</Text>
            <Text style={styles.stepDesc}>Join Imposter or Trivia with nearby tables.</Text>
          </View>
          <MaterialIcons name="arrow-forward" size={18} color={colors.coral} />
        </TouchableOpacity>
      </View>

      {/* Actions */}
      <View style={styles.actionGrid}>
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => navigation.navigate('BillSplit')}
          activeOpacity={0.85}
        >
          <MaterialIcons name="receipt-long" size={18} color={colors.deepTeal} />
          <Text style={styles.actionText}>View Bill</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => setCalled(true)}
          activeOpacity={0.85}
        >
          <MaterialIcons name="notifications-active" size={18} color={colors.coral} />
          <Text style={styles.actionText}>{called ? 'Host Notified' : 'Call Server'}</Text>
        </TouchableOpacity>
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  banner: {
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.paleMint,
    padding: spacing.lg,
    gap: spacing.xs,
    ...shadowSm,
  },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  eyebrow: { fontFamily: fonts.bodyBold, fontSize: 11, letterSpacing: 1.2, color: colors.deepTeal },
  estBadge: {
    backgroundColor: colors.goldenAmber,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radii.default,
  },
  estText: { fontFamily: fonts.mono, fontSize: 11, color: colors.darkEspresso },
  bannerTitle: { fontFamily: fonts.display, fontSize: 25, lineHeight: 31, color: colors.darkEspresso },
  bannerDesc: { fontFamily: fonts.body, fontSize: 14, lineHeight: 20, color: colors.onSurfaceVariant },
  timeline: {
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.pureWhite,
    padding: spacing.lg,
    gap: spacing.md,
    ...shadowSm,
  },
  step: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepCircleIdle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.warmIvory,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: { flex: 1 },
  stepTitle: { fontFamily: fonts.bodyBold, fontSize: 15, color: colors.darkEspresso },
  stepMono: { fontFamily: fonts.mono, fontSize: 11, color: colors.onSurfaceVariant },
  stepDesc: { fontFamily: fonts.body, fontSize: 13, color: colors.onSurfaceVariant },
  section: { gap: spacing.sm },
  sectionTitle: { fontFamily: fonts.bodyBold, fontSize: 16, color: colors.darkEspresso },
  playCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.coral,
    backgroundColor: colors.pureWhite,
    ...shadowSm,
  },
  playIcon: {
    width: 40,
    height: 40,
    borderRadius: radii.default,
    backgroundColor: colors.goldenAmber,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionGrid: { flexDirection: 'row', gap: spacing.sm },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 14,
    borderRadius: radii.default,
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.pureWhite,
    ...shadowSm,
  },
  actionText: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.darkEspresso },
});
