import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { useTheme } from '@react-navigation/native';
import Icon from '../../ui/CustomIcon';

const AppHeader = () => {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      {/* Logo Circle */}
      <View style={[styles.logoCircle, { backgroundColor: theme.colors.primary + '10' }]}>
        <View style={{ alignItems: 'center' }}>
          <Icon name="local-hospital" iconFamily="MaterialIcons" size={32} color={theme.colors.primary} />
          <Text style={[styles.logoText, { color: theme.colors.primary }]}>SC</Text>
        </View>
      </View>

      {/* Welcome Text */}
      <Text style={[styles.welcomeText, { color: theme.colors.text }]}>
        Welcome to Swasthya Connect
      </Text>
      <Text style={[styles.subtitle, { color: theme.colors.text + 'B0' }]}>
        Your trusted healthcare partner for quality medical services
      </Text>

      {/* Features Row */}
      <View style={[styles.featureContainer, { borderColor: theme.colors.border + '20', backgroundColor: theme.colors.card + '08' }]}>
        {[
          { icon: 'video-call', label: 'Video\nConsults' },
          { icon: 'psychology', label: 'AI Health\nTips' },
          { icon: 'location-on', label: 'Find\nClinics' },
        ].map((item, index) => (
          <React.Fragment key={item.icon}>
            <View style={styles.featureItem}>
              <View style={[styles.featureIcon, { backgroundColor: theme.colors.primary + '20' }]}>
                <Icon iconFamily="MaterialIcons" name={item.icon} size={20} color={theme.colors.primary} />
              </View>
              <Text style={[styles.featureLabel, { color: theme.colors.text + 'CC' }]}>{item.label}</Text>
            </View>
            {index !== 2 && <View style={[styles.divider, { backgroundColor: theme.colors.border + '30' }]} />}
          </React.Fragment>
        ))}
      </View>
    </View>
  );
};

export default AppHeader;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#00000010',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  logoText: {
    marginTop: 4,
    fontSize: 12,
    fontWeight: '700',
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 16,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  featureContainer: {
    marginTop: 16,
    padding: 12,
    borderRadius: 12,
    flexDirection: 'row',
    borderWidth: 1,
  },
  featureItem: {
    flex: 1,
    alignItems: 'center',
  },
  featureIcon: {
    padding: 10,
    borderRadius: 8,
    marginBottom: 6,
  },
  featureLabel: {
    fontSize: 12,
    textAlign: 'center',
    fontWeight: '500',
  },
  divider: {
    width: 1,
    height: 50,
    alignSelf: 'center',
  },
});
