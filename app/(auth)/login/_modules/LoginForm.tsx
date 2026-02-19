import { View, Text, Pressable } from "react-native";
import Input from "@/features/components/ui/Input";
import Button from "@/features/components/ui/Button";
import SocialButton from "@/features/components/ui/SocialButton";
import GoogleIcon from "@/features/components/icons/GoogleIcon";
import FacebookIcon from "@/features/components/icons/FacebookIcon";
import PhoneIcon from "@/features/components/icons/PhoneIcon";
import { colors } from "@/constants/colors";
import { fonts } from "@/constants/fonts";

interface LoginFormProps {
  email: string;
  password: string;
  isLoading: boolean;
  errors: { email?: string; password?: string };
  onEmailChange: (text: string) => void;
  onPasswordChange: (text: string) => void;
  onLogin: () => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
}

export default function LoginForm({
  email,
  password,
  isLoading,
  errors,
  onEmailChange,
  onPasswordChange,
  onLogin,
  onForgotPassword,
  onSignUp,
}: LoginFormProps) {
  return (
    <View style={{ width: "100%" }}>
      <Input
        label="Email"
        placeholder="you@example.com"
        keyboardType="email-address"
        icon="mail-outline"
        value={email}
        onChangeText={onEmailChange}
        error={errors.email}
        dark
      />

      <Input
        label="Password"
        placeholder="Enter your password"
        icon="lock-closed-outline"
        isPassword
        value={password}
        onChangeText={onPasswordChange}
        error={errors.password}
        dark
      />

      {/* Forgot Password */}
      <Pressable
        onPress={onForgotPassword}
        style={{ alignSelf: "flex-end", marginBottom: 24, marginTop: -4 }}
        hitSlop={8}
      >
        <Text style={{ fontFamily: fonts.semiBold, fontSize: 13, color: colors.primary }}>
          Forgot password?
        </Text>
      </Pressable>

      {/* Login Button */}
      <Button
        label="Sign In"
        onPress={onLogin}
        isLoading={isLoading}
        disabled={isLoading}
      />

      {/* Divider */}
      <View style={{ flexDirection: "row", alignItems: "center", marginVertical: 20 }}>
        <View style={{ flex: 1, height: 1, backgroundColor: "rgba(255,255,255,0.2)" }} />
        <Text style={{ fontFamily: fonts.regular, marginHorizontal: 12, fontSize: 13, color: "rgba(255,255,255,0.5)" }}>
          or continue with
        </Text>
        <View style={{ flex: 1, height: 1, backgroundColor: "rgba(255,255,255,0.2)" }} />
      </View>

      {/* Social Buttons Row */}
      <View style={{ flexDirection: "row", gap: 10, marginBottom: 28 }}>
        <SocialButton
          label="Google"
          icon={<GoogleIcon size={20} />}
          onPress={() => {}}
        />
        <SocialButton
          label="Facebook"
          icon={<FacebookIcon size={20} />}
          onPress={() => {}}
        />
        <SocialButton
          label="Phone"
          icon={<PhoneIcon size={20} />}
          onPress={() => {}}
        />
      </View>

      {/* Sign up link */}
      <View style={{ flexDirection: "row", justifyContent: "center" }}>
        <Text style={{ fontFamily: fonts.regular, fontSize: 14, color: "rgba(255,255,255,0.6)" }}>
          Don't have an account?{" "}
        </Text>
        <Pressable onPress={onSignUp} hitSlop={8}>
          <Text style={{ fontFamily: fonts.bold, fontSize: 14, color: colors.primary }}>
            Sign up
          </Text>
        </Pressable>
      </View>
    </View>
  );
}