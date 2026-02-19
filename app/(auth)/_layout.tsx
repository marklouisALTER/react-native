import { Redirect, Stack } from "expo-router";
import { useAuthStore } from "@/store/auth/authStore";
import { View, ActivityIndicator } from "react-native";
import { colors } from "@/constants/colors";

export default function AuthLayout() {
  const { isAuthenticated, isHydrated } = useAuthStore();

  if (!isHydrated) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#000" }}>
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }

  if (isAuthenticated) {
    return <Redirect href="/(main)" />;
  }
 
  return <Stack screenOptions={{ headerShown: false }} />;
}