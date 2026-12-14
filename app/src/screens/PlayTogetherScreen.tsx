import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaterialIcons } from '@expo/vector-icons';
import { ScreenShell } from '../components/ScreenShell';
import { colors, fonts, radii, shadowSm, spacing } from '../theme/tokens';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'PlayTogether'>;

export function PlayTogetherScreen({ navigation }: Props) {
  const [mode, setMode] = useState<'table' | 'lobby'>('table');
  const [readyIds, setReadyIds] = useState<string[]>([]);

  const markReady = (id: string) => {
    setReadyIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <ScreenShell backLabel="Café" backTo="Welcome" rightText="TBL 08">
      <View style={styles.intro}>
        <View style={styles.amberBadge}>
          <Text style={styles.amberBadgeText}>SOCIAL LOUNGE · LIVE ROOMS</Text>
        </View>
        <Text style={styles.title}>Play Together</Text>
        <Text style={styles.desc}>
          Challenge your table or join nearby tables for café reward points.
        </Text>
      </View>

      <View style={styles.switcher}>
        <TouchableOpacity
          style={[styles.switchBtn, mode === 'table' && styles.switchActive]}
          onPress={() => setMode('table')}
        >
          <Text style={[styles.switchText, mode === 'table' && styles.switchTextActive]}>
            Same Table
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.switchBtn, mode === 'lobby' && styles.switchActive]}
          onPress={() => setMode('lobby')}
        >
          <Text style={[styles.switchText, mode === 'lobby' && styles.switchTextActive]}>
            Cross-Table
          </Text>
        </TouchableOpacity>
      </View>

      {mode === 'table' ? (
        <View style={styles.cards}>
          <View style={[styles.gameCard, { borderColor: colors.coral }]}>
            <View style={styles.gameTop}>
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={styles.gameMeta}>3–8 PLAYERS · DECEPTION</Text>
                <Text style={styles.gameTitle}>Espresso Imposter</Text>
                <Text style={styles.gameDesc}>
                  One person at Table 08 doesn&apos;t know the secret word. Spot them before the
                  timer runs out.
                </Text>
              </View>
              <View style={[styles.gameIcon, { backgroundColor: colors.goldenAmber }]}>
                <MaterialIcons name="theater-comedy" size={22} color={colors.darkEspresso} />
              </View>
            </View>
            <View style={styles.gameFooter}>
              <Text style={styles.roomMeta}>ROOM #AMB-82</Text>
              <TouchableOpacity
                style={styles.coralBtn}
                onPress={() => navigation.navigate('ImposterRoom')}
              >
                <Text style={styles.coralBtnText}>Host Room</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.gameCard}>
            <View style={styles.gameTop}>
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={styles.gameMeta}>2–6 PLAYERS · QUICK ROUND</Text>
                <Text style={styles.gameTitle}>Roast &amp; Riddle Trivia</Text>
                <Text style={styles.gameDesc}>
                  60-second coffee, cinema, and Jaipur culture trivia for your table.
                </Text>
              </View>
              <View style={[styles.gameIcon, { backgroundColor: colors.paleMint }]}>
                <MaterialIcons name="quiz" size={22} color={colors.deepTeal} />
              </View>
            </View>
            <View style={styles.gameFooter}>
              <View style={styles.amberBadge}>
                <Text style={styles.amberBadgeText}>WIN +30 PTS</Text>
              </View>
              <TouchableOpacity style={styles.tealBtn} onPress={() => markReady('trivia')}>
                <Text style={styles.tealBtnText}>
                  {readyIds.includes('trivia') ? 'Ready!' : 'Start Round'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      ) : (
        <View style={styles.cards}>
          <View style={styles.lobbyRow}>
            <View style={{ gap: 2 }}>
              <Text style={styles.lobbyTitle}>Table 03 · Imposter Room</Text>
              <Text style={styles.gameMeta}>4 / 6 PLAYERS · WAITING</Text>
            </View>
            <TouchableOpacity
              style={styles.coralBtn}
              onPress={() => navigation.navigate('ImposterRoom')}
            >
              <Text style={styles.coralBtnText}>Join</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.lobbyRow}>
            <View style={{ gap: 2 }}>
              <Text style={styles.lobbyTitle}>Table 11 · Trivia Duel</Text>
              <Text style={styles.gameMeta}>2 / 4 PLAYERS · STARTING</Text>
            </View>
            <TouchableOpacity style={styles.coralBtn} onPress={() => markReady('t11')}>
              <Text style={styles.coralBtnText}>
                {readyIds.includes('t11') ? 'Ready!' : 'Join'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Leaderboard */}
      <View style={styles.leaderboard}>
        <View style={styles.lbHeader}>
          <Text style={styles.lbTitle}>Today&apos;s Table Leaderboard</Text>
          <View style={styles.amberBadge}>
            <Text style={styles.amberBadgeText}>LIVE</Text>
          </View>
        </View>
        <View style={styles.lbRow}>
          <Text style={styles.lbName}>1. Table 03</Text>
          <Text style={styles.lbPts}>420 PTS</Text>
        </View>
        <View style={[styles.lbRow, styles.lbYou]}>
          <Text style={[styles.lbName, { color: colors.deepTeal, fontFamily: fonts.bodyBold }]}>
            2. Table 08 (You)
          </Text>
          <Text style={[styles.lbPts, { fontFamily: fonts.mono }]}>340 PTS</Text>
        </View>
        <View style={[styles.lbRow, { borderBottomWidth: 0 }]}>
          <Text style={[styles.lbName, { color: colors.onSurfaceVariant }]}>3. Table 11</Text>
          <Text style={[styles.lbPts, { color: colors.onSurfaceVariant }]}>290 PTS</Text>
        </View>
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  intro: { gap: 6 },
  amberBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.goldenAmber,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radii.default,
  },
  amberBadgeText: { fontFamily: fonts.mono, fontSize: 10, color: colors.darkEspresso },
  title: { fontFamily: fonts.display, fontSize: 26, color: colors.darkEspresso },
  desc: { fontFamily: fonts.body, fontSize: 14, color: colors.onSurfaceVariant },
  switcher: {
    flexDirection: 'row',
    gap: 4,
    padding: 4,
    borderRadius: radii.default,
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.pureWhite,
    ...shadowSm,
  },
  switchBtn: { flex: 1, paddingVertical: 8, borderRadius: radii.default, alignItems: 'center' },
  switchActive: { backgroundColor: colors.deepTeal },
  switchText: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.onSurfaceVariant },
  switchTextActive: { color: colors.pureWhite },
  cards: { gap: spacing.md },
  gameCard: {
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.pureWhite,
    padding: spacing.lg,
    gap: spacing.md,
    ...shadowSm,
  },
  gameTop: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.sm },
  gameMeta: { fontFamily: fonts.mono, fontSize: 11, color: colors.deepTeal },
  gameTitle: { fontFamily: fonts.display, fontSize: 21, color: colors.darkEspresso },
  gameDesc: { fontFamily: fonts.body, fontSize: 13, lineHeight: 19, color: colors.onSurfaceVariant },
  gameIcon: {
    width: 40,
    height: 40,
    borderRadius: radii.default,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gameFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.warmSand,
  },
  roomMeta: { fontFamily: fonts.mono, fontSize: 12, color: colors.onSurfaceVariant },
  coralBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
    borderRadius: radii.default,
    backgroundColor: colors.coral,
  },
  coralBtnText: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.darkEspresso },
  tealBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
    borderRadius: radii.default,
    backgroundColor: colors.deepTeal,
  },
  tealBtnText: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.pureWhite },
  lobbyRow: {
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
  lobbyTitle: { fontFamily: fonts.bodyBold, fontSize: 15, color: colors.darkEspresso },
  leaderboard: {
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.pureWhite,
    padding: spacing.md,
    gap: 6,
    ...shadowSm,
  },
  lbHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  lbTitle: { fontFamily: fonts.bodyBold, fontSize: 15, color: colors.darkEspresso },
  lbRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    paddingHorizontal: 6,
    borderBottomWidth: 1,
    borderBottomColor: colors.warmSand,
  },
  lbYou: { backgroundColor: colors.paleMint, borderRadius: radii.default },
  lbName: { fontFamily: fonts.body, fontSize: 14, color: colors.darkEspresso },
  lbPts: { fontFamily: fonts.mono, fontSize: 12, color: colors.deepTeal },
});
