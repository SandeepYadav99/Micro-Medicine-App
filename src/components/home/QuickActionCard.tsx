import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import tw from 'twrnc';

type Props = {
  title?: string;
  subtitle?: string;
  iconName?: keyof typeof MaterialIcons.glyphMap;
  backgroundColor?: string;
  iconColor?: string;
  onTap?: () => void;
};

const QuickActionCard: React.FC<Props> = ({
  title,
  subtitle,
  iconName,
  backgroundColor,
  iconColor,
  onTap,
}) => {
  return (
    <TouchableOpacity
      onPress={onTap}
      activeOpacity={0.85}
      style={[
        tw`rounded-2xl p-4 mr-4 `,
        {
          width: '42%',
          backgroundColor,
          shadowColor: '#000',
          shadowOpacity: 0.05,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: 2 },
        },
      ]}
    >
      <View
        style={{
          backgroundColor: `${iconColor}20`,
          borderRadius: 12,
          padding: 10,
          alignSelf: 'flex-start',
        }}
      >
        <MaterialIcons name={iconName} size={24} color={iconColor} />
      </View>

      <Text
        style={tw`mt-4 text-base font-semibold text-gray-900`}
        numberOfLines={1}
      >
        {title}
      </Text>

      <Text
        style={tw`mt-1 text-sm text-gray-500`}
        numberOfLines={1}
        ellipsizeMode='tail'
      >
        {subtitle}
      </Text>
    </TouchableOpacity>
  );
};

export default QuickActionCard;
