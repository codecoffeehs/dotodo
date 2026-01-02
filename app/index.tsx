import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  useColorScheme,
  View,
} from "react-native";
import Toast from "react-native-toast-message";
const LoginScreen = () => {
  const isDark = useColorScheme() === "dark";
  const router = useRouter();
  const { login, isLoading, error } = useAuthStore();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const colors = {
    background: isDark ? "#000" : "#FFF",
    text: isDark ? "#FFF" : "#000",
    inputBg: isDark ? "#121212" : "#F5F5F7",
    subText: isDark ? "#636366" : "#8E8E93",
    accent: "#6366F1",
  };

  const handleLogin = async () => {
    if (!username || !password) return;
    try {
      await login({ username, password });
      router.replace("/(tabs)");
    } catch (e) {
      Toast.show({
        type: "error",
        text1: error || "Could'nt Log In",
      });
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={[loginStyles.container, { backgroundColor: colors.background }]}
    >
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

      <View style={loginStyles.inner}>
        <View style={loginStyles.headerGroup}>
          <Text style={[loginStyles.title, { color: colors.text }]}>
            Welcome{"\n"}back
          </Text>
          <View
            style={[loginStyles.accentBar, { backgroundColor: colors.accent }]}
          />
        </View>

        <View style={loginStyles.form}>
          <TextInput
            value={username}
            onChangeText={setUsername}
            placeholder="Username"
            placeholderTextColor={colors.subText}
            autoCapitalize="none"
            autoCorrect={false}
            style={[
              loginStyles.input,
              { backgroundColor: colors.inputBg, color: colors.text },
            ]}
          />

          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Password"
            placeholderTextColor={colors.subText}
            secureTextEntry
            autoCapitalize="none"
            style={[
              loginStyles.input,
              { backgroundColor: colors.inputBg, color: colors.text },
            ]}
          />

          {/* {error && <Text style={loginStyles.errorText}>{error}</Text>} */}

          <Pressable
            style={[
              loginStyles.button,
              { backgroundColor: colors.accent },
              (!username || !password || isLoading) && { opacity: 0.5 },
            ]}
            onPress={handleLogin}
            disabled={isLoading || !username || !password}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <Text style={loginStyles.buttonText}>Sign In</Text>
            )}
          </Pressable>
        </View>

        <Pressable
          onPress={() => router.replace("/signup")}
          style={loginStyles.footer}
        >
          <Text style={[loginStyles.footerText, { color: colors.subText }]}>
            New here?{" "}
            <Text style={{ color: colors.accent, fontWeight: "700" }}>
              Create account
            </Text>
          </Text>
        </Pressable>
      </View>
      <Toast />
    </KeyboardAvoidingView>
  );
};

const loginStyles = StyleSheet.create({
  container: { flex: 1 },
  inner: { flex: 1, paddingHorizontal: 32, justifyContent: "center" },
  headerGroup: { marginBottom: 40 },
  title: { fontSize: 44, fontWeight: "800", letterSpacing: -2, lineHeight: 46 },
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
    marginTop: 10,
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

export default LoginScreen;
