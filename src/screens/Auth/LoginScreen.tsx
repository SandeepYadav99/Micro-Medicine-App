import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

import { RootStackParamList } from '../../navigation/navigation-types';
import CustomIcon from '../../components/ui/Icon';

import BiometricLoginWidget from '../../components/auth/Login/BiometricLoginWidget';
import { ScrollView } from 'react-native-gesture-handler';
import { AppRoutes } from '../../navigation/routes';
import LanguageToggleWidget from '../../components/auth/Login/LanguageToggleWidget';
import SocialLoginWidget from '../../components/auth/Login/SocialLoginWidget';

type NavigationProp = StackNavigationProp<RootStackParamList, 'LOGIN'>;

const mockCredentials: Record<string, string> = {
  'patient@swasthya.com': 'patient123',
  'doctor@swasthya.com': 'doctor123',
  'admin@swasthya.com': 'admin123',
  '9876543210': 'mobile123', 
  '8400420939': 'mobile8400',
};

const LoginScreen = () => {
  const navigation = useNavigation<NavigationProp>();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [language, setLanguage] = useState<'English' | 'Hindi'>('English');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLogin = async () => {
    setIsLoading(true);
    setErrorMsg(null);

    await new Promise((res) => setTimeout(res, 2000)); // simulate delay


    if (mockCredentials[email] === password) {
          await AsyncStorage.setItem('is_logged_in', 'true');
      if (rememberMe) {
        await AsyncStorage.setItem('saved_user', JSON.stringify({ email, password }));
      }
      navigation.replace(AppRoutes.HOME_DASHBOARD);
    } else {
      setErrorMsg(
        language === 'Hindi'
          ? 'गलत ईमेल/मोबाइल या पासवर्ड। कृपया पुनः प्रयास करें।'
          : 'Invalid email/mobile or password. Please try again.'
      );
    }

    setIsLoading(false);
  };

  const handleSocialLogin = async (provider: string) => {
    setIsLoading(true);
    setErrorMsg(null);
    await new Promise((res) => setTimeout(res, 1500));
    navigation.replace(AppRoutes.HOME_DASHBOARD);
  };

  const handleBiometricLogin = async () => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 1000));
    navigation.replace(AppRoutes.HOME_DASHBOARD);
  };

  const handleLanguageChange = (lang: 'English' | 'Hindi') => setLanguage(lang);

 return (
  <KeyboardAvoidingView
    behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    style={styles.container}
    keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0} // optional
  >
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.wrapper}>
        {/* Language Toggle */}
        <View style={styles.langToggle}>
          <LanguageToggleWidget
            currentLanguage={language}
            onLanguageChanged={handleLanguageChange}
          />
        </View>

        {/* Logo */}
        <View style={styles.logoBox}>
          <CustomIcon iconFamily="MaterialIcons" name="local-hospital" size={40} color="#fff" />
        </View>

        <Text style={styles.title}>
          {language === 'Hindi' ? 'स्वास्थ्य कनेक्ट' : 'Swasthya Connect'}
        </Text>
        <Text style={styles.subtitle}>
          {language === 'Hindi' ? 'आपका स्वास्थ्य साथी' : 'Your Health Partner'}
        </Text>

        {errorMsg && <Text style={styles.error}>{errorMsg}</Text>}

        {/* Inputs */}
        <TextInput
          placeholder={language === 'Hindi' ? 'ईमेल या मोबाइल' : 'Email or Mobile'}
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />
        <TextInput
          placeholder={language === 'Hindi' ? 'पासवर्ड' : 'Password'}
          style={styles.input}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        {/* Remember me */}
        <View style={styles.remember}>
          <TouchableOpacity onPress={() => setRememberMe(!rememberMe)}>
            <Text style={styles.checkbox}>
              {rememberMe ? '☑' : '☐'}{' '}
              {language === 'Hindi' ? 'मुझे याद रखें' : 'Remember me'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Login Button */}
        <TouchableOpacity
          style={styles.loginBtn}
          onPress={handleLogin}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.loginText}>
              {language === 'Hindi' ? 'लॉग इन करें' : 'Login'}
            </Text>
          )}
        </TouchableOpacity>
 
        {/* Social and Biometric */}
        <SocialLoginWidget isLoading={isLoading} onSocialLogin={handleSocialLogin} />
        <BiometricLoginWidget
          isAvailable
          onBiometricLogin={handleBiometricLogin}
        />

        {/* Register */}
        <TouchableOpacity onPress={() => navigation.navigate(AppRoutes.USER_REGISTRATION)}>
          <Text style={styles.register}>
            {language === 'Hindi'
              ? 'नया उपयोगकर्ता? पंजीकरण करें'
              : 'New user? Register'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  </KeyboardAvoidingView>
);

};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FB',
  },
  wrapper: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  langToggle: {
    alignItems: 'flex-end',
    marginBottom: 16,
  },
  scrollContainer: {
  flexGrow: 1,
  justifyContent: 'center',
},

  logoBox: {
    backgroundColor: '#007AFF',
    padding: 20,
    borderRadius: 16,
    alignSelf: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    color: '#888',
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    borderColor: '#ddd',
    borderWidth: 1,
  },
  remember: {
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  checkbox: {
    color: '#333',
  },
  loginBtn: {
    backgroundColor: '#007AFF',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 16,
  },
  loginText: {
    color: '#fff',
    fontWeight: '600',
  },
  error: {
    color: 'red',
    marginBottom: 10,
    textAlign: 'center',
  },
  register: {
    textAlign: 'center',
    color: '#007AFF',
    marginTop: 24,
    fontWeight: '600',
  },
});
