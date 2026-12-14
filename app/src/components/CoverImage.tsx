import React from 'react';
import {
  Image,
  StyleSheet,
  View,
  type ImageSourcePropType,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { colors } from '../theme/tokens';

interface CoverImageProps {
  source: ImageSourcePropType;
  width: number;
  height: number;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * Guaranteed exact-size cover image for React Native / Expo Go Android & iOS.
 * Avoids the Yoga/RN bug where local require() images expand to natural dimensions.
 */
export function CoverImage({
  source,
  width,
  height,
  borderRadius = 0,
  style,
}: CoverImageProps) {
  return (
    <View
      style={[
        {
          width,
          height,
          borderRadius,
          overflow: 'hidden',
          backgroundColor: colors.paleMint,
          position: 'relative',
        },
        style,
      ]}
    >
      <Image
        source={source}
        resizeMode="cover"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width,
          height,
        }}
      />
    </View>
  );
}
