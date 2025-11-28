import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';

import { RadioButton } from 'react-native-paper';
import CustomIcon from '../../../components/ui/Icon';

const HealthQuestionnaire = () => {
  const [expanded, setExpanded] = useState(false);
  const [diabetes, setDiabetes] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bloodPressure, setBloodPressure] = useState('');

  const toggleExpand = () => setExpanded(prev => !prev);
const inputStyle = {
  borderWidth: 1,
  borderColor: '#ccc',
  borderRadius: 10,
  padding: 10,
  marginTop: 6,
  backgroundColor: '#fff',
};

const radioRowStyle = {
  flexDirection: 'row',
  alignItems: 'center',
  marginTop: 8,
};

  return (
    <View style={{ backgroundColor: '#F7F9FC', padding: 16, borderRadius: 12, marginBottom: 16 }}>
      {/* Header Section */}
      <TouchableOpacity
        onPress={toggleExpand}
        style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
      >
        <View>
          <Text style={{ fontWeight: '600', fontSize: 16 }}>Health Questionnaire</Text>
          <Text style={{ color: '#666', marginTop: 4 }}>
            Optional - Help doctor understand your health better
          </Text>
        </View>
        <CustomIcon
          iconFamily="MaterialIcons"
          name={expanded ? 'keyboard-arrow-up' : 'keyboard-arrow-down'}
          size={24}
          color="#000"
        />
      </TouchableOpacity>

      {/* Form Section */}
      {expanded && (
        <View style={{ marginTop: 16 }}>
          <Text>Height (cm)</Text>
          <TextInput
            value={height}
            onChangeText={setHeight}
            keyboardType="numeric"
            style={inputStyle}
          />

          <Text style={{ marginTop: 12 }}>Weight (kg)</Text>
          <TextInput
            value={weight}
            onChangeText={setWeight}
            keyboardType="numeric"
            style={inputStyle}
          />

          <Text style={{ marginTop: 12 }}>Blood Pressure (if known)</Text>
          <TextInput
            placeholder="e.g., 120/80"
            value={bloodPressure}
            onChangeText={setBloodPressure}
            style={inputStyle}
          />

          <Text style={{ marginTop: 12 }}>Do you have diabetes?</Text>
          <RadioButton.Group onValueChange={setDiabetes} value={diabetes}>
            <View style={radioRowStyle}>
              <RadioButton value="yes" />
              <Text style={{ marginLeft: 8 }}>Yes</Text>
            </View>
            <View style={radioRowStyle}>
              <RadioButton value="no" />
              <Text style={{ marginLeft: 8 }}>No</Text>
            </View>
            <View style={radioRowStyle}>
              <RadioButton value="pre" />
              <Text style={{ marginLeft: 8 }}>Pre-diabetic</Text>
            </View>
          </RadioButton.Group>
        </View>
      )}
    </View>
  );
};

export default HealthQuestionnaire;

