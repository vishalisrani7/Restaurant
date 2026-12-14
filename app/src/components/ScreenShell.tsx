import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, fonts, radii, spacing } from '../theme/tokens';
import { Monogram } from './Monogram';
import { useApp } from '../context/AppContext';
import type { RootStackParamList } from '../navigation/types';

interface ScreenShellProps {
  children: React.ReactNode;
  backLabel?: string;
  backTo?: keyof RootStackParamList;
  rightText?: string;
  showBrandHeader?: boolean;
  showCartActions?: boolean;
  footerText?: string;
  contentPadding?: boolean;
}

export function ScreenShell({
  children,
  backLabel,
  backTo,
  rightText = 'TABLE 08',
  showBrandHeader = false,
  showCartActions = false,
  footerText = 'TABLE 08 · POWERED BY NEVER PLAIN',
  contentPadding = true,
}: ScreenShellProps) {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { cartCount } = useApp();

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      {showBrandHeader ? (
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.navigate('Welcome')}
            style={styles.brandRow}
            activeOpacity={0.75}
          >
            <Monogram size={28} />
            <View>
              <Text style={styles.brandTitle}>THE AMBER ROOM</Text>
              <Text style={styles.brandMeta}>TABLE 08 · JAIPUR</Text>
            </View>
          </TouchableOpacity>

          {showCartActions && (
            <View style={styles.actionRow}>
              <TouchableOpacity
                onPress={() => navigation.navigate('GuestWifi')}
                style={styles.iconBtn}
                accessibilityLabel="Guest Wi-Fi"
              >
                <MaterialIcons name="wifi" size={18} color={colors.darkEspresso} />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => navigation.navigate('Cart')}
                style={styles.cartBtn}
                accessibilityLabel="View order cart"
              >
                <MaterialIcons name="shopping-bag" size={18} color={colors.pureWhite} />
                {cartCount > 0 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{cartCount}</Text>
                  </View>
                )}
              </TouchableOpacity>
            </View>
          )}
        </View>
      ) : (
        <View style={styles.header}>
          {backLabel ? (
            <TouchableOpacity
              onPress={() => (backTo ? navigation.navigate(backTo as never) : navigation.goBack())}
              style={styles.backBtn}
              activeOpacity={0.7}
            >
              <MaterialIcons name="arrow-back" size={18} color={colors.darkEspresso} />
              <Text style={styles.backLabel}>{backLabel}</Text>
            </TouchableOpacity>
          ) : (
            <View style={{ width: 64 }} />
          )}
          <Text style={styles.centerBrand}>THE AMBER ROOM</Text>
          <Text style={styles.rightMeta}>{rightText}</Text>
        </View>
      )}

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, contentPadding && styles.padded]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.main}>{children}</View>
        <View style={styles.footer}>
          <Text style={styles.footerText}>{footerText}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.warmIvory,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.page,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.warmSand,
    backgroundColor: colors.warmIvory,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  brandTitle: {
    fontFamily: fonts.display,
    fontSize: 15,
    color: colors.darkEspresso,
  },
  brandMeta: {
    fontFamily: fonts.mono,
    fontSize: 10,
    color: colors.deepTeal,
    letterSpacing: 0.8,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: radii.default,
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.pureWhite,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBtn: {
    width: 36,
    height: 36,
    borderRadius: radii.default,
    backgroundColor: colors.deepTeal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 16,
    height: 16,
    borderRadius: radii.full,
    backgroundColor: colors.goldenAmber,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    fontFamily: fonts.mono,
    fontSize: 10,
    color: colors.darkEspresso,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    minWidth: 64,
  },
  backLabel: {
    fontFamily: fonts.bodyBold,
    fontSize: 14,
    color: colors.darkEspresso,
  },
  centerBrand: {
    fontFamily: fonts.display,
    fontSize: 15,
    color: colors.darkEspresso,
  },
  rightMeta: {
    fontFamily: fonts.mono,
    fontSize: 11,
    color: colors.deepTeal,
    letterSpacing: 0.6,
    minWidth: 64,
    textAlign: 'right',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  padded: {
    paddingHorizontal: spacing.page,
    paddingTop: spacing.lg,
  },
  main: {
    gap: spacing.lg,
    paddingBottom: spacing.xl,
  },
  footer: {
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.warmSand,
    alignItems: 'center',
    marginTop: spacing.md,
  },
  footerText: {
    fontFamily: fonts.mono,
    fontSize: 11,
    letterSpacing: 0.8,
    color: colors.onSurfaceVariant,
  },
});
