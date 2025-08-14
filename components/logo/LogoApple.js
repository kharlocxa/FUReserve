import React from "react";
import { Image } from "react-native";

export const LogoApple = () => {
  return (
    <Image source={require("./images/apple-logo.png")} style={{ width: 25, height: 25 }} />
  );
};
