import { Ionicons } from "@expo/vector-icons";

export default function PhoneIcon({ size = 20 }: { size?: number }) {
  return <Ionicons name="call-outline" size={size} color="#FFFFFF" />;
}