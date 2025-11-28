import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import tw from 'twrnc';

type Props = {
  doctorName: string;
  specialty: string;
  doctorImage: string;
  appointmentTime: Date;
  appointmentType?: 'Video Call' | 'Audio Call' | 'Chat';
  isUpcoming: boolean;
  onViewPrescription?: () => void;
  onRebook?: () => void;
  onJoinCall?: () => void;
};

const AppointmentCard: React.FC<Props> = ({
  doctorName,
  specialty,
  doctorImage,
  appointmentTime,
  appointmentType,
  isUpcoming,
  onViewPrescription,
  onRebook,
  onJoinCall,
}) => {
  const getCountdownText = () => {
    const now = new Date();
    const diff = appointmentTime.getTime() - now.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d left`;
    if (hours > 0) return `${hours}h left`;
    if (minutes > 0) return `${minutes}m left`;
    return 'Now';
  };

  const formatDateTime = (date: Date) => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const d = date.getDate();
    const m = months[date.getMonth()];
    let h = date.getHours();
    const minute = String(date.getMinutes()).padStart(2, '0');
    const period = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    return `${d} ${m}, ${h}:${minute} ${period}`;
  };

  const getIcon = () => {
    switch (appointmentType) {
      case 'Video Call': return '📹';
      case 'Audio Call': return '📞';
      case 'Chat': return '💬';
    }
  };

  return (
    <View style={tw`mb-4 p-4 bg-white rounded-2xl shadow`}>
      <View style={tw`flex-row items-center`}>
        <Image
          source={{ uri: doctorImage }}
          style={tw`w-16 h-16 rounded-xl`}
          resizeMode="cover"
        />
        <View style={tw`ml-3 flex-1`}>
          <Text style={tw`text-base font-semibold`} numberOfLines={1}>{doctorName}</Text>
          <Text style={tw`text-xs text-gray-500`} numberOfLines={1}>{specialty}</Text>
          <View style={tw`flex-row items-center mt-1`}>
            <Text style={tw`text-blue-500 mr-1`}>{getIcon()}</Text>
            <Text style={tw`text-xs text-blue-500 font-medium`}>{appointmentType}</Text>
          </View>
        </View>
        {isUpcoming && (
          <View style={tw`bg-blue-100 px-2 py-1 rounded`}>
            <Text style={tw`text-xs text-blue-600 font-semibold`}>
              {getCountdownText()}
            </Text>
          </View>
        )}
      </View>

      <View style={tw`flex-row items-center mt-4`}>
        <Text style={tw`text-sm text-gray-500 mr-1`}>🕒</Text>
        <Text style={tw`text-sm text-gray-500`}>{formatDateTime(appointmentTime)}</Text>
        <View style={tw`flex-1`} />

        {isUpcoming && onJoinCall && (
          <TouchableOpacity
            onPress={onJoinCall}
            style={tw`bg-blue-500 px-4 py-2 rounded`}
          >
            <Text style={tw`text-white text-sm font-semibold`}>Join Call</Text>
          </TouchableOpacity>
        )}

        {!isUpcoming && (
          <View style={tw`flex-row`}>
            {onViewPrescription && (
              <TouchableOpacity
                onPress={onViewPrescription}
                style={tw`border border-gray-400 px-3 py-2 rounded`}
              >
                <Text style={tw`text-sm`}>Prescription</Text>
              </TouchableOpacity>
            )}
            {onRebook && (
              <TouchableOpacity
                onPress={onRebook}
                style={tw`ml-2 bg-blue-500 px-4 py-2 rounded`}
              >
                <Text style={tw`text-white text-sm font-semibold`}>Rebook</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
    </View>
  );
};

export default AppointmentCard;
