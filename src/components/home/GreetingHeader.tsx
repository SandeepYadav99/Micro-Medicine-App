import React from 'react';
import { View, Text } from 'react-native';
import tw from 'twrnc';
import { MaterialIcons } from '@expo/vector-icons';

type Props = {
  userName: string;
  location: string;
  weather: string;
  temperature: string;
};

const GreetingHeader: React.FC<Props> = ({
  userName,
  location,
  weather,
  temperature,
}) => {
  const greeting = getGreeting();
  const weatherIcon = getWeatherIcon(weather);

  return (
    <View
      style={[
        tw`w-full rounded-2xl p-4 flex-row justify-between`,
        {
          backgroundColor: 'rgba(240,248,255,0.5)', // soft gradient-like base
        },
      ]}
    >
      {/* Left Section */}
      <View style={tw`flex-1 pr-2`}>
        <Text style={tw`text-sm text-gray-500`}>{greeting}</Text>
        <Text style={tw`text-xl font-semibold text-gray-900`} numberOfLines={1}>
          {userName}
        </Text>

        <View style={tw`flex-row items-center mt-2`}>
          <MaterialIcons name="location-on" size={16} color="#3b82f6" />
          <Text
            style={tw`ml-1 text-sm text-gray-500`}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {location}
          </Text>
        </View>
      </View>

      {/* Right Section - Weather */}
      <View
        style={tw`bg-white rounded-xl px-3 py-2 items-center shadow-md`}
      >
        <MaterialIcons name={weatherIcon} size={24} color="#3b82f6" />
        <Text style={tw`text-base font-semibold text-gray-800 mt-1`}>
          {temperature}
        </Text>
        <Text style={tw`text-xs text-gray-500`}>{weather}</Text>
      </View>
    </View>
  );
};

export default GreetingHeader;

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
};

const getWeatherIcon = (weather: string) => {
  switch (weather.toLowerCase()) {
    case 'sunny':
    case 'clear':
      return 'wb-sunny';
    case 'cloudy':
    case 'overcast':
      return 'cloud';
    case 'rainy':
    case 'rain':
      return 'grain';
    case 'stormy':
      return 'thunderstorm';
    default:
      return 'wb-cloudy';
  }
};
