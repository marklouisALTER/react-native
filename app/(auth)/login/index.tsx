import {
  View,
  Text,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ImageBackground,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient"; 
import { fonts } from "@/constants/fonts";
import { useLogin } from "@/features/hooks/auth/useLogin";
import LoginForm from "./_modules/LoginForm";
import { useRouter } from "expo-router";

export default function LoginScreen() {
  const router = useRouter();

  const {
    email,
    setEmail,
    password,
    setPassword,
    isLoading,
    errors,
    setErrors,
    handleLogin,
  } = useLogin();

  return (
    <ImageBackground
      source={require("@/assets/images/auth-bg.jpg")}
      style={{ flex: 1, height: "100%", width: "100%" }}
      resizeMode="cover"
    >
      {/* Dark gradient overlay — bottom heavy like dating apps */}
      <LinearGradient
        colors={[
          "transparent",
          "rgba(0,0,0,0.3)",
          "rgba(0,0,0,0.75)",
          "rgba(0,0,0,0.95)",
        ]}
        locations={[0, 0.3, 0.6, 1]}
        style={{ flex: 1 }}
      >
        <SafeAreaView style={{ flex: 1 }}>
          <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
          >
            <ScrollView
              contentContainerStyle={{ flexGrow: 1 }}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              bounces={false}
            >
              <View
                style={{
                  flex: 1,
                  paddingHorizontal: 24,
                  paddingTop: 48,
                  paddingBottom: 40,
                  justifyContent: "center", // push content to center like dating apps
                }}
              >
                {/* Header */}
                <View style={{ alignItems: "center", marginBottom: 36 }}>
                  <Image
                    source={require("@/assets/images/catch-me-offline-logo.png")}
                    style={{ width: 100, height: 100, resizeMode: "contain" }}
                  />
                  <Text
                    style={{
                      fontFamily: fonts.heading,
                      fontSize: 32,
                      color: "#FFFFFF",
                      marginTop: 8,
                      textAlign: "center",
                    }}
                  >
                    Welcome
                  </Text>
                  <Text
                    style={{
                      fontFamily: fonts.regular,
                      fontSize: 15,
                      color: "rgba(255,255,255,0.7)",
                      marginTop: 8,
                      textAlign: "center",
                    }}
                  >
                    Sign in to continue your journey
                  </Text>
                </View>

                {/* Form */}
                <LoginForm
                  email={email}
                  password={password}
                  isLoading={isLoading}
                  errors={errors}
                  onEmailChange={(text) => {
                    setEmail(text);
                    if (errors.email)
                      setErrors((e) => ({ ...e, email: undefined }));
                  }}
                  onPasswordChange={(text) => {
                    setPassword(text);
                    if (errors.password)
                      setErrors((e) => ({ ...e, password: undefined }));
                  }}
                  onLogin={handleLogin}
                  onForgotPassword={() => router.push("/(auth)/forgot-password")}
                  onSignUp={() => {}} 
                />
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </LinearGradient>
    </ImageBackground>
  );
}