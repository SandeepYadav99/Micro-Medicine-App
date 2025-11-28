import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import tw from 'twrnc';
import { MaterialIcons } from '@expo/vector-icons';

type Props = {
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  isBookmarked: boolean;
  onReadMore: () => void;
  onBookmark: () => void;
};

const { width } = Dimensions.get('window');

const HealthTipCard: React.FC<Props> = ({
  title,
  description,
  category,
  imageUrl,
  isBookmarked,
  onReadMore,
  onBookmark,
}) => {

  return (
    <View
      style={[
        tw`rounded-2xl bg-white shadow mr-4`,
        { width: width * 0.75 },
      ]}
    >
      {/* Image + Overlay */}
      <View style={tw`relative`}>
        <Image
          source={{ uri: imageUrl }}
          style={tw`rounded-t-2xl w-full`} 
          resizeMode="cover"
          height={width * 0.5}
        />
        {/* Category Label */}
        <View
          style={tw`absolute top-2 left-2 bg-blue-500 px-2 py-1 rounded-md`}
        >
          <Text style={tw`text-white text-xs font-medium`}>
            {category}
          </Text>
        </View>
        {/* Bookmark Icon */}
        <TouchableOpacity
          style={tw`absolute top-2 right-2 bg-white/90 p-1.5 rounded-md`}
          onPress={onBookmark}
        >
          <MaterialIcons
            name={isBookmarked ? 'bookmark' : 'bookmark-border'}
            size={20}
            color={isBookmarked ? '#3b82f6' : '#6b7280'}
          />
        </TouchableOpacity>
      </View>

      {/* Content */}
      <View style={tw`p-4`}>
        <Text
          style={tw`text-base font-semibold text-gray-900`}
          numberOfLines={2}
        >
          {title}
        </Text>

        <Text
          style={tw`text-sm text-gray-500 mt-1`}
          numberOfLines={3}
        >
          {description}
        </Text>

        <TouchableOpacity
          style={tw`flex-row items-center mt-4`}
          onPress={onReadMore}
        >
          <Text style={tw`text-blue-500 text-sm font-medium`}>
            Read More
          </Text>
          <MaterialIcons
            name="arrow-forward-ios"
            size={14}
            color="#3b82f6"
            style={tw`ml-1`}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default HealthTipCard;
