import React from 'react';
import { Animated, Image, Pressable, StyleSheet } from 'react-native';
import { DICE_IMAGES, DiceFace } from '../constants/diceAssets';

interface DiceCardProps {
  value: DiceFace;
  size: number;
  label: string;
  scaleAnim: Animated.Value;
  rotateAnim: Animated.Value;
  onPress: () => void;
}

/**
 * Renders a single tappable die image with subtle roll animation.
 */
export function DiceCard({
  value,
  size,
  label,
  scaleAnim,
  rotateAnim,
  onPress,
}: DiceCardProps) {
  const rotateInterpolate = rotateAnim.interpolate({
    inputRange: [-1, 0, 1],
    outputRange: ['-10deg', '0deg', '10deg'],
  });

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${label}, showing ${value}`}
      accessibilityHint="Tap to roll the dice"
      style={({ pressed }) => [
        styles.pressable,
        pressed && styles.pressed,
      ]}
    >
      <Animated.View
        style={{
          transform: [{ scale: scaleAnim }, { rotate: rotateInterpolate }],
        }}
      >
        <Image
          source={DICE_IMAGES[value]}
          style={{ width: size, height: size }}
          resizeMode="contain"
        />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    borderRadius: 24,
  },
  pressed: {
    opacity: 0.85,
  },
});
