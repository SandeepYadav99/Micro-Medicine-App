import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import tw from 'twrnc';

type Props = {
  title: string;
  subtitle?: string;
  actionText?: string;
  onActionTap?: () => void;
  showAction?: boolean;
};

const SectionHeader: React.FC<Props> = ({
  title,
  subtitle,
  actionText,
  onActionTap,
  showAction = true,
}) => {
  return (
    <View style={tw`px-4 py-2 flex-row items-start justify-between`}>
      {/* Left: Title and Subtitle */}
      <View style={tw`flex-1`}>
        <Text style={tw`text-lg font-semibold text-gray-900`}>
          {title}
        </Text>
        {subtitle && (
          <Text style={tw`text-sm text-gray-500 mt-1`}>
            {subtitle}
          </Text>
        )}
      </View>

      {/* Right: Action Text + Icon */}
      {showAction && actionText && onActionTap && (
        <TouchableOpacity
          style={tw`flex-row items-center ml-2`}
          onPress={onActionTap}
        >
          <Text style={tw`text-sm text-blue-500 font-medium`}>
            {actionText}
          </Text>
          <MaterialIcons
            name="arrow-forward-ios"
            size={16}
            color="#3b82f6"
            style={tw`ml-1`}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default SectionHeader;
