import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
  ActivityIndicator,
  Vibration,
} from 'react-native';
import { useTheme } from '@react-navigation/native';
import CustomIcon from '../../ui/Icon';


interface Props {
  isAvailable: boolean;
  onBiometricLogin: () => void;
}

const BiometricLoginWidget: React.FC<Props> = ({ isAvailable, onBiometricLogin }) => {
  const { colors } = useTheme();
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (isAvailable) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(scaleAnim, {
            toValue: 1.1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [isAvailable]);

  const handleBiometricAuth = async () => {
    if (isAuthenticating) return;
    setIsAuthenticating(true);
    Vibration.vibrate(50);
    setTimeout(() => {
      onBiometricLogin();
      setIsAuthenticating(false);
    }, 100); // Simulate auth
  };

  if (!isAvailable) return null;

  return (
    <View style={{ marginTop: 32 }}>
      <View style={[styles.container, { borderColor: colors.primary + '33', backgroundColor: colors.primary + '0D' }]}>
        <Text style={[styles.title, { color: colors.primary }]}>Quick Login</Text>

        <View style={{ marginVertical: 16 }}>
          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <TouchableOpacity
              onPress={handleBiometricAuth}
              activeOpacity={0.7}
              style={[styles.fingerprintButton, { backgroundColor: colors.primary }]}
            >
              {isAuthenticating ? (
                <ActivityIndicator color={colors.background} size="small" />
              ) : (
                <CustomIcon iconFamily='MaterialIcons' name="fingerprint" size={32} color={colors.background} />
              )}
            </TouchableOpacity>
          </Animated.View>
        </View>

        <Text style={[styles.helperText, { color: colors.text + 'B3' }]}>
          Use fingerprint or face ID
        </Text>
      </View>
    </View>
  );
};

export default BiometricLoginWidget;
const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  title: {
    fontWeight: '600',
    fontSize: 16,
  },
  fingerprintButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },
  helperText: {
    fontSize: 13,
    textAlign: 'center',
  },
});
