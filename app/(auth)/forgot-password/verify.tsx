import {
  View,
  Text,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import Button from "@/features/components/ui/Button";
import { colors } from "@/constants/colors";
import { fonts } from "@/constants/fonts";

const CODE_LENGTH = 6;

export default function VerifyScreen() {
  const router = useRouter();
  const [code, setCode] = useState<string[]>(Array(CODE_LENGTH).fill(""));
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const inputs = useRef<(TextInput | null)[]>([]);

  function handleChange(text: string, index: number) {
    if (!/^\d*$/.test(text)) return; // numbers only

    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);
    setError(undefined);

    // auto focus next input
    if (text && index < CODE_LENGTH - 1) {
      inputs.current[index + 1]?.focus();
    }
  }

  function handleKeyPress(key: string, index: number) {
    // auto focus previous on backspace
    if (key === "Backspace" && !code[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  }

  function handleSubmit() {
    const fullCode = code.join("");
    if (fullCode.length < CODE_LENGTH) {
      setError("Please enter the complete 6-digit code.");
      return;
    }

    setIsLoading(true);
    // simulate verify — replace with real API
    setTimeout(() => {
      setIsLoading(false);
      router.push("/(auth)/forgot-password/reset");
    }, 1500);
  }

  function handleResend() {
    setCode(Array(CODE_LENGTH).fill(""));
    inputs.current[0]?.focus();
    // trigger resend API here later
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

              <View style={{ flex: 1, justifyContent: "flex-end", paddingBottom: 16 }}>

                {/* Header */}
                <View style={{ marginBottom: 36 }}>
                  <Text style={{ fontFamily: fonts.heading, fontSize: 32, color: "#FFFFFF" }}>
                    Check your{"\n"}Email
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
                    We sent a 6-digit verification code to your email. Enter it below to continue.
                  </Text>
                </View>

                {/* OTP Inputs */}
                <View style={{ flexDirection: "row", gap: 10, marginBottom: 8 }}>
                  {Array(CODE_LENGTH).fill(0).map((_, index) => (
                    <TextInput
                      key={index}
                      ref={(ref) => { inputs.current[index] = ref; }}
                      value={code[index]}
                      onChangeText={(text) => handleChange(text, index)}
                      onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
                      keyboardType="number-pad"
                      maxLength={1}
                      style={{
                        flex: 1,
                        height: 58,
                        borderRadius: 14,
                        borderWidth: 1.5,
                        borderColor: code[index]
                          ? colors.primary
                          : "rgba(255,255,255,0.25)",
                        backgroundColor: code[index]
                          ? "rgba(245,197,24,0.15)"
                          : "rgba(255,255,255,0.12)",
                        color: "#FFFFFF",
                        fontSize: 24,
                        fontFamily: fonts.bold,
                        textAlign: "center",
                      }}
                      selectionColor={colors.primary}
                      placeholderTextColor="rgba(255,255,255,0.3)"
                      placeholder="·"
                    />
                  ))}
                </View>

                {/* Error */}
                {error && (
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 4, marginBottom: 12 }}>
                    <Ionicons name="alert-circle-outline" size={14} color={colors.error} />
                    <Text style={{ fontFamily: fonts.regular, fontSize: 12, color: colors.error }}>
                      {error}
                    </Text>
                  </View>
                )}

                <View style={{ marginTop: 16 }}>
                  <Button
                    label="Verify Code"
                    onPress={handleSubmit}
                    isLoading={isLoading}
                    disabled={isLoading}
                  />
                </View>

                {/* Resend */}
                <Pressable
                  onPress={handleResend}
                  style={{ alignItems: "center", marginTop: 24 }}
                  hitSlop={8}
                >
                  <Text style={{ fontFamily: fonts.regular, fontSize: 14, color: "rgba(255,255,255,0.6)" }}>
                    Didn't receive a code?{" "}
                    <Text style={{ fontFamily: fonts.bold, color: colors.primary }}>
                      Resend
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