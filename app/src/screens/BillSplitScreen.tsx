import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaterialIcons } from '@expo/vector-icons';
import { ScreenShell } from '../components/ScreenShell';
import { Monogram } from '../components/Monogram';
import { useApp } from '../context/AppContext';
import { colors, fonts, radii, shadowSm, spacing } from '../theme/tokens';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'BillSplit'>;

export function BillSplitScreen({ navigation }: Props) {
  const { cart, activeOrderId } = useApp();
  const [split, setSplit] = useState<1 | 2 | 4>(2);

  const items =
    cart.length > 0
      ? cart
      : [
          { menuItemId: 'truffle-tartine', name: 'Truffle Mushroom Tartine', note: '', price: 640, qty: 1 },
          { menuItemId: 'uji-matcha-oat', name: 'Uji Matcha Oat', note: '', price: 390, qty: 1 },
        ];
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;
  const share = Math.ceil(total / split);

  return (
    <ScreenShell backLabel="Order" backTo="OrderTracking" rightText="TABLE 08">
      <View style={styles.headerCard}>
        <Monogram size={32} />
        <Text style={styles.brand}>THE AMBER ROOM</Text>
        <Text style={styles.addr}>14 Ashoka Marg, C-Scheme, Jaipur 302001</Text>
        <Text style={styles.gst}>GSTIN 08AABCA4921K1Z8 · TICKET {activeOrderId}</Text>
      </View>

      <View style={styles.card}>
        {items.map((item, idx) => (
          <View key={idx} style={styles.row}>
            <Text style={styles.itemText}>
              {item.qty}x {item.name}
            </Text>
            <Text style={styles.mono}>₹{(item.price * item.qty).toLocaleString('en-IN')}</Text>
          </View>
        ))}
        <View style={[styles.row, styles.divider]}>
          <Text style={styles.muted}>CGST (2.5%) + SGST (2.5%)</Text>
          <Text style={styles.mono}>₹{tax.toLocaleString('en-IN')}</Text>
        </View>
        <View style={[styles.row, styles.divider]}>
          <Text style={styles.grandLabel}>Grand Total</Text>
          <Text style={styles.grandVal}>₹{total.toLocaleString('en-IN')}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.row}>
          <Text style={styles.grandLabel}>Split Bill</Text>
          <Text style={styles.perGuest}>
            {split === 1 ? 'FULL TABLE BILL' : `₹${share.toLocaleString('en-IN')} / GUEST`}
          </Text>
        </View>
        <View style={styles.splitGrid}>
          {([1, 2, 4] as const).map((n) => {
            const active = split === n;
            return (
              <TouchableOpacity
                key={n}
                style={[styles.splitBtn, active && styles.splitBtnActive]}
                onPress={() => setSplit(n)}
              >
                <Text style={[styles.splitText, active && styles.splitTextActive]}>
                  {n === 1 ? 'Full Bill' : `Split ${n}`}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <TouchableOpacity
        style={styles.payBtn}
        onPress={() => navigation.navigate('Feedback')}
        activeOpacity={0.88}
      >
        <MaterialIcons name="payments" size={18} color={colors.pureWhite} />
        <Text style={styles.payText}>
          {split === 1
            ? `Pay Full Bill · ₹${total.toLocaleString('en-IN')}`
            : `Pay Share · ₹${share.toLocaleString('en-IN')}`}
        </Text>
      </TouchableOpacity>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  headerCard: {
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.pureWhite,
    padding: spacing.lg,
    alignItems: 'center',
    gap: 4,
    ...shadowSm,
  },
  brand: { fontFamily: fonts.display, fontSize: 20, color: colors.darkEspresso },
  addr: { fontFamily: fonts.body, fontSize: 13, color: colors.onSurfaceVariant },
  gst: { fontFamily: fonts.mono, fontSize: 11, color: colors.onSurfaceVariant },
  card: {
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.pureWhite,
    padding: spacing.lg,
    gap: spacing.sm,
    ...shadowSm,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  divider: { borderTopWidth: 1, borderTopColor: colors.warmSand, paddingTop: spacing.sm },
  itemText: { fontFamily: fonts.body, fontSize: 14, color: colors.darkEspresso, flex: 1 },
  muted: { fontFamily: fonts.body, fontSize: 13, color: colors.onSurfaceVariant },
  mono: { fontFamily: fonts.mono, fontSize: 13, color: colors.darkEspresso },
  grandLabel: { fontFamily: fonts.bodyBold, fontSize: 16, color: colors.darkEspresso },
  grandVal: { fontFamily: fonts.mono, fontSize: 18, color: colors.deepTeal },
  section: { gap: spacing.sm },
  perGuest: { fontFamily: fonts.mono, fontSize: 12, color: colors.deepTeal },
  splitGrid: { flexDirection: 'row', gap: spacing.sm },
  splitBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: radii.default,
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.pureWhite,
    alignItems: 'center',
    ...shadowSm,
  },
  splitBtnActive: { backgroundColor: colors.deepTeal, borderColor: colors.deepTeal },
  splitText: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.darkEspresso },
  splitTextActive: { color: colors.pureWhite },
  payBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.deepTeal,
    borderRadius: radii.default,
    paddingVertical: 14,
    ...shadowSm,
  },
  payText: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.pureWhite },
});
