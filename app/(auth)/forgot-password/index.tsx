import {
  View,
  Text,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import Input from "@/features/components/ui/Input";
import Button from "@/features/components/ui/Button";
import { colors } from "@/constants/colors";
import { fonts } from "@/constants/fonts";

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [isLoading, setIsLoading] = useState(false);

  function handleSubmit() {
    if (!email) {
      setError("Email is required.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Enter a valid email address.");
      return;
    }

    setError(undefined);
    setIsLoading(true);

    // simulate API call — replace with real service later
    setTimeout(() => {
      setIsLoading(false);
      router.push("/(auth)/forgot-password/verify");
    }, 1500);
  }

  return (
    <ImageBackground
      source={require("@/assets/images/auth-bg.jpg")}
      style={{ flex: 1, width: "100%", height: "100%" }}
      resizeMode="cover"
    >
      <LinearGradient
        colors={["transparent", "rgba(0,0,0,0.3)", "rgba(0,0,0,0.75)", "rgba(0,0,0,0.95)"]}
        locations={[0, 0.3, 0.6, 1]}
        style={{ flex: 1 }}
      >
        <SafeAreaView style={{ flex: 1 }}>
          <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
          >
            <View style={{ flex: 1, paddingHorizontal: 24, paddingTop: 16, paddingBottom: 40 }}>

              {/* Back Button */}
              <Pressable
                onPress={() => router.back()}
                hitSlop={8}
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  backgroundColor: "rgba(255,255,255,0.15)",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
              </Pressable>

              {/* Content pushed to bottom */}
              <View style={{ flex: 1, justifyContent: "flex-end", paddingBottom: 16 }}>

                {/* Header */}
                <View style={{ marginBottom: 36 }}>
                  <Text style={{ fontFamily: fonts.heading, fontSize: 32, color: "#FFFFFF" }}>
                    Forgot{"\n"}Password?
                  </Text>
                  <Text
                    style={{
                      fontFamily: fonts.regular,
                      fontSize: 15,
                      color: "rgba(255,255,255,0.65)",
                      marginTop: 10,
                      lineHeight: 22,
                    }}
                  >
                    No worries! Enter your email and we'll send you a verification code to reset your password.
                  </Text>
                </View>

                {/* Email Input */}
                <Input
                  label="Email address"
                  placeholder="you@example.com"
                  keyboardType="email-address"
                  icon="mail-outline"
                  value={email}
                  onChangeText={(text) => {
                    setEmail(text);
                    if (error) setError(undefined);
                  }}
                  error={error}
                  dark
                />

                <View style={{ marginTop: 8 }}>
                  <Button
                    label="Send Verification Code"
                    onPress={handleSubmit}
                    isLoading={isLoading}
                    disabled={isLoading}
                  />
                </View>

                {/* Back to login */}
                <Pressable
                  onPress={() => router.back()}
                  style={{ alignItems: "center", marginTop: 24 }}
                  hitSlop={8}
                >
                  <Text style={{ fontFamily: fonts.regular, fontSize: 14, color: "rgba(255,255,255,0.6)" }}>
                    Remember your password?{" "}
                    <Text style={{ fontFamily: fonts.bold, color: colors.primary }}>
                      Sign in
                    </Text>
                  </Text>
                </Pressable>

              </View>
            </View>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </LinearGradient>
    </ImageBackground>
  );
}