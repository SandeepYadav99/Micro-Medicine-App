import "react-native-reanimated"; // ⚠️ MUST be first
import "react-native-gesture-handler";
import React, { useEffect } from "react";
import MainNavigator from "./src/navigation/StackNavigation";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";
import * as SplashScreen from "expo-splash-screen";
import { PaperProvider } from "react-native-paper";
import { darkTheme, lightTheme } from "./src/utils/theme";
import {
  useFonts,
  Inter_400Regular,
  Inter_600SemiBold,
} from "@expo-google-fonts/inter";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";

// Prevent splash screen from auto-hiding
SplashScreen.preventAutoHideAsync();

const App = () => {
  const isDarkMode = false;

  let [fontsLoaded] = useFonts({
    Regular: Inter_400Regular,
    Bold: Inter_600SemiBold,
  });

  // const clearAllStorage = async () => {
  //   try {
  //     await AsyncStorage.clear();
  //     console.log("AsyncStorage cleared!");
  //   } catch (e) {
  //     console.error("Failed to clear AsyncStorage:", e);
  //   }
  // };
  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
      // clearAllStorage();
    }
  }, [fontsLoaded]);



  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <PaperProvider theme={isDarkMode ? darkTheme : lightTheme}>
        <BottomSheetModalProvider>
          <SafeAreaView style={{ flex: 1 }}>
            <MainNavigator />
          </SafeAreaView>
        </BottomSheetModalProvider>
      </PaperProvider>
    </GestureHandlerRootView>
  );
};

export default App;
