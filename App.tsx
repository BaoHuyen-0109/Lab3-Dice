import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { DiceScreen } from './src/screens/DiceScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <DiceScreen />
    </SafeAreaProvider>
  );
}
