import React, { useEffect, useRef, useState, useMemo, useCallback } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import tw from "twrnc";
import { MaterialIcons } from "@expo/vector-icons";
import { allDoctors } from "./DoctorList";
import SortModal from "./SortModal";
import { goBack, navigate } from "../../utils/NavigationUtils";
import CustomIcon from "../../components/ui/Icon";

import BottomSheet, {
  BottomSheetModal,
  BottomSheetView,
 
} from '@gorhom/bottom-sheet';
import { AppRoutes } from "../../navigation/routes";
const FILTERS = ["All", "Doctors", "Clinics", "Hospitals"];

const BrowseDoctors = () => {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [doctors, setDoctors] = useState(allDoctors);
  const [showSortModal, setShowSortModal] = useState(false);
  const [selectedSort, setSelectedSort] = useState("rating");
  const sheetRef = useRef<BottomSheet>(null);
const snapPoints = useMemo(() => ['60%', '85%'], []);
const [selectedDoctor, setSelectedDoctor] = useState(null);

const handleOpenProfile = useCallback((doctor:any) => {
  console.log("Opening profile for:", doctor.name);

  setSelectedDoctor(doctor);
  sheetRef.current?.present(); // <- This opens the sheet
}, []);
  const toggleFavorite = (index: number) => {
    const updated = [...doctors];
    updated[index].isFavorite = !updated[index].isFavorite;
    setDoctors(updated);
  };

  const filteredDoctors = doctors.filter((doc) =>
    doc.name.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    let sorted = [...allDoctors];

    switch (selectedSort) {
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case "experience":
        sorted.sort((a, b) => b.experience - a.experience);
        break;
      case "lowFee":
        sorted.sort(
          (a, b) =>
            parseInt(a.consultationFee.replace("₹", "")) -
            parseInt(b.consultationFee.replace("₹", ""))
        );
        break;
      case "highFee":
        sorted.sort(
          (a, b) =>
            parseInt(b.consultationFee.replace("₹", "")) -
            parseInt(a.consultationFee.replace("₹", ""))
        );
        break;
      case "available":
        sorted = sorted.filter((doc) => doc.isOnline);
        break;
      case "name":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    setDoctors(sorted);
  }, [selectedSort]);

  return (
    <>
      <View style={tw`flex-1 bg-white px-4 pt-4`}>
        {/* Header */}
        <View style={tw`flex-row justify-between items-center mb-4`}>
          {/* Back Button + Title */}
          <View style={tw`flex-row items-center`}>
            <TouchableOpacity onPress={() => goBack()} style={tw`mr-2`}>
              <CustomIcon
                iconFamily="Ionicons"
                name="chevron-back"
                size={28}
                color="#4B5563"
              />
            </TouchableOpacity>
            <Text style={tw`text-2xl font-semibold text-gray-900`}>
              Find Doctors
            </Text>
          </View>

          {/* Filter Button */}
          <TouchableOpacity onPress={() => setShowSortModal(true)}>
            <CustomIcon iconFamily="MaterialIcons" name="filter-list" size={24} color="#4B5563" />
          </TouchableOpacity>
        </View>

        {/* Tab Filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={tw`pb-4 mb-4`}
        >
          {FILTERS.map((item) => (
            <TouchableOpacity
              key={item}
              onPress={() => setActiveFilter(item)}
              style={tw`px-4 py-2 mr-2 rounded-full h-8 w-auto ${
                activeFilter === item ? "bg-blue-100" : "bg-gray-100"
              }`}
            >
              <Text
                style={tw`text-sm ${
                  activeFilter === item
                    ? "text-blue-600 font-semibold"
                    : "text-gray-600"
                }`}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Search */}
        <View
          style={tw`flex-row items-center bg-gray-100 px-3 rounded-full mb-4 h-10`}
        >
          <MaterialIcons name="search" size={20} color="#9ca3af" />
          <TextInput
            placeholder="Search doctors, specialties..."
            placeholderTextColor="#9ca3af"
            style={tw`ml-2 flex-1 text-sm text-gray-800 p-0`}
            value={search}
            onChangeText={setSearch}
            textAlignVertical="center"
            underlineColorAndroid="transparent"
            multiline={false}
            allowFontScaling={false}
            // @ts-ignore
            includeFontPadding={false}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch("")}>
              <MaterialIcons name="close" size={20} color="#9ca3af" />
            </TouchableOpacity>
          )}
        </View>

        {/* Doctor List */}
        <FlatList
          data={filteredDoctors}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => (
            <TouchableOpacity
            activeOpacity={0.7}
              style={tw`bg-white rounded-2xl p-4 mb-4 shadow-sm border border-gray-100`}
            >
              {/* Top Row */}
              <View style={tw`flex-row`}>
                <Image
                  source={{ uri: item.image }}
                  style={tw`w-16 h-16 rounded-full bg-gray-200`}
                />
                <View style={tw`ml-4 flex-1`}>
                  <View style={tw`flex-row justify-between`}>
                    <Text style={tw`text-base font-semibold text-gray-900`}>
                      {item.name}
                    </Text>
                    <TouchableOpacity onPress={() => toggleFavorite(index)}>
                      <MaterialIcons
                        name={item.isFavorite ? "favorite" : "favorite-border"}
                        size={20}
                        color={item.isFavorite ? "red" : "#9ca3af"}
                      />
                    </TouchableOpacity>
                  </View>
                  <Text style={tw`text-sm text-gray-500`}>
                    {item.specialty}
                  </Text>

                  <View style={tw`flex-row items-center mt-1`}>
                    <MaterialIcons name="star" size={14} color="#facc15" />
                    <Text style={tw`ml-1 text-xs text-gray-600`}>
                      {item.rating} | {item.experience}y exp
                    </Text>
                  </View>
                </View>
              </View>

              {/* Tags and Actions */}
              <View style={tw`flex-row flex-wrap mt-3`}>
                {item.languages.map((lang: string, i: number) => (
                  <Text
                    key={i}
                    style={tw`text-xs px-2 py-1 bg-gray-100 rounded-full mr-2 mb-2 text-gray-600`}
                  >
                    {lang}
                  </Text>
                ))}
                <Text
                  style={tw`text-xs px-2 py-1 bg-green-100 text-green-600 rounded-full mb-2`}
                >
                  {item.isOnline ? "Available" : "Offline"}
                </Text>
              </View>

              {/* Fee + Buttons */}
              <View style={tw`flex-row justify-between items-center mt-3`}>
                <Text style={tw`text-sm text-gray-800`}>
                  Consultation{"\n"}Fee:{"\n"}
                  <Text style={tw`font-semibold`}>{item.consultationFee}</Text>
                </Text>

                <View style={tw`flex-row gap-2`}>
                  <TouchableOpacity
                    onPress={() => handleOpenProfile(item)}
                    style={tw`border px-3 py-1 rounded-md border-gray-300`}
                  >
                    <Text style={tw`text-sm text-gray-700`}>View Profile</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                  onPress={() => navigate(AppRoutes.CONSULTATION_BOOKING)}
                    style={tw`bg-blue-600 px-3 py-1 rounded-md`}
                  >
                    <Text style={tw`text-sm text-white`}>Book Now</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
   <BottomSheetModal
  ref={sheetRef}
   index={0}
  snapPoints={snapPoints}
  enablePanDownToClose
  backgroundStyle={tw`rounded-t-3xl bg-white`}
>
  {selectedDoctor && (
    <BottomSheetView style={tw`px-4 pt-4`}>
      {/* Profile Row */}
      <View style={tw`flex-row items-center mb-4`}>
        <Image
          source={{ uri: selectedDoctor.image }}
          style={tw`w-16 h-16 rounded-full mr-4`}
        />
        <View style={tw`flex-1`}>
          <View style={tw`flex-row items-center`}>
            <Text style={tw`text-lg font-semibold text-gray-900`}>
              {selectedDoctor.name}
            </Text>
            <View style={tw`ml-2 w-4 h-4 bg-blue-500 rounded-full`} />
          </View>
          <Text style={tw`text-blue-600 text-sm`}>{selectedDoctor.specialty}</Text>
          <Text style={tw`text-gray-500 text-xs`}>{selectedDoctor.hospital}</Text>
        </View>
      </View>

      {/* Info Cards */}
      <View style={tw`flex-row justify-between mb-4`}>
        <View style={tw`flex-1 items-center bg-gray-100 p-2 rounded-xl mx-1`}>
          <Text style={tw`text-blue-600 font-semibold text-sm`}>{selectedDoctor.rating}</Text>
          <Text style={tw`text-gray-500 text-xs`}>Rating</Text>
        </View>
        <View style={tw`flex-1 items-center bg-gray-100 p-2 rounded-xl mx-1`}>
          <Text style={tw`text-blue-600 font-semibold text-sm`}>
            {selectedDoctor.experience}y
          </Text>
          <Text style={tw`text-gray-500 text-xs`}>Experience</Text>
        </View>
        <View style={tw`flex-1 items-center bg-gray-100 p-2 rounded-xl mx-1`}>
          <Text style={tw`text-blue-600 font-semibold text-sm`}>
            {selectedDoctor.consultationFee}
          </Text>
          <Text style={tw`text-gray-500 text-xs`}>Fee</Text>
        </View>
      </View>

      {/* About */}
      <Text style={tw`text-sm font-semibold text-gray-800 mb-1`}>About</Text>
      <Text style={tw`text-sm text-gray-600 mb-4`}>{selectedDoctor.description}</Text>

      {/* Qualifications */}
      <Text style={tw`text-sm font-semibold text-gray-800 mb-1`}>Qualifications</Text>
      <View style={tw`flex-row flex-wrap mb-4`}>
        {selectedDoctor.qualifications?.map((q, i) => (
          <Text
            key={i}
            style={tw`bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded-full mr-2 mb-2`}
          >
            {q}
          </Text>
        ))}
      </View>

      {/* Languages */}
      <Text style={tw`text-sm font-semibold text-gray-800 mb-1`}>Languages</Text>
      <View style={tw`flex-row flex-wrap mb-6`}>
        {selectedDoctor.languages?.map((lang, i) => (
          <Text
            key={i}
            style={tw`bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full mr-2 mb-2`}
          >
            {lang}
          </Text>
        ))}
      </View>

      {/* CTA Button */}
      <TouchableOpacity style={tw`bg-blue-600 py-3 rounded-full mb-4`}  onPress={() => {
        sheetRef.current?.close();
        navigate(AppRoutes.CONSULTATION_BOOKING);
      }}>
        <Text style={tw`text-white text-center text-sm font-semibold`}>
          Book Consultation
        </Text>
      </TouchableOpacity>
    </BottomSheetView>
  )}
</BottomSheetModal>

      <SortModal
        visible={showSortModal}
        onDismiss={() => setShowSortModal(false)}
        selected={selectedSort}
        onSelect={(key) => setSelectedSort(key)}
      />
    </>
  );
};

export default BrowseDoctors;
