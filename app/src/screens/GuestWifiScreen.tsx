import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { MaterialIcons } from '@expo/vector-icons';
import { ScreenShell } from '../components/ScreenShell';
import { colors, fonts, radii, shadowSm, spacing } from '../theme/tokens';

export function GuestWifiScreen() {
  const [copied, setCopied] = useState(false);
  const [connected, setConnected] = useState(false);

  const handleCopy = async () => {
    await Clipboard.setStringAsync('amber1928');
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <ScreenShell backLabel="Home" backTo="Welcome" rightText="TABLE 08">
      <View style={styles.hero}>
        <View style={styles.iconCircle}>
          <MaterialIcons name="wifi" size={28} color={colors.deepTeal} />
        </View>
        <Text style={styles.eyebrow}>COMPLIMENTARY GUEST ACCESS</Text>
        <Text style={styles.title}>Stay awhile, stay connected.</Text>
        <Text style={styles.desc}>
          High-speed fibre for work, reading, and table games at THE AMBER ROOM.
        </Text>
      </View>

      <View style={styles.card}>
        <View style={styles.credRowTop}>
          <View>
            <Text style={styles.label}>NETWORK NAME (SSID)</Text>
            <Text style={styles.value}>AMBER_GUEST</Text>
          </View>
          <View style={styles.readyPill}>
            <Text style={styles.readyText}>5 GHZ READY</Text>
          </View>
        </View>

        <View style={styles.credRow}>
          <View>
            <Text style={styles.label}>PASSCODE</Text>
            <Text style={[styles.value, { color: colors.deepTeal }]}>amber1928</Text>
          </View>
          <TouchableOpacity style={styles.copyBtn} onPress={handleCopy} activeOpacity={0.8}>
            <MaterialIcons name="content-copy" size={16} color={colors.deepTeal} />
            <Text style={styles.copyText}>{copied ? 'Copied' : 'Copy'}</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => setConnected(true)}
          activeOpacity={0.85}
        >
          <MaterialIcons name="verified-user" size={18} color={colors.pureWhite} />
          <Text style={styles.primaryText}>
            {connected ? 'Connected to AMBER_GUEST' : 'Connect to AMBER_GUEST'}
          </Text>
        </TouchableOpacity>
        <Text style={styles.statusMeta}>
          {connected
            ? 'CONNECTED · HIGH-SPEED FIBRE ACTIVE'
            : 'SESSION VALID FOR 4 HOURS · TABLE 08'}
        </Text>
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', gap: spacing.xs, paddingTop: spacing.xl },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.paleMint,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
    ...shadowSm,
  },
  eyebrow: { fontFamily: fonts.bodyBold, fontSize: 11, letterSpacing: 1.2, color: colors.deepTeal },
  title: {
    fontFamily: fonts.display,
    fontSize: 26,
    textAlign: 'center',
    color: colors.darkEspresso,
  },
  desc: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
    color: colors.onSurfaceVariant,
  },
  card: {
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.pureWhite,
    padding: spacing.lg,
    gap: spacing.md,
    ...shadowSm,
  },
  credRowTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colors.warmSand,
    paddingBottom: spacing.md,
  },
  credRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  label: {
    fontFamily: fonts.bodyBold,
    fontSize: 10,
    letterSpacing: 1,
    color: colors.onSurfaceVariant,
  },
  value: { fontFamily: fonts.mono, fontSize: 16, color: colors.darkEspresso, marginTop: 2 },
  readyPill: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radii.full,
    backgroundColor: colors.paleMint,
    borderWidth: 1,
    borderColor: colors.warmSand,
  },
  readyText: { fontFamily: fonts.bodyBold, fontSize: 10, letterSpacing: 1, color: colors.success },
  copyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radii.default,
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.warmIvory,
  },
  copyText: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.darkEspresso },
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
  primaryText: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.pureWhite },
  statusMeta: {
    fontFamily: fonts.mono,
    fontSize: 11,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
  },
});
