import api from "@/utils/crud-api";
import { LinearGradient } from "expo-linear-gradient";
import {
  router,
  useLocalSearchParams,
} from "expo-router";
import { useState } from "react";

import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { RadioButton } from "react-native-paper";

export default function EditPhone() {
  const params = useLocalSearchParams<{
    id?: string;
    name?: string;
    sect?: string;
    tel?: string;
  }>();

  const [name, setName] = useState(params.name || "");
  const [sect, setSect] = useState(params.sect || "");
  const [tel, setTel] = useState(params.tel || "");
  const [saving, setSaving] = useState(false);

  const updatePhone = async () => {
    if (!params.id) {
      Alert.alert(
        "Missing Contact",
        "The contact ID could not be found."
      );
      return;
    }

    if (
      name.trim() === "" ||
      sect.trim() === "" ||
      tel.trim() === ""
    ) {
      Alert.alert(
        "Missing Information",
        "Please complete all fields before saving."
      );
      return;
    }

    try {
      setSaving(true);

      const response = await api.patch(
        `/phones/${params.id}`,
        {
          name: name.trim(),
          sect,
          tel: tel.trim(),
        }
      );

      console.log("EDIT SUCCESS:", response.data);

      router.back();
    } catch (error) {
      console.log("EDIT ERROR:", error);

      Alert.alert(
        "Unable to Update",
        "The contact could not be updated. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Gradient Header */}
        <LinearGradient
          colors={["#C8B6FF", "#DEC9FF", "#B8DEFF"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
            activeOpacity={0.8}
          >
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>

          {/* Decorative dots */}
          <View style={styles.dots}>
            {Array.from({ length: 9 }).map((_, index) => (
              <View key={index} style={styles.dot} />
            ))}
          </View>

          <View style={styles.iconCircle}>
            <Text style={styles.editIcon}>✎</Text>

            <View style={styles.smallBadge}>
              <Text style={styles.smallBadgeText}>✓</Text>
            </View>
          </View>

          <Text style={styles.title}>
            <Text style={styles.titleAccent}>Edit</Text> Phone
          </Text>

          <Text style={styles.subtitle}>
            Update student contact details
          </Text>
        </LinearGradient>

        {/* Form */}
        <View style={styles.card}>
          {/* Full Name */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Full Name</Text>

            <View style={styles.inputShell}>
              <Text style={styles.inputIcon}>♙</Text>

              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Enter full name"
                placeholderTextColor="#A8A5B4"
                autoCapitalize="words"
              />
            </View>
          </View>

          {/* Section */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Section</Text>

            <RadioButton.Group
              value={sect}
              onValueChange={setSect}
            >
              <View style={styles.radioRow}>
                <TouchableOpacity
                  style={[
                    styles.radioOption,
                    sect === "CED" && styles.cedSelected,
                  ]}
                  activeOpacity={0.85}
                  onPress={() => setSect("CED")}
                >
                  <RadioButton
                    value="CED"
                    color="#FF4F8B"
                    uncheckedColor="#C9C6D3"
                  />

                  <Text
                    style={[
                      styles.radioLabel,
                      sect === "CED" && styles.cedText,
                    ]}
                  >
                    CED
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.radioOption,
                    sect === "TCT" && styles.tctSelected,
                  ]}
                  activeOpacity={0.85}
                  onPress={() => setSect("TCT")}
                >
                  <RadioButton
                    value="TCT"
                    color="#7C4DFF"
                    uncheckedColor="#C9C6D3"
                  />

                  <Text
                    style={[
                      styles.radioLabel,
                      sect === "TCT" && styles.tctText,
                    ]}
                  >
                    TCT
                  </Text>
                </TouchableOpacity>
              </View>
            </RadioButton.Group>
          </View>

          {/* Phone Number */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Phone Number</Text>

            <View style={styles.inputShell}>
              <Text style={styles.inputIcon}>☎</Text>

              <TextInput
                style={styles.input}
                value={tel}
                onChangeText={setTel}
                placeholder="e.g. 081-234-5678"
                placeholderTextColor="#A8A5B4"
                keyboardType="phone-pad"
              />
            </View>
          </View>

          {/* Buttons */}
          <View style={styles.buttonGroup}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => router.back()}
              disabled={saving}
              activeOpacity={0.8}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.saveTouchable}
              onPress={updatePhone}
              disabled={saving}
              activeOpacity={0.85}
            >
              <LinearGradient
                colors={
                  saving
                    ? ["#CFCFD8", "#BFC0C9"]
                    : ["#7C4DFF", "#55B7FF"]
                }
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.saveButton}
              >
                <Text style={styles.saveIcon}>▣</Text>

                <Text style={styles.saveText}>
                  {saving ? "Saving..." : "Save Changes"}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        {/* Bottom color decoration */}
        <View style={styles.bottomDecoration}>
          <View style={styles.wavePurple} />
          <View style={styles.waveBlue} />
          <View style={styles.wavePink} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FD",
  },

  scrollContent: {
    flexGrow: 1,
    backgroundColor: "#F8F9FD",
    paddingBottom: 24,
  },

  header: {
    minHeight: 300,
    paddingTop: 30,
    paddingHorizontal: 24,
    alignItems: "center",
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    overflow: "hidden",
  },

  backButton: {
    position: "absolute",
    left: 22,
    top: 24,
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },

  backIcon: {
    fontSize: 26,
    color: "#1C1C2E",
    fontWeight: "700",
    marginTop: -2,
  },

  dots: {
    position: "absolute",
    top: 34,
    right: 28,
    width: 44,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 7,
  },

  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "rgba(255,255,255,0.9)",
  },

  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    marginTop: 45,
    backgroundColor: "rgba(255,255,255,0.88)",
    alignItems: "center",
    justifyContent: "center",
  },

  editIcon: {
    fontSize: 46,
    color: "#7C4DFF",
    fontWeight: "900",
  },

  smallBadge: {
    position: "absolute",
    right: 2,
    bottom: 5,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#7C4DFF",
    borderWidth: 3,
    borderColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  smallBadgeText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
    lineHeight: 16,
  },

  title: {
    marginTop: 18,
    fontSize: 30,
    fontWeight: "900",
    color: "#1C1C2E",
    letterSpacing: -0.5,
  },

  titleAccent: {
    color: "#7C4DFF",
  },

  subtitle: {
    marginTop: 7,
    fontSize: 14,
    color: "#66667A",
    fontWeight: "500",
  },

  card: {
    width: "92%",
    maxWidth: 620,
    alignSelf: "center",
    marginTop: -42,
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 26,
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "#EEEFF5",
  },

  inputGroup: {
    marginBottom: 23,
  },

  label: {
    marginBottom: 9,
    fontSize: 14,
    fontWeight: "800",
    color: "#252536",
  },

  inputShell: {
    height: 58,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    backgroundColor: "#FCFCFE",
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "#E5E5EE",
  },

  inputIcon: {
    width: 22,
    textAlign: "center",
    fontSize: 20,
    color: "#9592A3",
  },

  input: {
    flex: 1,
    height: "100%",
    fontSize: 15,
    color: "#252536",
  },

  radioRow: {
    flexDirection: "row",
    gap: 12,
  },

  radioOption: {
    flex: 1,
    minHeight: 58,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 9,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "#E5E5EE",
    backgroundColor: "#FCFCFE",
  },

  cedSelected: {
    borderColor: "#FF82AE",
    backgroundColor: "#FFF1F6",
  },

  tctSelected: {
    borderColor: "#A989FF",
    backgroundColor: "#F4F0FF",
  },

  radioLabel: {
    fontSize: 15,
    fontWeight: "700",
    color: "#555568",
  },

  cedText: {
    color: "#FF4F8B",
  },

  tctText: {
    color: "#7C4DFF",
  },

  buttonGroup: {
    flexDirection: "row",
    gap: 12,
    marginTop: 3,
  },

  cancelButton: {
    flex: 0.9,
    height: 57,
    borderRadius: 17,
    borderWidth: 1.5,
    borderColor: "#8B67F6",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  cancelText: {
    color: "#7C4DFF",
    fontSize: 14,
    fontWeight: "800",
  },

  saveTouchable: {
    flex: 1.2,
  },

  saveButton: {
    height: 57,
    borderRadius: 17,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  saveIcon: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },

  saveText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },

  bottomDecoration: {
    height: 110,
    marginTop: 10,
    overflow: "hidden",
  },

  wavePurple: {
    position: "absolute",
    width: 260,
    height: 110,
    left: -60,
    bottom: -70,
    borderRadius: 130,
    backgroundColor: "#E5D9FA",
  },

  waveBlue: {
    position: "absolute",
    width: 320,
    height: 120,
    left: "20%",
    bottom: -85,
    borderRadius: 160,
    backgroundColor: "#DDEEFF",
  },

  wavePink: {
    position: "absolute",
    width: 250,
    height: 115,
    right: -55,
    bottom: -72,
    borderRadius: 130,
    backgroundColor: "#F5DDEE",
  },
});