import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import { Gelasio_400Regular_Italic, Gelasio_500Medium } from '@expo-google-fonts/gelasio';
import { Lato_400Regular, Lato_700Bold } from '@expo-google-fonts/lato';
import { RedHatMono_500Medium } from '@expo-google-fonts/red-hat-mono';

import { AppProvider } from './src/context/AppContext';
import { colors } from './src/theme/tokens';
import type { RootStackParamList } from './src/navigation/types';

import { WelcomeScreen } from './src/screens/WelcomeScreen';
import { MenuScreen } from './src/screens/MenuScreen';
import { FoodDetailsScreen } from './src/screens/FoodDetailsScreen';
import { CartScreen } from './src/screens/CartScreen';
import { OrderTrackingScreen } from './src/screens/OrderTrackingScreen';
import { GuestWifiScreen } from './src/screens/GuestWifiScreen';
import { PlayTogetherScreen } from './src/screens/PlayTogetherScreen';
import { ImposterRoomScreen } from './src/screens/ImposterRoomScreen';
import { BillSplitScreen } from './src/screens/BillSplitScreen';
import { FeedbackScreen } from './src/screens/FeedbackScreen';
import { RewardsWalletScreen } from './src/screens/RewardsWalletScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const [fontsLoaded] = useFonts({
    Gelasio_500Medium,
    Gelasio_400Regular_Italic,
    Lato_400Regular,
    Lato_700Bold,
    RedHatMono_500Medium,
  });

  if (!fontsLoaded) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.warmIvory,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <ActivityIndicator color={colors.deepTeal} />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <AppProvider>
        <NavigationContainer>
          <StatusBar style="dark" />
          <Stack.Navigator
            initialRouteName="Welcome"
            screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.warmIvory } }}
          >
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen name="Menu" component={MenuScreen} />
            <Stack.Screen name="FoodDetails" component={FoodDetailsScreen} />
            <Stack.Screen name="Cart" component={CartScreen} />
            <Stack.Screen name="OrderTracking" component={OrderTrackingScreen} />
            <Stack.Screen name="GuestWifi" component={GuestWifiScreen} />
            <Stack.Screen name="PlayTogether" component={PlayTogetherScreen} />
            <Stack.Screen name="ImposterRoom" component={ImposterRoomScreen} />
            <Stack.Screen name="BillSplit" component={BillSplitScreen} />
            <Stack.Screen name="Feedback" component={FeedbackScreen} />
            <Stack.Screen name="RewardsWallet" component={RewardsWalletScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </AppProvider>
    </SafeAreaProvider>
  );
}
