import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaterialIcons } from '@expo/vector-icons';
import { ScreenShell } from '../components/ScreenShell';
import { useApp } from '../context/AppContext';
import { colors, fonts, radii, shadowSm, spacing } from '../theme/tokens';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Cart'>;

export function CartScreen({ navigation }: Props) {
  const { cart, updateCartQty, placeOrder } = useApp();
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;

  return (
    <ScreenShell backLabel="Menu" backTo="Menu" rightText="TABLE 08">
      <View style={styles.intro}>
        <Text style={styles.eyebrow}>YOUR TABLE ORDER</Text>
        <Text style={styles.title}>Order Summary</Text>
      </View>

      {cart.length === 0 ? (
        <View style={styles.emptyCard}>
          <MaterialIcons name="shopping-bag" size={32} color={colors.warmGrey} />
          <Text style={styles.emptyText}>Your table order is empty right now.</Text>
          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => navigation.navigate('Menu')}
          >
            <Text style={styles.primaryBtnText}>Browse Menu</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <View style={styles.list}>
            {cart.map((item, idx) => (
              <View key={`${item.menuItemId}-${idx}`} style={styles.rowCard}>
                <View style={{ flex: 1, gap: 3 }}>
                  <Text style={styles.itemTitle}>{item.name}</Text>
                  <Text style={styles.itemNote}>{item.note}</Text>
                  <Text style={styles.priceMono}>₹{item.price}</Text>
                </View>
                <View style={styles.stepper}>
                  <TouchableOpacity
                    style={styles.stepBtn}
                    onPress={() => updateCartQty(idx, -1)}
                  >
                    <Text style={styles.stepSymbol}>−</Text>
                  </TouchableOpacity>
                  <Text style={styles.qty}>{item.qty}</Text>
                  <TouchableOpacity
                    style={styles.stepBtn}
                    onPress={() => updateCartQty(idx, 1)}
                  >
                    <Text style={styles.stepSymbol}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.totalsCard}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Subtotal</Text>
              <Text style={styles.totalMono}>₹{subtotal.toLocaleString('en-IN')}</Text>
            </View>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>GST (5%)</Text>
              <Text style={styles.totalMono}>₹{tax.toLocaleString('en-IN')}</Text>
            </View>
            <View style={[styles.totalRow, styles.grandRow]}>
              <Text style={styles.grandLabel}>Total Due</Text>
              <Text style={styles.grandValue}>₹{total.toLocaleString('en-IN')}</Text>
            </View>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.primaryBtn}
              activeOpacity={0.85}
              onPress={() => {
                placeOrder();
                navigation.navigate('OrderTracking');
              }}
            >
              <MaterialIcons name="check-circle" size={18} color={colors.pureWhite} />
              <Text style={styles.primaryBtnText}>Send Order to Kitchen</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.secondaryBtn}
              activeOpacity={0.85}
              onPress={() => navigation.navigate('Menu')}
            >
              <Text style={styles.secondaryBtnText}>Add More Items</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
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
  title: { fontFamily: fonts.display, fontSize: 26, color: colors.darkEspresso },
  list: { gap: spacing.md },
  rowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.pureWhite,
    ...shadowSm,
  },
  itemTitle: { fontFamily: fonts.bodyBold, fontSize: 15, color: colors.darkEspresso },
  itemNote: { fontFamily: fonts.body, fontSize: 13, color: colors.onSurfaceVariant },
  priceMono: { fontFamily: fonts.mono, fontSize: 12, color: colors.deepTeal },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: colors.warmSand,
    borderRadius: radii.default,
    backgroundColor: colors.warmIvory,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  stepBtn: { width: 28, height: 28, alignItems: 'center', justifyContent: 'center' },
  stepSymbol: { fontSize: 16, color: colors.darkEspresso },
  qty: { fontFamily: fonts.mono, fontSize: 13, width: 20, textAlign: 'center', color: colors.darkEspresso },
  totalsCard: {
    padding: spacing.lg,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.pureWhite,
    gap: spacing.sm,
    ...shadowSm,
  },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalLabel: { fontFamily: fonts.body, fontSize: 14, color: colors.onSurfaceVariant },
  totalMono: { fontFamily: fonts.mono, fontSize: 13, color: colors.darkEspresso },
  grandRow: { borderTopWidth: 1, borderTopColor: colors.warmSand, paddingTop: spacing.sm },
  grandLabel: { fontFamily: fonts.bodyBold, fontSize: 16, color: colors.darkEspresso },
  grandValue: { fontFamily: fonts.mono, fontSize: 18, color: colors.deepTeal },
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
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.coral,
    backgroundColor: colors.pureWhite,
    borderRadius: radii.default,
    paddingVertical: 12,
  },
  secondaryBtnText: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.darkEspresso },
  emptyCard: {
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.xl,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.pureWhite,
  },
  emptyText: { fontFamily: fonts.body, fontSize: 14, color: colors.onSurfaceVariant },
});
