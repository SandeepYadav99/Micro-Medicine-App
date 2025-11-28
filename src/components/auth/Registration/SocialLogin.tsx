// components/SocialLogin.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ActivityIndicator,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

interface Props {
  onGoogleLogin?: () => void;
  onFacebookLogin?: () => void;
  isLoading?: boolean;
}

const SocialLogin: React.FC<Props> = ({
  onGoogleLogin,
  onFacebookLogin,
  isLoading,
}) => {
  return (
    <View>
      {/* OR Divider */}
      <View style={styles.dividerRow}>
        <View style={styles.line} />
        <Text style={styles.orText}>OR</Text>
        <View style={styles.line} />
      </View>

      {/* Social Login Buttons */}
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.button, styles.googleButton]}
          onPress={!isLoading ? onGoogleLogin : undefined}
        >
          <Image
            source={{
              uri: 'https://developers.google.com/identity/images/g-logo.png',
            }}
            style={styles.icon}
          />
          <Text style={[styles.buttonText, { color: '#000' }]}>Google</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.facebookButton]}
          onPress={!isLoading ? onFacebookLogin : undefined}
        >
          <Image
            source={{
              uri: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg',
            }}
            style={styles.icon}
          />
          <Text style={[styles.buttonText, { color: '#fff' }]}>Facebook</Text>
        </TouchableOpacity>
      </View>

      {/* Info Notice */}
      <View style={styles.infoBox}>
        <MaterialIcons name="info-outline" size={16} color="#1976D2" />
        <Text style={styles.infoText}>
          By continuing with social login, you agree to share basic profile information.
        </Text>
      </View>

      {/* Optional loader */}
      {isLoading && (
        <View style={{ marginTop: 12, alignItems: 'center' }}>
          <ActivityIndicator color="#1976D2" />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#BDBDBD',
    opacity: 0.5,
  },
  orText: {
    marginHorizontal: 12,
    color: '#757575',
    fontWeight: '500',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
  },
  googleButton: {
    backgroundColor: '#fff',
    borderColor: '#BDBDBD',
  },
  facebookButton: {
    backgroundColor: '#1877F2',
    borderColor: '#1877F2',
  },
  icon: {
    width: 20,
    height: 20,
    marginRight: 8,
    resizeMode: 'contain',
  },
  buttonText: {
    fontWeight: '500',
    fontSize: 14,
  },
  infoBox: {
    marginTop: 20,
    padding: 12,
    backgroundColor: '#E3F2FD',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#BBDEFB',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  infoText: {
    color: '#1976D2',
    fontSize: 12,
    flex: 1,
  },
});

export default SocialLogin;
