import React from "react";
import { TextInput, StyleSheet, TextInputProps, View, StyleProp, ViewStyle } from "react-native";

interface InputProps extends TextInputProps {
  containerStyle?: StyleProp<ViewStyle>;
}

export const Input: React.FC<InputProps> = ({ style, containerStyle, ...props }) => {
  return (
    <View style={containerStyle}>
      <TextInput style={[styles.input, style]} {...props} />
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 5,
    width: "100%",
    color: "#000", // Ensures text renders visibly
  },
});
