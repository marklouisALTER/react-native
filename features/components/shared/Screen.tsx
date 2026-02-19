import { SafeAreaView } from "react-native-safe-area-context";
import { KeyboardAvoidingView, Platform, ScrollView } from "react-native";

interface ScreenProps {
  children: React.ReactNode;
  scroll?: boolean;
  className?: string;
}

export default function Screen({
  children,
  scroll = false,
  className = "",
}: ScreenProps) {
  return (
    <SafeAreaView className={`flex-1 bg-white ${className}`}>
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {scroll ? (
          <ScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {children}
          </ScrollView>
        ) : (
          children
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}