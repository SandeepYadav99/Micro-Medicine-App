import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Modal,
  Pressable,
  Alert,
  ActivityIndicator,
  Platform,
  KeyboardAvoidingView,
} from "react-native";

import Icon from "../../components/ui/Icon";
import { useNavigation } from "@react-navigation/native";
import { RootStackParamList } from "../../navigation/navigation-types";
import { StackNavigationProp } from "@react-navigation/stack";
import AppHeaderWidget from "../../components/auth/Registration/AppHeaderWidget ";
import SocialLogin from "../../components/auth/Registration/SocialLogin";
import LoginRedirect from "../../components/auth/Registration/LoginRedirect";
import { Colors } from "../../utils/Colors";
import { AppRoutes } from "../../navigation/routes";

type NavigationProp = StackNavigationProp<RootStackParamList, "USER_REGISTRATION">;

const genders = [
  { id: "male", name: "Male", icon: "male" },
  { id: "female", name: "Female", icon: "female" },
  { id: "other", name: "Other", icon: "transgender" },
  { id: "prefer_not_to_say", name: "Prefer not to say", icon: "help-outline" },
];

const locations = [
  "Mumbai",
  "Pune",
  "Nashik",
  "Nagpur",
  "Jaunpur",
  "Delhi",
  "Bangalore",
  "Chennai",
  "Kolkata",
  "Hyderabad",
];

const UserRegistrationScreen = () => {
  const navigation = useNavigation<NavigationProp>();

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [password, setPassword] = useState("");
  const [gender, setGender] = useState("");
  const [location, setLocation] = useState("");
  const [showGenderModal, setShowGenderModal] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async () => {
    if (
      !name ||
      !mobile ||
      !email ||
      !password ||
      !gender ||
      !location ||
      !acceptTerms
    ) {
      Alert.alert("Please fill all fields and accept terms");
      return;
    }

    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 2000)); // simulate API
    setIsLoading(false);

    Alert.alert("Account Created", "Please verify your mobile number.");
    navigation.replace(AppRoutes.LOGIN);
  };
  const handleSocialLogin = async (provider?: string) => {
    setIsLoading(true);
   
    await new Promise((res) => setTimeout(res, 1500));
    navigation.replace(AppRoutes.LOGIN);
  };
  const renderModal = (
    visible: boolean,
    setVisible: (val: boolean) => void,
    options: string[] | { id: string; name: string; icon: string }[],
    onSelect: (val: string) => void
  ) => (
    <Modal animationType="slide" transparent={true} visible={visible}>
      <Pressable style={styles.modalOverlay} onPress={() => setVisible(false)}>
        <View style={styles.modalContent}>
          {options.map((opt) =>
            typeof opt === "string" ? (
              <TouchableOpacity
                key={opt}
                onPress={() => {
                  onSelect(opt);
                  setVisible(false);
                }}
              >
                <Text style={styles.modalItem}>{opt}</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                key={opt.id}
                onPress={() => {
                  onSelect(opt.name);
                  setVisible(false);
                }}
              >
                <View style={styles.modalRow}>
                  <Icon iconFamily="MaterialIcons" name={opt.icon} size={20} />
                  <Text style={styles.modalItem}>{opt.name}</Text>
                </View>
              </TouchableOpacity>
            )
          )}
        </View>
      </Pressable>
    </Modal>
  );

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
      
        <AppHeaderWidget />

        <TextInput
          placeholder="Full Name"
          style={styles.input}
          value={name}
          onChangeText={setName}
        />
        <TextInput
          placeholder="Mobile"
          style={styles.input}
          keyboardType="phone-pad"
          value={mobile}
          onChangeText={setMobile}
        />
        <TextInput
          placeholder="Email"
          style={styles.input}
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          placeholder="Age"
          style={styles.input}
          keyboardType="numeric"
          value={age}
          onChangeText={setAge}
        />
        <TextInput
          placeholder="Password"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          onPress={() => setShowGenderModal(true)}
          style={styles.dropdown}
        >
          <Text>{gender || "Select Gender"}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setShowLocationModal(true)}
          style={styles.dropdown}
        >
          <Text>{location || "Select Location"}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setAcceptTerms((prev) => !prev)}>
          <Text>{acceptTerms ? "☑" : "☐"} Accept Terms & Conditions</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={handleRegister}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Create Account</Text>
          )}
        </TouchableOpacity>

        <SocialLogin
        onGoogleLogin={handleSocialLogin}
        onFacebookLogin={handleSocialLogin}
        isLoading={isLoading}
        />
        {/* <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.loginRedirect}>Already have an account? Login</Text>
        </TouchableOpacity> */}
        <LoginRedirect
        //  onLoginTap={handleLoginRedirect}
        />
      </ScrollView>

      {renderModal(showGenderModal, setShowGenderModal, genders, setGender)}
      {renderModal(
        showLocationModal,
        setShowLocationModal,
        locations,
        setLocation
      )}
    </KeyboardAvoidingView>
  );
};

export default UserRegistrationScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceLight },
  scroll: { padding: 20 },
  header: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  dropdown: {
    backgroundColor: "#eee",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#007AFF",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginVertical: 16,
  },
  buttonText: { color: "#fff", fontWeight: "600" },
  loginRedirect: { textAlign: "center", color: "#007AFF", fontWeight: "500" },
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContent: {
    backgroundColor: "#fff",
    padding: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  modalItem: { fontSize: 16, paddingVertical: 10 },
  modalRow: { flexDirection: "row", alignItems: "center", gap: 8 },
});
