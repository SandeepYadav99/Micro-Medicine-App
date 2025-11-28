import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/navigation-types';
import CustomImage from '../../components/CustomImage';
import { onboardingSteps } from '../../utils/onboardingData';
import CustomIcon from '../../components/ui/Icon';
import { AppRoutes } from '../../navigation/routes';

type OnboardingScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'Onboarding'
>;

const { width, height } = Dimensions.get('window');

const OnboardingScreen = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const navigation = useNavigation<OnboardingScreenNavigationProp>();

  const handleNext = () => {
    if (currentPage < onboardingSteps.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentPage + 1 });
    } else {
      completeOnboarding();
    }
  };

  const handlePrevious = () => {
    if (currentPage > 0) {
      flatListRef.current?.scrollToIndex({ index: currentPage - 1 });
    }
  };

  const skipOnboarding = () => {
    completeOnboarding();
  };

  const completeOnboarding = async () => {
    await AsyncStorage.setItem('onboarding_completed', 'true');
    navigation.replace(AppRoutes.LOGIN);
  };

  return (
    <View style={styles.container}>
      {/* Skip + Indicators */}
      <View style={styles.header}>
        <View style={styles.indicatorContainer}>
          {onboardingSteps.map((_, index) => (
            <View
              key={index}
              style={[
                styles.indicator,
                index === currentPage && styles.activeIndicator,
              ]}
            />
          ))}
        </View>
        <TouchableOpacity onPress={skipOnboarding}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Page View */}
      <FlatList
        ref={flatListRef}
        data={onboardingSteps}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          const page = Math.round(e.nativeEvent.contentOffset.x / width);
          setCurrentPage(page);
        }}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.page}>
            <View style={styles.imageContainer}>
              <CustomImage uri={item.imageUrl} />
            </View>
            <View style={styles.iconCircle}>
              <CustomIcon name={item.iconName} size={32} color="#007AFF" iconFamily={'MaterialIcons'} />
            </View>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </View>
        )}
      />

      {/* Buttons */}
      <View style={styles.footer}>
        {currentPage > 0 ? (
          <TouchableOpacity style={styles.prevButton} onPress={handlePrevious}>
            <CustomIcon name="arrow-back" size={20} color="#007AFF" iconFamily={'Ionicons'}/>
            <Text style={styles.prevText}>Previous</Text>
          </TouchableOpacity>
        ) : (
          <View style={{ width: 100 }} />
        )}

        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextText}>
            {currentPage === onboardingSteps.length - 1 ? 'Get Started' : 'Next'}
          </Text>
          <CustomIcon
            name={currentPage === onboardingSteps.length - 1 ? 'check' : 'arrow-forward'}
            size={20}
            color="#fff"
            iconFamily='MaterialIcons'
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OnboardingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    marginTop: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  indicatorContainer: {
    flexDirection: 'row',
  },
  indicator: {
    width: 8,
    height: 8,
    marginHorizontal: 4,
    borderRadius: 4,
    backgroundColor: '#ccc',
  },
  activeIndicator: {
    backgroundColor: '#007AFF',
  },
  skipText: {
    color: '#007AFF',
    fontWeight: '500',
  },
  page: {
    width: width,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageContainer: {
    width: '100%',
    height: height * 0.4,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 24,
  },
  iconCircle: {
    backgroundColor: '#007AFF20',
    padding: 16,
    borderRadius: 50,
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    color: '#555',
    paddingHorizontal: 16,
  },
  footer: {
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  prevButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  prevText: {
    color: '#007AFF',
    marginLeft: 6,
    fontWeight: '500',
  },
  nextButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  nextText: {
    color: '#fff',
    fontWeight: '600',
    marginRight: 8,
  },
});
