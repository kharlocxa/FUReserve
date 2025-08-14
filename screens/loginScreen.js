import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { auth } from "../util/firebaseConfig";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useGoogleSignIn } from "../util/googleSignIn";

const LogInScreen = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [request, promptAsync] = useGoogleSignIn();

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigation.navigate("HomePage");
    } catch (err) {
      console.error("Login error:", err.message);
      setError("Invalid email or password.");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={styles.title}>Login to your account</Text>
        <Text style={styles.subtitle}>Welcome back! Please enter your details.</Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, styles.loginButton]}
          onPress={()=> navigation.navigate("LoginAcc")}
        >
          <Text style={styles.loginButtonText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.secondaryButton]}
          onPress={() => promptAsync()}
          disabled={!request}
        >
          <Image
            source={require("../components/logo/images/google-logo.png")}
            style={{ width: 25, height: 25, marginRight: 10 }}
          />
          <Text style={styles.secondaryButtonText}>Login with Google</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={() => navigation.navigate("Registration")}>
        <Text style={styles.signUpText}>Sign up</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff",
    paddingHorizontal: 20,
  },
  textContainer: {
    alignItems: "center",
    marginBottom: 80,
    marginTop: 100,
  },
  title: {
    fontSize: 25,
    fontWeight: "700",
    color: "#000",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "400",
    color: "#666",
    textAlign: "center",
    marginTop: 4,
    marginBottom: 150,
  },
  fieldsContainer: {
    gap: 16,
    width: "100%",
  },
  textInput: {
    width: "85%",
    paddingVertical: 12,
    borderRadius: 6,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#ccc",
    paddingLeft: 10,
  },
  forgotPasswordText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#007AFF",
    alignSelf: "flex-end",
    marginTop: 5,
  },
  buttonContainer: {
    width: "100%",
    alignItems: "center",
    gap: 12,
    marginTop: 160,
  },
  button: {
    width: "85%",
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: "center",
  },
  loginButton: {
    backgroundColor: "#800000",
  },
  loginButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  secondaryButton: {
    flexDirection: "row",
    backgroundColor: "#F1F5F9",
    paddingVertical: 12,
    borderRadius: 6,
    gap: 10,
    justifyContent: "center",
    alignItems: "center",
    width: "85%",
  },
  secondaryButtonText: {
    fontSize: 15,
    fontWeight: "500",
    color: "#000",
  },
  signUpText: {
    fontSize: 15,
    fontWeight: "500",
    color: "#007AFF",
    marginTop: 20,
    textAlign: "center",
  },
});

export default LogInScreen;
