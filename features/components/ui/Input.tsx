import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TextInputProps,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "@/constants/colors";
import { fonts } from "@/constants/fonts";

type IoniconsName = React.ComponentProps<typeof Ionicons>["name"];

interface InputProps extends TextInputProps {
  label: string;
  error?: string;
  isPassword?: boolean;
  icon?: IoniconsName;
  dark?: boolean;
}

export default function Input({
  label,
  error,
  isPassword = false,
  icon,
  dark = false,
  ...props
}: InputProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  // ── colors that change based on dark + state ──────────────────
  const borderColor = isFocused
    ? colors.primary
    : error
    ? colors.error
    : dark
    ? "rgba(255,255,255,0.25)"
    : colors.border;

  const labelColor = isFocused
    ? colors.primary
    : error
    ? colors.error
    : dark
    ? "rgba(255,255,255,0.85)"
    : colors.gray[700];

  const bgColor = dark
    ? isFocused
      ? "rgba(255,255,255,0.2)"
      : "rgba(255,255,255,0.12)"
    : isFocused
    ? colors.secondary
    : colors.gray[100];

  const iconColor = isFocused
    ? colors.primary
    : dark
    ? "rgba(255,255,255,0.5)"
    : colors.gray[500];

  const textColor = dark ? "#FFFFFF" : colors.dark;

  const placeholderColor = dark
    ? "rgba(255,255,255,0.35)"
    : colors.gray[300];
  // ─────────────────────────────────────────────────────────────

  return (
    <View style={{ width: "100%", marginBottom: 20 }}>

      {/* Label */}
      <Text
        style={{
          fontFamily: fonts.semiBold,
          fontSize: 13,
          color: labelColor,
          marginBottom: 6,
          letterSpacing: 0.3,
        }}
      >
        {label}
      </Text>

      {/* Input Container */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          height: 56,
          paddingHorizontal: 16,
          borderRadius: 16,
          borderWidth: 1.5,
          borderColor,
          backgroundColor: bgColor,
          shadowColor: isFocused ? colors.primary : "transparent",
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: isFocused ? 0.25 : 0,
          shadowRadius: 6,
          elevation: isFocused ? 2 : 0,
        }}
      >
        {/* Left Icon */}
        {icon && (
          <Ionicons
            name={icon}
            size={20}
            color={iconColor}
            style={{ marginRight: 10 }}
          />
        )}

        {/* Text Input */}
        <TextInput
          style={{
            flex: 1,
            fontFamily: fonts.regular,
            fontSize: 15,
            color: textColor,
            paddingVertical: 0,
          }}
          placeholderTextColor={placeholderColor}
          secureTextEntry={isPassword && !isVisible}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          autoCapitalize="none"
          {...props}
        />

        {/* Password Toggle */}
        {isPassword && (
          <Pressable
            onPress={() => setIsVisible((prev) => !prev)}
            hitSlop={8}
            style={{ marginLeft: 8 }}
          >
            <Ionicons
              name={isVisible ? "eye-outline" : "eye-off-outline"}
              size={22}
              color={iconColor}
            />
          </Pressable>
        )}
      </View>

      {/* Error Message */}
      {error && (
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginTop: 6,
            gap: 4,
          }}
        >
          <Ionicons name="alert-circle-outline" size={14} color={colors.error} />
          <Text
            style={{
              fontFamily: fonts.regular,
              fontSize: 12,
              color: colors.error,
              fontWeight: "500",
            }}
          >
            {error}
          </Text>
        </View>
      )}
    </View>
  );
}