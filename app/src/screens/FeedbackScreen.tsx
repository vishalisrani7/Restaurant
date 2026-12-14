import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaterialIcons } from '@expo/vector-icons';
import { ScreenShell } from '../components/ScreenShell';
import { useApp } from '../context/AppContext';
import { colors, fonts, radii, shadowSm, spacing } from '../theme/tokens';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Feedback'>;

export function FeedbackScreen({ navigation }: Props) {
  const { addRewardPoints } = useApp();
  const [rating, setRating] = useState(5);
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!submitted) {
      addRewardPoints(45);
      setSubmitted(true);
    }
  };

  return (
    <ScreenShell rightText="TABLE 08">
      <View style={styles.hero}>
        <View style={styles.ptsBadge}>
          <Text style={styles.ptsText}>+45 AMBER REWARDS POINTS</Text>
        </View>
        <Text style={styles.title}>Thank you for visiting THE AMBER ROOM.</Text>
        <Text style={styles.desc}>How was your coffee, food, and time with us today?</Text>
      </View>

      <View style={styles.stars}>
        {[1, 2, 3, 4, 5].map((s) => (
          <TouchableOpacity key={s} onPress={() => setRating(s)} activeOpacity={0.7}>
            <MaterialIcons
              name={s <= rating ? 'star' : 'star-border'}
              size={34}
              color={s <= rating ? colors.coral : colors.warmSand}
            />
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Share a note</Text>
        <TextInput
          style={styles.textarea}
          multiline
          numberOfLines={3}
          value={note}
          onChangeText={setNote}
          placeholder="Loved the Yirgacheffe pour-over and warm service..."
          placeholderTextColor={colors.onSurfaceVariant}
          textAlignVertical="top"
        />
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.primaryBtn} onPress={handleSubmit}>
          <Text style={styles.primaryText}>
            {submitted ? 'Thank you! Feedback Saved' : 'Submit Feedback'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.coralOutlineBtn}
          onPress={() => navigation.navigate('RewardsWallet')}
        >
          <Text style={styles.secondaryText}>View Rewards Wallet</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={() => navigation.navigate('Welcome')}
        >
          <Text style={styles.secondaryText}>Return to THE AMBER ROOM</Text>
        </TouchableOpacity>
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', gap: spacing.xs, paddingTop: spacing.xl },
  ptsBadge: {
    backgroundColor: colors.goldenAmber,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: radii.full,
    ...shadowSm,
  },
  ptsText: { fontFamily: fonts.mono, fontSize: 11, color: colors.darkEspresso },
  title: {
    fontFamily: fonts.display,
    fontSize: 26,
    lineHeight: 32,
    textAlign: 'center',
    color: colors.darkEspresso,
  },
  desc: { fontFamily: fonts.body, fontSize: 14, textAlign: 'center', color: colors.onSurfaceVariant },
  stars: { flexDirection: 'row', justifyContent: 'center', gap: spacing.md },
  field: { gap: spacing.xs },
  label: { fontFamily: fonts.bodyBold, fontSize: 15, color: colors.darkEspresso },
  textarea: {
    minHeight: 88,
    borderWidth: 1,
    borderColor: colors.warmSand,
    borderRadius: radii.default,
    backgroundColor: colors.pureWhite,
    padding: spacing.md,
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.darkEspresso,
  },
  actions: { gap: spacing.sm },
  primaryBtn: {
    backgroundColor: colors.deepTeal,
    borderRadius: radii.default,
    paddingVertical: 14,
    alignItems: 'center',
    ...shadowSm,
  },
  primaryText: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.pureWhite },
  coralOutlineBtn: {
    borderWidth: 1,
    borderColor: colors.coral,
    backgroundColor: colors.pureWhite,
    borderRadius: radii.default,
    paddingVertical: 12,
    alignItems: 'center',
  },
  secondaryBtn: {
    borderWidth: 1,
    borderColor: colors.warmSand,
    backgroundColor: colors.pureWhite,
    borderRadius: radii.default,
    paddingVertical: 12,
    alignItems: 'center',
  },
  secondaryText: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.darkEspresso },
});
