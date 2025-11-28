import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Image,
  FlatList,
  TouchableOpacity,
  PermissionsAndroid,
  Platform,
} from "react-native";
import { launchCamera, launchImageLibrary, Asset } from "react-native-image-picker";
import HealthQuestionnaire from "./HealthQuestionnaire";
import PatientDetails from "./DetailItem";

interface Props {
  symptoms?: string;
  uploadedImages?: Asset[];
  onSymptomsChanged?: (text: string) => void;
  onImagesChanged?: (images: Asset[]) => void;
}

const SymptomsInputSection: React.FC<Props> = ({
  symptoms,
  uploadedImages,
  onSymptomsChanged,
  onImagesChanged,
}) => {
  const [symptomsText, setSymptomsText] = useState(symptoms);
  const [images, setImages] = useState<Asset[]>(uploadedImages || []);

  const handleTextChange = (text: string) => {
    setSymptomsText(text);
    onSymptomsChanged(text);
  };

  const requestCameraPermission = async () => {
    if (Platform.OS === "android") {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: "Camera Permission",
          message: "App needs camera permission",
          buttonPositive: "OK",
        }
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true;
  };

  const takePhoto = async () => {
    const granted = await requestCameraPermission();
    if (!granted) return;

    launchCamera({ mediaType: "photo" }, (res) => {
      if (res.assets && res.assets.length > 0) {
        const updated = [...images, res.assets[0]];
        setImages(updated);
        onImagesChanged(updated);
      }
    });
  };

  const pickFromGallery = () => {
    launchImageLibrary({ mediaType: "photo" }, (res) => {
      if (res.assets && res.assets.length > 0) {
        const updated = [...images, res.assets[0]];
        setImages(updated);
        onImagesChanged(updated);
      }
    });
  };

  const removeImage = (index: number) => {
    const updated = images.filter((_, i) => i !== index);
    setImages(updated);
    onImagesChanged(updated);
  };

  return (
    <View>
      <Text style={{ fontWeight: "600", fontSize: 16, marginBottom: 8 }}>
        Describe Your Symptoms
      </Text>
      <TextInput
        placeholder="Please describe your symptoms in detail..."
        multiline
        numberOfLines={10}
        maxLength={500}
        value={symptomsText}
        onChangeText={handleTextChange}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 12,
          padding: 12,
          marginBottom: 12,
          textAlignVertical: "top",
           height: 180,
        }}
      />
      <Text style={{ fontWeight: "600", marginBottom: 8 }}>
        Upload Symptom Photos (Optional)
      </Text>
      <View style={{ flexDirection: "row", marginBottom: 16, gap: 8 }}>
        <TouchableOpacity
          onPress={takePhoto}
          style={{
            flex: 1,
            backgroundColor: "#1E88E5",
            borderRadius: 12,
            padding: 12,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "white" }}>Take Photo</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={pickFromGallery}
          style={{
            flex: 1,
            borderColor: "#1E88E5",
            borderWidth: 1,
            borderRadius: 12,
            padding: 12,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#1E88E5" }}>Gallery</Text>
        </TouchableOpacity>
      </View>

      {/* Selected Images */}
      {images.length > 0 && (
        <>
          <Text style={{ fontWeight: "600", marginBottom: 8 }}>
            Selected Photos ({images.length})
          </Text>
          <FlatList
            horizontal
            data={images}
            keyExtractor={(_, i) => i.toString()}
            renderItem={({ item, index }) => (
              <View style={{ marginRight: 8 }}>
                <Image
                  source={{ uri: item.uri }}
                  style={{ width: 80, height: 80, borderRadius: 8 }}
                />
                <TouchableOpacity
                  onPress={() => removeImage(index)}
                  style={{
                    position: "absolute",
                    top: -4,
                    right: -4,
                    backgroundColor: "red",
                    borderRadius: 10,
                    padding: 4,
                  }}
                >
                  <Text style={{ color: "white", fontSize: 12 }}>X</Text>
                </TouchableOpacity>
              </View>
            )}
          />
        </>
      )}
      <HealthQuestionnaire/>
      <PatientDetails/>
    </View>
  );
};

export default SymptomsInputSection;
