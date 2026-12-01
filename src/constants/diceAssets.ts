import { ImageSourcePropType } from 'react-native';

export type DiceFace = 1 | 2 | 3 | 4 | 5 | 6;

// Metro requires static require() paths so all 6 dice faces bundle for Expo Go.
export const DICE_IMAGES: Record<DiceFace, ImageSourcePropType> = {
  1: require('../../assets/dice1.png'),
  2: require('../../assets/dice2.png'),
  3: require('../../assets/dice3.png'),
  4: require('../../assets/dice4.png'),
  5: require('../../assets/dice5.png'),
  6: require('../../assets/dice6.png'),
};

export const INITIAL_DICE_FACE: DiceFace = 6;

/**
 * Generates a random die face from 1 to 6 inclusive.
 */
export function rollDie(): DiceFace {
  return (Math.floor(Math.random() * 6) + 1) as DiceFace;
}
