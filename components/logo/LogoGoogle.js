import React from "react";
import { Image } from "react-native";

export const LogoGoogle = () => {
  return (
    <Image source={require("./images/google-logo.png")} style={{ width: 25, height: 25 }} />
  );
};
