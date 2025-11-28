import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Pressable,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "react-native-paper";
import { getCurrentWeek } from "../../utils/getCurrentWeek";
import StepIndicator from "react-native-step-indicator";
import { XFile } from 'expo-image-picker';
import ConsultationTypeScreen from "./ConsultationType/ConsultationTypeScreen";
import CustomIcon from "../../components/ui/Icon";
import SymptomsScreen from "./ConsultationType/SymptomsScreen";
import PaymentScreen from "./ConsultationType/PaymentScreen";
const labels = ["Date & Time", "Consultation Type", "Symptoms", "Payment"];
const customStyles = {
  stepIndicatorSize: 25,
  currentStepIndicatorSize: 30,
  separatorStrokeWidth: 2,
  currentStepStrokeWidth: 3,
  stepStrokeCurrentColor: "#1E88E5",
  stepStrokeWidth: 2,
  stepStrokeFinishedColor: "#1E88E5",
  stepStrokeUnFinishedColor: "#E0E0E0",
  separatorFinishedColor: "#1E88E5",
  separatorUnFinishedColor: "#E0E0E0",
  stepIndicatorFinishedColor: "#1E88E5",
  stepIndicatorUnFinishedColor: "#F5F5F5",
  stepIndicatorCurrentColor: "#1E88E5",
  stepIndicatorLabelFontSize: 12,
  currentStepIndicatorLabelFontSize: 12,
  stepIndicatorLabelCurrentColor: "#fff",
  stepIndicatorLabelFinishedColor: "#fff",
  stepIndicatorLabelUnFinishedColor: "#9E9E9E",
  labelColor: "#9E9E9E",
  labelSize: 12,
  currentStepLabelColor: "#1E88E5",
};

const timeSlots = [
  { time: "09:00 AM", price: 200 },
  { time: "09:30 AM", price: 200 },
  { time: "10:00 AM", price: 200 },
  { time: "10:30 AM", price: 200 },
  { time: "11:00 AM", price: 250 },
  { time: "11:30 AM", price: 250 },
  { time: "12:00 PM", price: 300 },
  { time: "02:00 PM", price: 300 },
  { time: "02:30 PM", price: 300 },
  { time: "03:00 PM", price: 300 },
  { time: "03:30 PM", price: 600 },
  { time: "04:00 PM", price: 650 },
  { time: "04:30 PM", price: 450 },
  { time: "05:00 PM", price: 400 },
];

const ConsultationBookingScreen = () => {
  const navigation = useNavigation();
  const [selectedDateIndex, setSelectedDateIndex] = useState<number | null>(0);
  const [selectedTimeIndex, setSelectedTimeIndex] = useState<number | null>(
    null
  );
   const [symptoms, setSymptoms] = useState<string>('');
  const [uploadedImages, setUploadedImages] = useState<XFile[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [weekDates, setWeekDates] = useState<{ day: string; date: number }[]>(
    []
  );

  useEffect(() => {
    setWeekDates(getCurrentWeek());
  }, []);

  const handleContinue = () => {
    // && selectedDateIndex !== null && selectedTimeIndex !== null
    if (currentStep === 0) {
      setCurrentStep(1);
    } else if (currentStep === 1) {
      setCurrentStep(2);
    } else if (currentStep === 2) {
      setCurrentStep(3);
    } else {
    }
  };

  return (
    <View
      style={{
        flex: 1,
        padding: 16,
        backgroundColor: "#fff",
        position: "relative",
      }}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          paddingBottom: 18,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <CustomIcon
            iconFamily="MaterialIcons"
            name={"arrow-back-ios"}
            color="gray"
            size={24}
          />
          <Text style={{ fontSize: 20, fontWeight: "600" }}>
            Book Consultation
          </Text>
        </View>
        <TouchableOpacity
          onPress={handleContinue}
          disabled={selectedDateIndex === null || selectedTimeIndex === null}
        >
          <Text style={{ color: "#1E88E5", fontWeight: "600" }}>Next</Text>
        </TouchableOpacity>
      </View>

      {/* Step Indicator */}

      <StepIndicator
        customStyles={customStyles}
        currentPosition={currentStep}
        labels={labels}
        stepCount={4}
      />
      {currentStep === 0 && (
        <>
          {/* Header */}

          {/* Date Picker */}

          {/* Time Slots */}
          <View style={{ marginTop: 24, marginBottom: 16 }}>
            <FlatList
              data={timeSlots}
              keyExtractor={(_, index) => index.toString()}
              numColumns={2}
              showsVerticalScrollIndicator={false}
              columnWrapperStyle={{
                justifyContent: "space-between",
                marginBottom: 12,
              }}
              ListHeaderComponentStyle={{ marginBottom: 24 }}
              ListFooterComponent={<View style={{ height: 100 }}></View>}
              ListHeaderComponent={
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {weekDates.map((item, index) => {
                    const isSelected = selectedDateIndex === index;

                    // Get today's date and day string
                    const today = new Date();
                    const isToday =
                      item.date === today.getDate() &&
                      item.day ===
                        ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][
                          today.getDay()
                        ];

                    return (
                      <Pressable
                        key={index}
                        onPress={() => setSelectedDateIndex(index)}
                        style={{
                          backgroundColor: isSelected ? "#1E88E5" : "#F5F5F5",
                          paddingVertical: 12,
                          paddingHorizontal: 24,
                          borderRadius: 12,
                          marginRight: 12,
                          alignItems: "center",
                          height: 120,
                        }}
                      >
                        <Text
                          style={{
                            color: isSelected ? "#fff" : "#000",
                            textAlign: "center",
                            fontWeight: "600",
                            fontSize: 16,
                          }}
                        >
                          {item.day} {"\n "}
                        </Text>
                        <Text
                          style={{
                            color: isSelected ? "#fff" : "#000",
                            textAlign: "center",
                            fontWeight: "600",
                            fontSize: 16,
                          }}
                        >
                          {item.date}
                        </Text>

                        {/* ✅ Show blue dot ONLY if it's today AND not selected */}
                        {!isSelected && isToday && (
                          <View
                            style={{
                              marginTop: 6,
                              width: 6,
                              height: 6,
                              borderRadius: 3,
                              backgroundColor: "#1E88E5",
                            }}
                          />
                        )}
                      </Pressable>
                    );
                  })}
                </ScrollView>
              }
              contentContainerStyle={{ paddingBottom: 20 }}
              renderItem={({ item, index }) => {
                const isSelected = selectedTimeIndex === index;
                return (
                  <Pressable
                    onPress={() => setSelectedTimeIndex(index)}
                    style={{
                      width: "47%",
                      borderWidth: 1,
                      borderColor: isSelected ? "#1E88E5" : "#E0E0E0",
                      backgroundColor: isSelected ? "#E3F2FD" : "#fff",
                      borderRadius: 12,
                      paddingVertical: 24,
                      alignItems: "center",
                      gap: 12,
                    }}
                  >
                    <Text style={{ fontWeight: "600", textAlign: "center" }}>
                      {item.time}
                    </Text>
                    <Text
                      style={{
                        fontSize: 12,
                        textAlign: "center",
                        color: "#757575",
                      }}
                    >
                      ₹{item.price}
                    </Text>
                  </Pressable>
                );
              }}
            />
          </View>

          {/* Bottom CTA */}
        </>
      )}

      {currentStep === 1 && <ConsultationTypeScreen />}
      {currentStep === 2 && (
      <SymptomsScreen
       symptoms={symptoms}
        uploadedImages={uploadedImages}
        onSymptomsChanged={(newSymptoms:any) => {
          setSymptoms(newSymptoms);
        }}
        onImagesChanged={(newImages:any) => {
          setUploadedImages(newImages);
        }}
/>

      )}
      {currentStep === 3 && <PaymentScreen />}

      <View style={{ position: "absolute", bottom: 2, left: 16, right: 16 }}>
        <Button
          mode="contained"
          onPress={handleContinue}
          // disabled={
          //   selectedDateIndex === null || selectedTimeIndex === null
          // }
          style={{ paddingVertical: 10, borderRadius: 12 }}
        >
          Continue
        </Button>
      </View>
    </View>
  );
};

export default ConsultationBookingScreen;
