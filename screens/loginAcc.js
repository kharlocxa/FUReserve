import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Image, Alert } from "react-native";
import { auth } from "../util/firebaseConfig";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useGoogleSignIn } from "../util/googleSignIn";
import { CommonActions } from "@react-navigation/native"; // Import CommonActions

export const LoginAcc = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const [request, promptAsync] = useGoogleSignIn();

  const handleLogin = async () => {
    setError(""); // Clear previous errors
    try {
      await signInWithEmailAndPassword(auth, email, password);
      // Use CommonActions.reset instead of navigation.reset
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: "HomePage" }],
        })
      );
    } catch (err) {
      console.error("Login error:", err.message);
      setError("Invalid email or password."); // Show error message
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const response = await promptAsync();
      if (response?.type === "success") {
        // Use CommonActions.reset instead of navigation.reset
        navigation.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [{ name: "HomePage" }],
          })
        );
      } else {
        Alert.alert("Google Login Failed", "Something went wrong with Google login.");
      }
    } catch (err) {
      console.error("Google login error:", err.message);
      Alert.alert("Google Login Failed", err.message);
    }
  };

  return (
    <View style={styles.loginAcc}>
      <View style={styles.formContainer}>
        <View style={styles.headerContainer}>
          <Text style={styles.title}>Login to your account</Text>
          <Text style={styles.subtitle}>
            Welcome back! Please enter your details.
          </Text>
        </View>

        <View style={styles.fieldsContainer}>
          <View style={styles.inputContainer}>
            {/* Email Input */}
            <TextInput
              style={[styles.textInput, styles.inputField]}
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor="#999"
            />
            
            {/* Password Input */}
            <TextInput
              style={[styles.textInput, styles.inputField]}
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholderTextColor="#999"
            />
            
            {/* Forgot Password Link */}
            <TouchableOpacity>
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>
          </View>

          {/* Error Message */}
          {error !== "" && (
            <Text style={{ color: "red", marginTop: 10, textAlign: "center" }}>
              {error}
            </Text>
          )}

          <View style={styles.buttonContainer}>
            {/* Login Button */}
            <TouchableOpacity
              style={[styles.button, styles.primaryButton]}
              onPress={handleLogin}
            >
              <Text style={styles.primaryButtonText}>Login now</Text>
            </TouchableOpacity>

            {/* Google Login Button */}
            <TouchableOpacity
              style={[styles.button, styles.secondaryButton]}
              onPress={handleGoogleLogin}
              disabled={!request} // Disable the button until Google sign-in is ready
            >
              <Image
                source={require("../components/logo/images/google-logo.png")}
                style={{ width: 25, height: 25, marginRight: 10 }}
              />
              <Text style={styles.secondaryButtonText}>Login with Google</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.loginFooter}>
        <Text style={styles.prompt}>Don't have an account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate("Registration")}>
          <Text style={styles.signUpText}>Sign up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  loginAcc: {
    flex: 1,
    backgroundColor: "#ffffff",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  formContainer: {
    width: "100%",
    maxWidth: 390,
  },
  headerContainer: {
    marginBottom: 30,
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#000",
  },
  subtitle: {
    fontSize: 14,
    fontWeight: "400",
    color: "#666",
    textAlign: "center",
    marginTop: 5,
  },
  fieldsContainer: {
    gap: 24,
  },
  inputContainer: {
    gap: 16,
  },
  inputField: {
    width: "100%",
    height: 50,
    borderColor: "#ddd",
    borderWidth: 1,
    borderRadius: 8,
    paddingLeft: 15,
    fontSize: 16,
  },
  forgotPasswordText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#007AFF",
    alignSelf: "flex-end",
    marginTop: 5,
  },
  buttonContainer: {
    gap: 12,
    alignItems: "center",
  },
  button: {
    width: "100%",
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row", // This is correct
  },
  primaryButton: {
    backgroundColor: "#800000",
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  secondaryButton: {
    backgroundColor: "#F1F5F9",
  },
  secondaryButtonText: {
    marginLeft: 10,
    color: "#000",
    fontSize: 15,
    fontWeight: "500",
  },
  loginFooter: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
  },
  prompt: {
    fontSize: 14,
    color: "#666",
  },
  signUpText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#007AFF",
    marginLeft: 5,
  },
});

export default LoginAcc;
