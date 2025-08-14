import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  Image,
} from "react-native";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../util/firebaseConfig";
import { db } from "../util/firebaseConfig";  // Import Firestore instance
import { doc, setDoc } from "firebase/firestore";

export const Registration = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    if (!email || !password) {
      Alert.alert("Missing fields", "Please enter email and password.");
      return;
    }
  
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
  
      // Create a document in Firestore with the user's email and set 'isProfileComplete' to false
      await setDoc(doc(db, "users", user.uid), {
        email: user.email,
        isProfileComplete: false,  // Set to false initially
      });
  
      // Navigate to CompleteProfileScreen with uid and email
      navigation.navigate("CompleteProfileScreen", {
        uid: user.uid,
        email: user.email,
      });
  
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        Alert.alert("Error", "That email address is already in use!");
      } else if (error.code === "auth/invalid-email") {
        Alert.alert("Error", "That email address is invalid!");
      } else {
        Alert.alert("Error", error.message);
      }
    }
  };

  return (
    <View style={styles.registration}>
      <View style={styles.formContainer}>
        <View style={styles.headerContainer}>
          <Text style={styles.title}>Create an account</Text>
          <Text style={styles.subtitle}>
            Join us and explore new possibilities!
          </Text>
        </View>

        <View style={styles.fieldsContainer}>
          <View style={styles.inputContainer}>
            <TextInput
              style={[styles.textInput, styles.inputField]}
              placeholder="Email"
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
              placeholderTextColor="#999"
            />
            <TextInput
              style={[styles.textInput, styles.inputField]}
              placeholder="Password"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              placeholderTextColor="#999"
            />
            <TouchableOpacity>
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.primaryButton]}
              onPress={handleRegister}
            >
              <Text style={styles.primaryButtonText}>Create account</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.button, styles.secondaryButton]}>
              <Image
                source={require("../components/logo/images/google-logo.png")}
                style={{ width: 25, height: 25, marginRight: 10 }}
              />
              <Text style={styles.secondaryButtonText}>Sign up with Google</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.agreementText}>
          <Text style={styles.textWrapper}>I agree to the </Text>
          <Text style={styles.linkText}>Privacy Policy </Text>
          <Text style={styles.textWrapper}>and </Text>
          <Text style={styles.linkText}>Terms of Service</Text>
        </View>

        <View style={styles.loginFooter}>
          <Text style={styles.prompt}>Already have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate("LoginAcc")}>
            <Text style={styles.signUpText}> Log in</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  registration: {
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
  textInput: {
    backgroundColor: "#fff",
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
    flexDirection: "row",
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
  agreementText: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginTop: 10,
  },
  textWrapper: {
    color: "#555",
    fontSize: 12,
  },
  linkText: {
    color: "#007AFF",
    fontSize: 12,
    fontWeight: "500",
  },
  loginFooter: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    justifyContent: "center",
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

export default Registration;
