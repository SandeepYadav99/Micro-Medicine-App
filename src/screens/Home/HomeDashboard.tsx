import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  Alert,
  TouchableOpacity,
  Modal,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Avatar } from "react-native-paper";
import { MaterialIcons } from "@expo/vector-icons";
import tw from "twrnc";
import GreetingHeader from "../../components/home/GreetingHeader";
import SectionHeader from "../../components/home/SectionHeader";
import QuickActionCard from "../../components/home/QuickActionCard";
import HealthTipCard from "../../components/home/HealthTipCard";
import AppointmentCard from "../../components/home/AppointmentCardWidget";
import EmergencyFab from "../../components/home/EmergencyFab";
import { Image } from "expo-image";
import { Colors } from "../../utils/Colors";
import { navigate } from "../../utils/NavigationUtils";
import { AppRoutes } from "../../navigation/routes";

type Tip = {
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  isBookmarked: boolean;
};
const Tab = createMaterialTopTabNavigator();
const mockTips: Tip[] = [
  {
    title: "Stay Hydrated",
    description:
      "Drink 8-10 glasses of water daily to stay healthy and hydrated.",
    category: "Hydration",
    imageUrl:
      "https://images.unsplash.com/photo-1587502536263-9298f1076cdb?auto=format&fit=crop&w=800&q=80",
    isBookmarked: false,
  },
  // Add more tips here...
];
const mockAppointments = [
  {
    id: 1,
    doctorName: "Dr. Rajesh Kumar",
    specialty: "General Physician",
    doctorImage:
      "https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=800",
    appointmentTime: new Date(Date.now() + 2 * 3600 * 1000),
    appointmentType: "Video Call",
    isUpcoming: true,
  },
  {
    id: 2,
    doctorName: "Dr. Sunita Patel",
    specialty: "Pediatrician",
    doctorImage:
      "https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=800",
    appointmentTime: new Date(Date.now() + 24 * 3600 * 1000),
    appointmentType: "Audio Call",
    isUpcoming: true,
  },
];

const HomeTab = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [healthTips, setHealthTips] = useState<any[]>([]);
  const [consultations, setConsultations] = useState<any[]>([]);
  const [selectedTip, setSelectedTip] = useState<any | null>(null);

  const handleCloseModal = () => {
    setSelectedTip(null);
  };
  const fetchHealthTips = async () => {
    setRefreshing(true);
    setTimeout(() => {
      setHealthTips([
        {
          title: "Stay Hydrated",
          description: "Drink at least 8 glasses of water daily...",
          category: "General",
          imageUrl: "https://source.unsplash.com/800x600/?hydration",
          isBookmarked: false,
        },
        {
          title: "Eat Healthy",
          description: "Include vegetables and fruits in every meal...",
          category: "Nutrition",
          imageUrl: "https://source.unsplash.com/800x600/?healthy-food",
          isBookmarked: false,
        },
      ]);
      setConsultations([
        {
          id: 101,
          doctorName: "Dr. Neha Singh",
          specialty: "Dermatologist",
          doctorImage: "https://source.unsplash.com/800x600/?doctor",
          appointmentTime: new Date(Date.now() - 3 * 86400000),
          appointmentType: "Clinic Visit",
          isUpcoming: false,
        },
      ]);
      setRefreshing(false);
    }, 1000);
  };

  useEffect(() => {
    fetchHealthTips();
  }, []);

  const handleBookmark = (index: number) => {
    const updatedTips = [...healthTips];
    updatedTips[index].isBookmarked = !updatedTips[index].isBookmarked;
    setHealthTips(updatedTips);
  };

  const handleReadMore = (tip: any) => {
    setSelectedTip(tip);
  };

  const closeReadMore = () => setSelectedTip(null);

  return (
    <>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={fetchHealthTips} />
        }
        contentContainerStyle={tw`pb-24 bg-white`}
      >
        {/* Header */}
        <View style={tw`px-4 pt-4`}>
          <GreetingHeader
            userName="Sandeep"
            location="Jaunpur, UP"
            weather="Sunny"
            temperature="32°C"
          />
        </View>

        {/* Quick Actions */}
        <SectionHeader
          title="Quick Actions"
          subtitle="Access healthcare services instantly"
        />
        <View style={tw` flex-row flex-wrap justify-around  gap-4 px-4 `}>
          {/* Add QuickActionCard instances here */}
          <QuickActionCard
            title="Book Consult"
            subtitle="Connect with doctors"
            iconName="medical-services"
            backgroundColor="#eef2ff"
            iconColor="#6366f1"
            onTap={() => {}}
          />
          <QuickActionCard
            title="Emergency Call"
            subtitle="Immediate help"
            iconName="emergency"
            backgroundColor="#fee2e2"
            iconColor="#dc2626"
            onTap={() => {
              Alert.alert(
                "Emergency",
                "Connecting you to emergency services..."
              );
            }}
          />
          <QuickActionCard
            title="Nearby Clinics"
            subtitle="Find local healthcare"
            iconName="location-on"
            backgroundColor="#f3e8ff"
            iconColor="#9333ea"
            onTap={() => {}}
          />
          <QuickActionCard
            title="AI Health Assistant"
            subtitle="Get health advice"
            iconName="psychology"
            backgroundColor="#e0f2fe"
            iconColor="#2563eb"
            onTap={() => {
              Alert.alert(
                "AI Assistant",
                "How can I help you with your health today?"
              );
            }}
          />
        </View>

        {/* Health Tips */}
        <SectionHeader
          title="AI-Powered Health Tips"
          subtitle="Personalized recommendations based on your profile"
          actionText="View All"
          onActionTap={() => {}}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={tw`px-4`}
        >
          {healthTips.map((tip, index) => (
            <HealthTipCard
              key={index}
              title={tip.title}
              description={tip.description}
              category={tip.category}
              imageUrl={tip.imageUrl}
              isBookmarked={tip.isBookmarked}
              onBookmark={() => handleBookmark(index)}
              onReadMore={() => handleReadMore(tip)}
            />
          ))}
        </ScrollView>

        {/* Upcoming Appointments */}
        <SectionHeader
          title="Upcoming Appointments"
          subtitle="2 appointments scheduled"
          actionText="See All"
          onActionTap={() => {}}
        />
        <View style={tw`px-4`}>
          {mockAppointments.map((apt) => (
            <AppointmentCard
              key={apt.id}
              doctorName={apt.doctorName}
              specialty={apt.specialty}
              doctorImage={apt.doctorImage}
              appointmentTime={apt.appointmentTime}
              appointmentType={apt.appointmentType}
              isUpcoming={apt.isUpcoming}
              onJoinCall={() => {}}
              onRebook={() => {}}
              onViewPrescription={() => {}}
            />
          ))}
        </View>

        {/* Recent Consultations */}
        <SectionHeader
          title="Recent Consultations"
          subtitle="Your consultantion history"
          actionText="View All"
        />
        <View style={tw`px-4`}>
          {consultations.map((apt) => (
            <AppointmentCard
              key={apt.id}
              doctorName={apt.doctorName}
              specialty={apt.specialty}
              doctorImage={apt.doctorImage}
              appointmentTime={apt.appointmentTime}
              appointmentType={apt.appointmentType}
              isUpcoming={apt.isUpcoming}
              onJoinCall={() => {}}
              onRebook={() => {}}
              onViewPrescription={() =>
                Alert.alert("Prescription", "Coming soon")
              }
            />
          ))}
        </View>
      </ScrollView>

      {/* Read More Modal */}
      {selectedTip && (
        <View
          style={tw`absolute inset-0 bg-black/50 justify-center items-center`}
        >
          <View style={tw`bg-white p-4 rounded-lg w-5/6`}>
            <Text style={tw`text-lg font-bold mb-2`}>{selectedTip.title}</Text>
            <Text>{selectedTip.description}</Text>
            <Button onPress={closeReadMore}>Close</Button>
          </View>
        </View>
      )}
    </>
  );
};

const DoctorsTab = () => (
  <View style={tw`flex-1 justify-center items-center`}>
    <MaterialIcons
      name="local-hospital"
      size={64}
      color={Colors.primaryLight}
    />
    <Text style={tw`text-2xl font-semibold mt-2`}>Find Doctors</Text>
    <Text style={tw`text-center text-gray-600 mt-1`}>
      Browse and book appointments with healthcare professionals.
    </Text>
    <Button mode="contained" style={tw`mt-4 `} onPress={() => navigate(AppRoutes.DOCTORS_LIST)}>
      <Text style={tw`text-lg text-white`}>Browse Doctors</Text>
    </Button>
  </View>
);

const HealthTipsTab = () => {
  const [tips, setTips] = useState<Tip[]>(mockTips);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedTip, setSelectedTip] = useState<Tip | null>(null);

  const handleRefresh = () => {
    setIsLoading(true);
    // Simulate loading tips
    setTimeout(() => {
      setTips([...mockTips]); // Ideally replace with real fetch
      setIsLoading(false);
    }, 1500);
  };

  const handleBookmark = (index: number) => {
    const updatedTips = [...tips];
    updatedTips[index].isBookmarked = !updatedTips[index].isBookmarked;
    setTips(updatedTips);
  };

  const renderTipCard = ({ item, index }: { item: Tip; index: number }) => (
    <View style={tw`bg-white rounded-2xl p-4 mb-4 shadow`}>
      {/* Image & category */}
      <View style={tw`flex-row`}>
        <Image
          source={{ uri: item.imageUrl }}
          style={tw`w-20 h-20 rounded-xl`}
          resizeMode="cover"
        />
        <View style={tw`flex-1 ml-4`}>
          <View
            style={tw`bg-blue-100 px-2 py-1 rounded-md flex-row items-center w-auto`}
          >
            <Text style={tw`text-blue-500 text-xs font-medium`}>
              {item.category}
            </Text>
            <MaterialIcons
              name="psychology"
              size={12}
              style={tw`ml-1 text-blue-500`}
            />
          </View>
          <Text
            style={tw`mt-2 text-base font-semibold text-gray-900`}
            numberOfLines={2}
          >
            {item.title}
          </Text>
          <Text style={tw`mt-1 text-sm text-gray-600`} numberOfLines={2}>
            {item.description}
          </Text>
        </View>
      </View>

      {/* Actions */}
      <View style={tw`flex-row justify-between items-center mt-4`}>
        <TouchableOpacity onPress={() => setSelectedTip(item)}>
          <Text style={tw`text-blue-500 text-sm font-medium`}>Read More</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleBookmark(index)}>
          <MaterialIcons
            name={item.isBookmarked ? "bookmark" : "bookmark-border"}
            size={20}
            color={item.isBookmarked ? "#3b82f6" : "#6b7280"}
          />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <ScrollView style={tw`px-4`}>
      <Text style={tw`text-xl font-semibold text-gray-900 mt-4`}>
        AI-Powered Health Tips
      </Text>
      <Text style={tw`text-sm text-gray-600 mt-2`}>
        Personalized health recommendations generated by AI based on your
        profile, location, and current weather conditions.
      </Text>

      <TouchableOpacity
        style={tw`bg-blue-500 flex-row items-center justify-center py-3 px-4 mt-4 rounded-xl`}
        onPress={handleRefresh}
        disabled={isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color="white" size="small" />
        ) : (
          <>
            <MaterialIcons name="refresh" size={20} color="white" />
            <Text style={tw`text-white ml-2 font-medium`}>
              Generate New Tips
            </Text>
          </>
        )}
      </TouchableOpacity>

      {/* Tips List */}
      {isLoading ? (
        <View style={tw`mt-6`}>
          <ActivityIndicator size="large" color="#3b82f6" />
        </View>
      ) : tips.length === 0 ? (
        <View style={tw`items-center mt-8`}>
          <MaterialIcons name="psychology" size={64} color="#9ca3af" />
          <Text style={tw`text-lg font-medium text-gray-500 mt-2`}>
            No health tips available
          </Text>
          <Text style={tw`text-sm text-center text-gray-400 mt-1`}>
            Tap "Generate New Tips" to get AI-powered health recommendations
          </Text>
        </View>
      ) : (
        <FlatList
          data={tips}
          keyExtractor={(_, index) => index.toString()}
          renderItem={renderTipCard}
          scrollEnabled={false}
          contentContainerStyle={tw`mt-6`}
        />
      )}

      {/* Read More Modal */}
      <Modal
        visible={!!selectedTip}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setSelectedTip(null)}
      >
        <View style={tw`flex-1 bg-black/50 justify-center items-center`}>
          <View style={tw`bg-white rounded-2xl p-6 w-[90%] max-h-[80%]`}>
            <ScrollView>
              <Text style={tw`text-xl font-bold text-gray-900 mb-2`}>
                {selectedTip?.title}
              </Text>
              <Text style={tw`text-base text-gray-700`}>
                {selectedTip?.description}
              </Text>
            </ScrollView>
            <TouchableOpacity
              style={tw`mt-4 bg-blue-500 py-2 px-4 rounded-lg self-end`}
              onPress={() => setSelectedTip(null)}
            >
              <Text style={tw`text-white font-medium`}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

const ProfileTab = () => (
  <View style={tw`flex-1 justify-center items-center`}>
    <Avatar.Icon size={64} icon="account" style={tw`bg-blue-100`} />
    <Text style={tw`text-xl font-semibold mt-2`}>Priya Sharma</Text>
    <Text style={tw`text-gray-500`}>Jaipur, Rajasthan</Text>
    <Button style={tw`mt-4`} mode="outlined" onPress={() => {}}>
      View Profile
    </Button>
  </View>
);

export default function HomeDashboardScreen() {
  const [showFab, setShowFab] = useState(true);

  return (
    <SafeAreaView style={tw`flex-1 bg-white`}>
      <Tab.Navigator>
        <Tab.Screen name="Home" component={HomeTab} />
        <Tab.Screen name="Doctors" component={DoctorsTab} />
        <Tab.Screen name="Health Tips" component={HealthTipsTab} />
        <Tab.Screen name="Profile" component={ProfileTab} />
      </Tab.Navigator>
      {showFab && (
        <View style={tw`absolute bottom-6 right-4`}>
          <EmergencyFab
            onPressed={() =>
              Alert.alert("Emergency", "Calling emergency services...")
            }
          />
        </View>
      )}
    </SafeAreaView>
  );
}
