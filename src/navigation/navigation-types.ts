import { AppRoutes } from './routes';

export type RootStackParamList = {
  [AppRoutes.SPLASH]: undefined;
  [AppRoutes.ONBOARDING]: undefined;
  [AppRoutes.HOME_DASHBOARD]: undefined;
  [AppRoutes.CONSULTATION_BOOKING]: undefined;
  [AppRoutes.DOCTOR_LISTING]: undefined;
  [AppRoutes.DOCTOR_PROFILE]: { doctorId?: number }; // Example param
  [AppRoutes.VIDEO_CONSULTATION]: undefined;
  [AppRoutes.NEARBY_CLINICS]: undefined;
  [AppRoutes.USER_PROFILE]: undefined;
  [AppRoutes.LOGIN]: undefined;
  [AppRoutes.USER_REGISTRATION]: undefined;
//   [AppRoutes.OTP]: { phone: string }; // Example param
};
