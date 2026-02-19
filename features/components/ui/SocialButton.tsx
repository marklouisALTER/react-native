import { Pressable, Text, View } from "react-native";
import { fonts } from "@/constants/fonts";
import { ReactNode } from "react";

interface SocialButtonProps {
  label: string;
  onPress: () => void;
  icon: ReactNode;
}

export default function SocialButton({ label, onPress, icon }: SocialButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        flex: 1,
        height: 52,
        borderRadius: 14,
        borderWidth: 1.5,
        borderColor: "rgba(255,255,255,0.25)",
        backgroundColor: "rgba(255,255,255,0.12)",
        alignItems: "center",
        justifyContent: "center",
        opacity: pressed ? 0.7 : 1,
      })}
    >
      <View style={{ alignItems: "center", gap: 6 }}>
        {icon}
        <Text
          style={{
            fontFamily: fonts.semiBold,
            fontSize: 12,
            color: "#FFFFFF",
          }}
        >
          {label}
        </Text>
      </View>
    </Pressable>
  );
}