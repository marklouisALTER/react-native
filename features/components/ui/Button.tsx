import { ActivityIndicator, Pressable, Text } from "react-native";
import { colors } from "@/constants/colors";
import { fonts } from "@/constants/fonts";

type ButtonVariant = "primary" | "secondary";

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  isLoading?: boolean;
  disabled?: boolean;
}

export default function Button({
  label,
  onPress,
  variant = "primary",
  isLoading = false,
  disabled = false,
}: ButtonProps) {
  const isPrimary = variant === "primary";
  const isDisabled = disabled || isLoading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => ({
        height: 56,
        width: "100%",
        borderRadius: 16,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 2,
        borderColor: colors.primary,
        backgroundColor: isPrimary ? colors.primary : "transparent",
        opacity: pressed || isDisabled ? 0.6 : 1,
        // Android shadow
        elevation: isPrimary ? 4 : 0,
      })}
    >
      {isLoading ? (
        <ActivityIndicator
          color={isPrimary ? colors.dark : colors.primary}
          size="small"
        />
      ) : (
        <Text
          style={{
            fontFamily: fonts.bold,
            fontSize: 16,
            letterSpacing: 0.5,
            color: isPrimary ? colors.dark : colors.primary,
          }}
        >
          {label}
        </Text>
      )}
    </Pressable>
  );
}