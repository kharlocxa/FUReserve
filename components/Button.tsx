import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
  ViewStyle,
  GestureResponderEvent,
} from "react-native";

interface ButtonProps {
  text: string;
  onPress: (event: GestureResponderEvent) => void;
  property1?: "primary" | "secondary"; // Now optional, with fallback
  icon?: JSX.Element;
  style?: ViewStyle;
}

export const Button: React.FC<ButtonProps> = ({
  text,
  icon,
  property1 = "primary", // ✅ Default to "primary"
  onPress,
  style,
}) => {
  return (
    <TouchableOpacity
      style={[styles.button, styles[property1], style]}
      onPress={onPress}
    >
      {icon && <View style={styles.iconContainer}>{icon}</View>}
      <Text style={styles.text}>{text}</Text> {/* ✅ Properly wrapped */}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    borderRadius: 8,
    width: "100%",
  },
  primary: {
    backgroundColor: "#007AFF",
  },
  secondary: {
    backgroundColor: "#E0E0E0",
  },
  text: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  iconContainer: {
    marginRight: 8,
  },
});
