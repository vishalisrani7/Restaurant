import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ScreenShell } from '../components/ScreenShell';
import { colors, fonts, radii, shadowSm, spacing } from '../theme/tokens';

const PLAYERS = [
  { name: 'Kabir', clue: '"Warm"' },
  { name: 'Meera', clue: '"Citrus"' },
  { name: 'Rhea', clue: '"Aromatic"' },
  { name: 'You', clue: '"Bun"' },
];

export function ImposterRoomScreen() {
  const [hidden, setHidden] = useState(false);
  const [selected, setSelected] = useState('Meera');
  const [locked, setLocked] = useState(false);

  return (
    <ScreenShell backLabel="Lobby" backTo="PlayTogether" rightText="#AMB-82">
      <View style={styles.topRow}>
        <View>
          <Text style={styles.eyebrow}>ESPRESSO IMPOSTER · ROUND 2</Text>
          <Text style={styles.title}>Find the Imposter</Text>
        </View>
        <View style={styles.timerBox}>
          <Text style={styles.timerLabel}>TIME</Text>
          <Text style={styles.timerVal}>01:42</Text>
        </View>
      </View>

      <View style={styles.wordCard}>
        <Text style={styles.wordMeta}>YOUR ROLE · TABLE 08</Text>
        <Text style={styles.wordText}>{hidden ? '••••••••' : 'CARDAMOM'}</Text>
        <Text style={styles.wordDesc}>
          Give a one-word clue without giving it away to the imposter.
        </Text>
        <TouchableOpacity style={styles.hideBtn} onPress={() => setHidden((h) => !h)}>
          <Text style={styles.hideBtnText}>{hidden ? 'Reveal Word' : 'Hide Word'}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <View style={styles.rowBetween}>
          <Text style={styles.sectionTitle}>Vote at Table 08</Text>
          <Text style={styles.wordMeta}>4 PLAYERS</Text>
        </View>
        <View style={styles.grid}>
          {PLAYERS.map((p) => {
            const active = selected === p.name;
            return (
              <TouchableOpacity
                key={p.name}
                style={[styles.voteCard, active && styles.voteCardActive]}
                onPress={() => {
                  setSelected(p.name);
                  setLocked(false);
                }}
              >
                <Text style={[styles.playerName, active && { fontFamily: fonts.bodyBold }]}>
                  {p.name}
                </Text>
                <Text style={styles.playerClue}>Clue: {p.clue}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <TouchableOpacity style={styles.primaryBtn} onPress={() => setLocked(true)}>
        <Text style={styles.primaryText}>
          {locked ? 'Vote Locked · Waiting for Table' : `Lock In Vote for ${selected}`}
        </Text>
      </TouchableOpacity>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  eyebrow: { fontFamily: fonts.bodyBold, fontSize: 10, letterSpacing: 1.2, color: colors.deepTeal },
  title: { fontFamily: fonts.display, fontSize: 24, color: colors.darkEspresso },
  timerBox: {
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radii.default,
    backgroundColor: colors.goldenAmber,
    borderWidth: 1,
    borderColor: colors.warmSand,
    alignItems: 'center',
  },
  timerLabel: { fontFamily: fonts.mono, fontSize: 10, color: colors.darkEspresso },
  timerVal: { fontFamily: fonts.mono, fontSize: 15, color: colors.darkEspresso },
  wordCard: {
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.coral,
    backgroundColor: colors.pureWhite,
    padding: spacing.lg,
    alignItems: 'center',
    gap: spacing.xs,
    ...shadowSm,
  },
  wordMeta: { fontFamily: fonts.mono, fontSize: 11, color: colors.onSurfaceVariant },
  wordText: {
    fontFamily: fonts.display,
    fontSize: 32,
    letterSpacing: 1.5,
    color: colors.deepTeal,
    marginVertical: 4,
  },
  wordDesc: {
    fontFamily: fonts.body,
    fontSize: 13,
    textAlign: 'center',
    color: colors.onSurfaceVariant,
  },
  hideBtn: {
    marginTop: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
    borderRadius: radii.default,
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.warmIvory,
  },
  hideBtnText: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.darkEspresso },
  section: { gap: spacing.sm },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionTitle: { fontFamily: fonts.bodyBold, fontSize: 16, color: colors.darkEspresso },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  voteCard: {
    width: '48%',
    padding: spacing.md,
    borderRadius: radii.default,
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.pureWhite,
    gap: 2,
    ...shadowSm,
  },
  voteCardActive: {
    borderWidth: 2,
    borderColor: colors.coral,
    backgroundColor: colors.goldenAmberSoft,
  },
  playerName: { fontFamily: fonts.body, fontSize: 15, color: colors.darkEspresso },
  playerClue: { fontFamily: fonts.mono, fontSize: 11, color: colors.onSurfaceVariant },
  primaryBtn: {
    backgroundColor: colors.deepTeal,
    borderRadius: radii.default,
    paddingVertical: 14,
    alignItems: 'center',
    ...shadowSm,
  },
  primaryText: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.pureWhite },
});
