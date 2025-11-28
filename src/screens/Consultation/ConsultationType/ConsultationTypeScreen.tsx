import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  SafeAreaView,
  FlatList,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Button } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';

const consultationTypes = [
  {
    id: 'audio',
    title: 'Audio Call',
    subtitle: 'Voice consultation with doctor',
    price: 200,
    icon: 'call',
    features: [
      'Clear audio quality',
      'Prescription sharing',
      'Follow-up notes',
    ],
  },
  {
    id: 'video',
    title: 'Video Call',
    subtitle: 'Face-to-face video consultation',
    price: 300,
    icon: 'videocam',
     features: [
      'HD video quality',
      'Visual examination',
      'Screen sharing',
      'Recording available'
    ],
  },
  {
    id: 'chat',
    title: 'Chat Consultation',
    subtitle: 'Text-based consultation',
    price: 150,
    icon: 'chatbubbles',
    features: [
      'Instant messaging',
      'Photo sharing',
      'Document uupload',
      '24/7 availability'
    ],
  },
];

const ConsultationTypeScreen = () => {
  const navigation = useNavigation();
  const [selectedType, setSelectedType] = useState<string | null>(null);

  const handleContinue = () => {
    // if (selectedType) {
    //   // Navigate to next screen (Symptoms screen)
    //   navigation.navigate('SymptomsScreen', {
    //     consultationType: selectedType,
    //   });
    // }
  };

  return (
    <SafeAreaView style={styles.container}>
   


      {/* Title */}
      <Text style={styles.title}>Select Consultation Type</Text>

      {/* Types */}
      <FlatList
        data={consultationTypes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingVertical: 8 }}
        renderItem={({ item }) => {
          const isSelected = selectedType === item.id;

          return (
            <Pressable
              onPress={() => setSelectedType(item.id)}
              style={[
                styles.card,
                {
                  borderColor: isSelected ? '#1E88E5' : '#E0E0E0',
                  backgroundColor: isSelected ? '#E3F2FD' : '#fff',
                },
              ]}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons
                  name={item.icon as any}
                  size={24}
                  color={isSelected ? '#1E88E5' : '#616161'}
                  style={{ marginRight: 12 }}
                />
                <View style={{ flex: 1 }}>
                  <Text
                    style={[
                      styles.cardTitle,
                      { color: isSelected ? '#1E88E5' : '#000' },
                    ]}
                  >
                    {item.title}
                  </Text>
                  <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <Text style={styles.price}>₹{item.price}</Text>
                  {isSelected && (
                    <Ionicons name="checkmark-circle" size={20} color="#1E88E5" />
                  )}
                </View>
              </View>

              {isSelected && item.features.length > 0 && (
                <View style={styles.featuresBox}>
                  {item.features.map((feature, index) => (
                    <View
                      key={index}
                      style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}
                    >
                      <View
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: 3,
                          backgroundColor: '#1E88E5',
                          marginRight: 8,
                        }}
                      />
                      <Text style={styles.featureText}>{feature}</Text>
                    </View>
                  ))}
                </View>
              )}
            </Pressable>
          );
        }}
      />

    </SafeAreaView>
  );
};

export default ConsultationTypeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  headerNext: {
    color: '#1E88E5',
    fontWeight: '600',
  },
  stepIndicator: {
    flexDirection: 'row',
    marginVertical: 16,
  },
  step: {
    flex: 1,
    alignItems: 'center',
    borderBottomWidth: 2,
    paddingVertical: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  card: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  cardSubtitle: {
    color: '#757575',
    fontSize: 13,
    marginTop: 2,
  },
  price: {
    fontWeight: '600',
    color: '#1E88E5',
  },
  featuresBox: {
    marginTop: 12,
    backgroundColor: '#E3F2FD',
    borderRadius: 8,
    padding: 12,
  },
  featureText: {
    color: '#1E88E5',
    fontSize: 13,
  },
});
