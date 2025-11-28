import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';

import { useTheme } from '@react-navigation/native';
import CustomIcon from '../../ui/Icon';

interface Props {
  currentLanguage: 'English' | 'Hindi';
  onLanguageChanged: (language: 'English' | 'Hindi') => void;
}

const LanguageToggleWidget: React.FC<Props> = ({
  currentLanguage,
  onLanguageChanged,
}) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <LanguageOption
        label="EN"
        language="English"
        isSelected={currentLanguage === 'English'}
        onPress={onLanguageChanged}
        colors={colors}
      />
      <View style={{ width: 8 }} />
      <LanguageOption
        label="HI"
        language="Hindi"
        isSelected={currentLanguage === 'Hindi'}
        onPress={onLanguageChanged}
        colors={colors}
      />
    </View>
  );
};

export default LanguageToggleWidget;

type OptionProps = {
  label: string;
  language: 'English' | 'Hindi';
  isSelected: boolean;
  onPress: (language: 'English' | 'Hindi') => void;
  colors: any;
};

const LanguageOption: React.FC<OptionProps> = ({
  label,
  language,
  isSelected,
  onPress,
  colors,
}) => {
  return (
    <TouchableOpacity
      onPress={() => onPress(language)}
      activeOpacity={0.7}
      style={[
        styles.option,
        {
          backgroundColor: isSelected ? colors.primary : 'transparent',
        },
      ]}
    >
      <CustomIcon
      iconFamily='MaterialIcons'
        name="language"
        size={16}
        color={isSelected ? colors.card : colors.text + '99'}
      />
      <Text
        style={[
          styles.label,
          {
            color: isSelected ? colors.card : colors.text + 'cc',
            fontWeight: isSelected ? '600' : '400',
          },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    alignSelf: 'flex-end',
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
  },
  label: {
    marginLeft: 6,
    fontSize: 14,
  },
});
