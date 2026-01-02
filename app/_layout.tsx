import { useAuthStore } from "@/store/useAuthStore";
import { Stack } from "expo-router";
import React, { useEffect } from "react";

const RootLayout = () => {
  const { checkToken, isAuthenticated } = useAuthStore();
  useEffect(() => {
    checkToken();
  }, []);
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!isAuthenticated}>
        <Stack.Screen name="index" />
        <Stack.Screen name="signup" />
      </Stack.Protected>
      <Stack.Protected guard={isAuthenticated}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="create" options={{ presentation: "modal" }} />
      </Stack.Protected>
    </Stack>
  );
};

export default RootLayout;
