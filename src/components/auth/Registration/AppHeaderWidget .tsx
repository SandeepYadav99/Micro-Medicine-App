// components/AppHeader.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import Typography from '../../ui/Typography';
import { Colors } from '../../../utils/Colors';

const AppHeaderWidget = () => {
  return (
    <View style={styles.container}>
      {/* Logo */}
      <View style={styles.logoBox}>
        <MaterialIcons name="local-hospital" size={28} color="#1976D2" />
        <Text style={styles.logoText}>SC</Text>
      </View>

      {/* Title */}
      <Typography variant='h2' fontFamily='Bold' color={Colors.backgroundDark} style={styles.title}>Welcome to Swasthya Connect</Typography>

      {/* Subtitle */}
      <Typography variant='h7' style={styles.subtitle}>
        Your trusted healthcare partner for quality medical services
      </Typography>

      {/* Features */}
      <View style={styles.featureRow}>
        {[
          { icon: 'video-call', label: 'Video\nConsults' },
          { icon: 'psychology', label: 'AI Health\nTips' },
          { icon: 'location-on', label: 'Find\nClinics' },
        ].map((item, idx) => (
          <View key={idx} style={styles.featureItem}>
            <View style={styles.featureIconBox}>
              <MaterialIcons name={item.icon as any} size={20} color="#4CAF50" />
            </View>
            <Text style={styles.featureText}>{item.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { alignItems: 'center', marginBottom: 24 },
  logoBox: {
    width: 80,
    height: 80,
    backgroundColor: '#E3F2FD',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    elevation: 4,
  },
  logoText: {
    fontWeight: '700',
    fontSize: 12,
    color: '#1976D2',
    marginTop: 4,
  },
  title: {
    // fontSize: 18,
    // fontWeight: '700',
    color: '#212121',
    textAlign: 'center',
  },
  subtitle: {
    // fontSize: 14,
    color: '#757575',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  featureRow: {
    flexDirection: 'row',
    marginTop: 16,
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 20,
   
  },
  featureItem: { alignItems: 'center', flex: 1 },
  featureIconBox: {
    backgroundColor: '#E8F5E9',
    padding: 10,
    borderRadius: 8,
  },
  featureText: {
    fontSize: 12,
    textAlign: 'center',
    color: '#424242',
    marginTop: 4,
  },
});

export default AppHeaderWidget;
