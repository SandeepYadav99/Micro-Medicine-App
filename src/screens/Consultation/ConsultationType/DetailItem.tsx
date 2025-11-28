import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { MaterialIcons, FontAwesome, Ionicons, Entypo } from '@expo/vector-icons';

const DetailItem = ({ icon, label }: { icon: React.ReactNode; label: string }) => (
  <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 6 }}>
    {icon}
    <Text style={{ marginLeft: 10, fontSize: 16, color: '#333' }}>{label}</Text>
  </View>
);

const PatientDetails = () => {
  return (
    <View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
        <Text style={{ fontSize: 18, fontWeight: '600' }}>Patient Details</Text>
        <TouchableOpacity>
          <Text style={{ color: '#0066CC' }}>Edit</Text>
        </TouchableOpacity>
      </View>

      {/* Basic Info */}
      <View style={{ padding: 16, backgroundColor: '#F7F9FC', borderRadius: 12 }}>
        <Text style={{ fontWeight: '600', fontSize: 16, marginBottom: 12 }}>Basic Information</Text>
        <DetailItem icon={<FontAwesome name="user" size={20} color="#888" />} label="Name: Not provided" />
        <DetailItem icon={<FontAwesome name="phone" size={20} color="#888" />} label="Phone: Not provided" />
        <DetailItem icon={<MaterialIcons name="email" size={20} color="#888" />} label="Email: Not provided" />
        <DetailItem icon={<Ionicons name="calendar" size={20} color="#888" />} label="Age: Not provided" />
        <DetailItem icon={<MaterialIcons name="person" size={20} color="#888" />} label="Gender: Not provided" />
      </View>

      {/* Address */}
      <View style={{ marginTop: 16, padding: 16, backgroundColor: '#F7F9FC', borderRadius: 12 }}>
        <Text style={{ fontWeight: '600', fontSize: 16, marginBottom: 12 }}>Address</Text>
        <DetailItem icon={<Entypo name="address" size={20} color="#888" />} label="Address: Not provided" />
      </View>
    </View>
  );
};

export default PatientDetails;
