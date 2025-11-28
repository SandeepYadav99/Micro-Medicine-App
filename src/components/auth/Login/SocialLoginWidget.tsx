import React from 'react';
import {
  View,
  Text,
  Platform,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useTheme } from '@react-navigation/native';
import CustomImage from '../../CustomImage';
import CustomIcon from '../../ui/Icon';



interface Props {
  isLoading: boolean;
  onSocialLogin: (provider: string) => void;
}

const SocialLoginWidget: React.FC<Props> = ({ isLoading, onSocialLogin }) => {
  const { colors } = useTheme();

  const renderButton = (
    label: string,
    icon: React.ReactNode,
    onPress: () => void
  ) => (
    <TouchableOpacity
      disabled={isLoading}
      onPress={onPress}
      style={[styles.button, { borderColor: colors.border }]}
      activeOpacity={0.7}
    >
      {icon}
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
      {isLoading && <ActivityIndicator size="small" style={{ marginLeft: 10 }} />}
    </TouchableOpacity>
  );

  return (
    <View>
      {/* Divider */}
      <View style={styles.dividerRow}>
        <View style={[styles.line, { backgroundColor: colors.border }]} />
        <Text style={[styles.orText, { color: colors.text + '99' }]}>OR</Text>
        <View style={[styles.line, { backgroundColor: colors.border }]} />
      </View>

      {/* Google Login */}
      {renderButton(
        'Continue with Google',
        <CustomImage
          uri="https://developers.google.com/identity/images/g-logo.png"
          width={24}
          height={24}
          fit="contain"
        />,
        () => onSocialLogin('google')
      )}

      {/* Apple Login (iOS only) */}
      {Platform.OS === 'ios' &&
        renderButton(
          'Continue with Apple',
          <CustomIcon iconFamily='Octicons' name="apple" color={colors.text} size={24} />,
          () => onSocialLogin('apple')
        )}

      {/* Facebook Login */}
      {renderButton(
        'Continue with Facebook',
        <CustomIcon iconFamily='MaterialIcons' name="facebook" color="#1877F2" size={24} />,
        () => onSocialLogin('facebook')
      )}
    </View>
  );
};

export default SocialLoginWidget;

const styles = StyleSheet.create({
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 10,
  },
  line: {
    flex: 1,
    height: 1,
    opacity: 0.4,
  },
  orText: {
    marginHorizontal: 12,
    fontSize: 14,
    fontWeight: '500',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  label: {
    marginLeft: 12,
    fontSize: 16,
    fontWeight: '500',
  },
});
