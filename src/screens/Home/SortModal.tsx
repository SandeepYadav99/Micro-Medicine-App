import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { Modal, Portal, RadioButton, Button } from 'react-native-paper';
import tw from 'twrnc';
import { MaterialIcons } from '@expo/vector-icons';

const sortOptions = [
  {
    key: 'rating',
    label: 'Highest Rating',
    description: 'Doctors with best patient reviews',
    icon: 'star-rate',
  },
  {
    key: 'experience',
    label: 'Most Experienced',
    description: 'Doctors with maximum years of practice',
    icon: 'calendar-today',
  },
  {
    key: 'lowFee',
    label: 'Fee: Low to High',
    description: 'Most affordable consultations first',
    icon: 'trending-down',
  },
  {
    key: 'highFee',
    label: 'Fee: High to Low',
    description: 'Premium consultations first',
    icon: 'trending-up',
  },
  {
    key: 'available',
    label: 'Available Now',
    description: 'Online doctors ready for consultation',
    icon: 'online-prediction',
  },
  {
    key: 'name',
    label: 'Name (A-Z)',
    description: 'Alphabetical order by doctor name',
    icon: 'sort-by-alpha',
  },
];

type Props = {
  visible: boolean;
  onDismiss: () => void;
  selected: string;
  onSelect: (key: string) => void;
};

const SortModal: React.FC<Props> = ({ visible, onDismiss, selected, onSelect }) => {
  return (
    <Portal>
      <Modal visible={visible} onDismiss={onDismiss} contentContainerStyle={tw`bg-white rounded-3xl mx-4 p-4`}>
        <Text style={tw`text-lg font-semibold text-gray-900 mb-4`}>Sort Doctors</Text>
        <RadioButton.Group onValueChange={onSelect} value={selected}>
          {sortOptions.map(option => (
            <TouchableOpacity
              key={option.key}
              style={tw`flex-row items-start py-3`}
              onPress={() => onSelect(option.key)}
            >
              <MaterialIcons name={option.icon} size={20} color="#4B5563" style={tw`mt-0.5`} />
              <View style={tw`ml-4 flex-1`}>
                <Text style={tw`text-sm font-medium text-gray-900`}>{option.label}</Text>
                <Text style={tw`text-xs text-gray-500`}>{option.description}</Text>
              </View>
              <RadioButton value={option.key} />
            </TouchableOpacity>
          ))}
        </RadioButton.Group>

        <Button
          mode="contained"
          style={tw`mt-4`}
          onPress={onDismiss}
        >
          Apply Sort
        </Button>
      </Modal>
    </Portal>
  );
};

export default SortModal;
