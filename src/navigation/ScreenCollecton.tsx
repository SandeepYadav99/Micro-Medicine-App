import { AppRoutes } from './routes';
import { RootStackParamList } from './navigation-types';
import type { NativeStackNavigationOptions } from '@react-navigation/native-stack';

import SplashScreen from '../screens/SplashScreen/SplashScreen';
import OnboardingScreen from '../screens/Onboarding/OnboardingScreen';
import DoctorProfileScreen from '../screens/Doctors/DoctorProfileScreen';
import VideoConsultationScreen from '../screens/Consultation/VideoConsultationScreen';
import NearbyClinicsScreen from '../screens/Clinics/NearbyClinicsScreen';
import UserProfileScreen from '../screens/Profile/UserProfileScreen';
import LoginScreen from '../screens/Auth/LoginScreen';
import UserRegistrationScreen from '../screens/Auth/UserRegistrationScreen';
import HomeDashboard from '../screens/Home/HomeDashboard';
import ConsultationBooking from '../screens/Consultation/ConsultationBooking';
import DoctorListing from '../screens/Doctors/DoctorListing';
import BrowseDoctors from '../screens/Home/BrowseDoctors';
import ConsultationTypeScreen from '../screens/Consultation/ConsultationType/ConsultationTypeScreen';


export const mergedStacks: {
  name: keyof RootStackParamList;
  component: React.ComponentType<any>;
  options?: NativeStackNavigationOptions;
}[] = [
  { name: AppRoutes.SPLASH, component: SplashScreen },
  { name: AppRoutes.ONBOARDING, component: OnboardingScreen },
  { name: AppRoutes.HOME_DASHBOARD, component: HomeDashboard },
  { name: AppRoutes.CONSULTATION_BOOKING, component: ConsultationBooking },
  { name: AppRoutes.DOCTOR_LISTING, component: DoctorListing },
  { name: AppRoutes.DOCTOR_PROFILE, component: DoctorProfileScreen },
  { name: AppRoutes.VIDEO_CONSULTATION, component: VideoConsultationScreen },
  { name: AppRoutes.NEARBY_CLINICS, component: NearbyClinicsScreen },
  { name: AppRoutes.USER_PROFILE, component: UserProfileScreen },
  { name: AppRoutes.LOGIN, component: LoginScreen },
  { name: AppRoutes.USER_REGISTRATION, component: UserRegistrationScreen },
  {name:AppRoutes.DOCTORS_LIST, component:BrowseDoctors},
    {name:AppRoutes.CONSULTATION_TYPE, component:ConsultationTypeScreen}
  // { name: AppRoutes.OTP, component: OtpScreen },
];
