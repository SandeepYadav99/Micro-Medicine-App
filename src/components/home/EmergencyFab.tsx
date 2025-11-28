import React from 'react';
import { Text, TouchableOpacity, ViewStyle, TextStyle } from 'react-native';
import tw from 'twrnc';
import { MaterialIcons } from '@expo/vector-icons';

type Props = {
  onPressed: () => void;
  style?: ViewStyle;
  textStyle?: TextStyle;
};

const EmergencyFab: React.FC<Props> = ({ onPressed, style, textStyle }) => {
  return (
    <TouchableOpacity
      onPress={onPressed}
      activeOpacity={0.9}
      style={[
        tw`flex-row items-center bg-red-600 px-4 py-3 rounded-2xl shadow-lg`,
        style,
      ]}
    >
      <MaterialIcons name="emergency" size={24} color="#fff" />
      <Text
        style={[
          tw`text-white text-base font-semibold ml-2`,
          textStyle,
        ]}
      >
        Emergency
      </Text>
    </TouchableOpacity>
  );
};

export default EmergencyFab;
