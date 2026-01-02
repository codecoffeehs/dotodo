import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useColorScheme,
  View,
} from "react-native";

const SignupScreen = () => {
  const isDark = useColorScheme() === "dark";
  const router = useRouter();
  const { signup, isLoading, error } = useAuthStore();

  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const colors = {
    background: isDark ? "#000" : "#FFF",
    text: isDark ? "#FFF" : "#000",
    inputBg: isDark ? "#121212" : "#F5F5F7",
    subText: isDark ? "#636366" : "#8E8E93",
    accent: "#6366F1",
  };

  const handleSignup = async () => {
    if (!fullName || !username || !password) return;
    try {
      await signup({ fullName, username, password });
      router.replace("/(tabs)");
    } catch (e) {}
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={[signupStyles.container, { backgroundColor: colors.background }]}
    >
      <View style={signupStyles.inner}>
        <View style={signupStyles.headerGroup}>
          <Text style={[signupStyles.title, { color: colors.text }]}>
            Create{"\n"}Account
          </Text>
          <View
            style={[signupStyles.accentBar, { backgroundColor: colors.accent }]}
          />
        </View>

        <View style={signupStyles.form}>
          <TextInput
            placeholder="Full Name"
            value={fullName}
            onChangeText={setFullName}
            autoCapitalize="words"
            placeholderTextColor={colors.subText}
            style={[
              signupStyles.input,
              { backgroundColor: colors.inputBg, color: colors.text },
            ]}
          />

          <TextInput
            placeholder="Username"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            placeholderTextColor={colors.subText}
            style={[
              signupStyles.input,
              { backgroundColor: colors.inputBg, color: colors.text },
            ]}
          />

          <TextInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
            placeholderTextColor={colors.subText}
            style={[
              signupStyles.input,
              { backgroundColor: colors.inputBg, color: colors.text },
            ]}
          />

          {/* {error && <Text style={signupStyles.errorText}>{error}</Text>} */}

          <Pressable
            style={[
              signupStyles.button,
              { backgroundColor: colors.accent },
              isLoading && { opacity: 0.5 },
            ]}
            onPress={handleSignup}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <Text style={signupStyles.buttonText}>Get Started</Text>
            )}
          </Pressable>
        </View>

        <Pressable
          onPress={() => router.replace("/")}
          style={signupStyles.footer}
        >
          <Text style={[signupStyles.footerText, { color: colors.subText }]}>
            Already have an account?{" "}
            <Text style={{ color: colors.accent, fontWeight: "700" }}>
              Sign in
            </Text>
          </Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
};

const signupStyles = StyleSheet.create({
  container: { flex: 1 },
  inner: { flex: 1, paddingHorizontal: 32, paddingTop: 80 },
  headerGroup: { marginBottom: 48 },
  title: { fontSize: 48, fontWeight: "800", letterSpacing: -2, lineHeight: 48 },
  accentBar: { width: 40, height: 6, marginTop: 12, borderRadius: 3 },
  form: { width: "100%" },
  input: {
    height: 64,
    borderRadius: 16,
    paddingHorizontal: 20,
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 16,
  },
  button: {
    height: 64,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: { color: "#FFF", fontSize: 18, fontWeight: "700" },
  footer: { marginTop: 32, alignItems: "center" },
  footerText: { fontSize: 15, fontWeight: "500" },
  errorText: {
    color: "#FF3B30",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 16,
  },
});

export default SignupScreen;
