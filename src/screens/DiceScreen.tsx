import React, { useCallback, useRef, useState } from 'react';
import {
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { DiceCard } from '../components/DiceCard';
import { DiceFace, INITIAL_DICE_FACE, rollDie } from '../constants/diceAssets';

const ACCENT_ORANGE = '#F57C00';
const ACCENT_ORANGE_PRESSED = '#E65100';

/**
 * Main Lab 3 screen displaying two dice and a button to roll them randomly.
 */
export function DiceScreen() {
  const [leftDice, setLeftDice] = useState<DiceFace>(INITIAL_DICE_FACE);
  const [rightDice, setRightDice] = useState<DiceFace>(INITIAL_DICE_FACE);

  const { width } = useWindowDimensions();
  const diceSize = Math.min(Math.floor((width - 84) / 2), 160);

  const leftScale = useRef(new Animated.Value(1)).current;
  const rightScale = useRef(new Animated.Value(1)).current;
  const leftRotate = useRef(new Animated.Value(0)).current;
  const rightRotate = useRef(new Animated.Value(0)).current;

  const animateDie = useCallback(
    (scale: Animated.Value, rotate: Animated.Value, tiltDirection: number) => {
      scale.stopAnimation();
      rotate.stopAnimation();
      scale.setValue(1);
      rotate.setValue(0);

      Animated.parallel([
        Animated.sequence([
          Animated.timing(scale, {
            toValue: 0.88,
            duration: 90,
            useNativeDriver: true,
          }),
          Animated.spring(scale, {
            toValue: 1,
            friction: 5,
            tension: 180,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(rotate, {
            toValue: tiltDirection,
            duration: 80,
            useNativeDriver: true,
          }),
          Animated.timing(rotate, {
            toValue: -tiltDirection * 0.6,
            duration: 80,
            useNativeDriver: true,
          }),
          Animated.timing(rotate, {
            toValue: 0,
            duration: 90,
            useNativeDriver: true,
          }),
        ]),
      ]).start();
    },
    []
  );

  const handleRollDice = useCallback(() => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    }

    setLeftDice(rollDie());
    setRightDice(rollDie());

    animateDie(leftScale, leftRotate, -1);
    animateDie(rightScale, rightRotate, 1);
  }, [animateDie, leftRotate, leftScale, rightRotate, rightScale]);

  const total = leftDice + rightDice;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
      <View style={styles.appBar}>
        <Text style={styles.appBarTitle}>Dice</Text>
      </View>

      <View style={styles.body}>
        <View style={styles.diceRow}>
          <DiceCard
            value={leftDice}
            size={diceSize}
            label="Left die"
            scaleAnim={leftScale}
            rotateAnim={leftRotate}
            onPress={handleRollDice}
          />
          <DiceCard
            value={rightDice}
            size={diceSize}
            label="Right die"
            scaleAnim={rightScale}
            rotateAnim={rightRotate}
            onPress={handleRollDice}
          />
        </View>

        <View style={styles.totalBadge}>
          <Text style={styles.totalText}>
            Total: {total} ({leftDice} + {rightDice})
          </Text>
        </View>

        <Pressable
          onPress={handleRollDice}
          accessibilityRole="button"
          accessibilityLabel="Roll Dice"
          style={({ pressed }) => [
            styles.rollButton,
            pressed && styles.rollButtonPressed,
          ]}
        >
          <Text style={styles.rollButtonText}>Roll Dice</Text>
        </Pressable>

        <Text style={styles.hintText}>Tap the button or dice to roll</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  appBar: {
    height: 56,
    backgroundColor: '#FAFAFA',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E0E0E0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  appBarTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1F1F1F',
    letterSpacing: 0.2,
  },
  body: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  diceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
    marginBottom: 32,
  },
  totalBadge: {
    backgroundColor: '#FFF3E0',
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 8,
    marginBottom: 24,
  },
  totalText: {
    fontSize: 15,
    fontWeight: '600',
    color: ACCENT_ORANGE_PRESSED,
  },
  rollButton: {
    backgroundColor: ACCENT_ORANGE,
    paddingHorizontal: 36,
    paddingVertical: 14,
    borderRadius: 14,
    minWidth: 180,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 5,
    elevation: 4,
  },
  rollButtonPressed: {
    backgroundColor: ACCENT_ORANGE_PRESSED,
    transform: [{ scale: 0.97 }],
  },
  rollButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  hintText: {
    marginTop: 14,
    fontSize: 13,
    color: '#757575',
  },
});
