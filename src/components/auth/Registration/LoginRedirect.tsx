// components/LoginRedirect.tsx
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

interface Props {
  onLoginTap?: () => void;
}

const LoginRedirect: React.FC<Props> = ({ onLoginTap }) => {
  return (
    <View style={styles.container}>
      {/* Login Link */}
      <View style={styles.loginRow}>
        <Text style={styles.loginText}>Already have an account? </Text>
        <TouchableOpacity onPress={onLoginTap}>
          <Text style={styles.loginLink}>Login</Text>
        </TouchableOpacity>
      </View>

      {/* Trust Indicators */}
      <View style={styles.trustBox}>
        <TrustItem icon="verified" label={"Verified\nDoctors"} />
        <TrustItem icon="security" label={"Secure &\nPrivate"} />
        <TrustItem icon="support" label={"24/7\nSupport"} />
      </View>

      {/* Version & Compliance */}
      <Text style={styles.versionText}>
        Swasthya Connect v1.0.0 • Compliant with Indian Healthcare Standards
      </Text>
    </View>
  );
};

const TrustItem = ({ icon, label }: { icon: any; label: string }) => (
  <View style={styles.trustItem}>
    <View style={styles.trustIconBox}>
      <MaterialIcons name={icon} size={16} color="#1976D2" />
    </View>
    <Text style={styles.trustLabel}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    paddingVertical: 24,
    alignItems: "center",
    gap: 16,
  },
  loginRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  loginText: {
    color: "#616161",
    fontSize: 14,
  },
  loginLink: {
    color: "#1976D2",
    fontWeight: "600",
    fontSize: 14,
    textDecorationLine: "underline",
  },
  trustBox: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    width: "100%",
    paddingVertical: 12,
  },
  trustItem: {
    alignItems: "center",
    width: "30%",
  },
  trustIconBox: {
    backgroundColor: "#1976D220",
    padding: 8,
    borderRadius: 8,
  },
  trustLabel: {
    fontSize: 11,
    color: "#424242",
    fontWeight: "500",
    textAlign: "center",
    marginTop: 8,
  },
  versionText: {
    textAlign: "center",
    color: "#9E9E9E",
    fontSize: 11,
    marginTop: 16,
  },
});

export default LoginRedirect;
