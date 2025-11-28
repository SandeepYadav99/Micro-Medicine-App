import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
  Dimensions,
  ActivityIndicator,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";

import { RootStackParamList } from "../../navigation/navigation-types";
import { AppRoutes } from "../../navigation/routes";
import Typography from "../../components/ui/Typography";

import LogoBox from "../../components/splash/Logo";

type SplashScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "Splash"
>;

const SplashScreen = () => {
  const navigation = useNavigation<SplashScreenNavigationProp>();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    // Animate fade and scale
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1500,
      useNativeDriver: true,
      easing: Easing.in(Easing.ease),
    }).start();

    setTimeout(() => {
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        friction: 5,
      }).start();
    }, 1000);

    // Navigation check
    const checkNavigation = async () => {
      await new Promise((resolve) => setTimeout(resolve, 3000));

      const hasCompletedOnboarding = await AsyncStorage.getItem(
        "onboarding_completed"
      );
      const isLoggedIn = await AsyncStorage.getItem("is_logged_in");
      setTimeout(() => {
        if (hasCompletedOnboarding === "true") {
          if (isLoggedIn === "true") {
            navigation.replace(AppRoutes.HOME_DASHBOARD);
          } else {
            navigation.replace(AppRoutes.LOGIN);
          }
        } else {
          navigation.replace(AppRoutes.ONBOARDING);
        }
      }, 2500); // splash delay
    };

    checkNavigation();
  }, []);

  return (
    <LinearGradient
      colors={["#007AFF", "#00C6FF"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {/* Logo */}
        <LogoBox />
        {/* App Title */}
        <Typography variant="h1" fontFamily="Bold" style={styles.appName}>
          Swasthya Connect
        </Typography>
        {/* App subtitle */}
        <Typography
          variant="h5"
          color="rgba(255,255,255,0.9)"
          style={styles.tagline}
        >
          Your Health, Our Priority
        </Typography>

        <View style={styles.progressBox}>
          <ActivityIndicator color="#fff" />
          <Typography
            variant="h6"
            color="rgba(255,255,255,0.8)"
            style={styles.loadingText}
          >
            Loading...
          </Typography>
        </View>
      </Animated.View>
    </LinearGradient>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  appName: {
    marginTop: 24,
  },
  tagline: {
    marginTop: 8,
  },
  progressBox: {
    marginTop: 60,
    alignItems: "center",
  },
  loadingText: {
    marginTop: 8,
  },
});
