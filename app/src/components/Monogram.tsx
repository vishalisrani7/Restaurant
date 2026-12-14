import React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';

interface MonogramProps {
  size?: number;
}

export function Monogram({ size = 28 }: MonogramProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <Rect x={1} y={1} width={30} height={30} rx={4} stroke="#174A45" strokeWidth={1.25} />
      <Path
        d="M10 23L16 9L22 23"
        stroke="#302E2B"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M12.2 18.5H19.8" stroke="#E76F51" strokeWidth={1.5} strokeLinecap="round" />
    </Svg>
  );
}
