import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { db, auth } from '../util/firebaseConfig';
import { doc, updateDoc, setDoc, getDoc } from 'firebase/firestore';

function CompleteProfileScreen({ navigation }) {
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');
  const [contact, setContact] = useState('');
  const [email, setEmail] = useState(''); // State for email
  const [department, setDepartment] = useState('');

  const handleSaveProfile = async () => {
    // Validate the fields
    if (!fullName || !age || !contact || !department || !email) {
      Alert.alert("All fields are required", "Please complete all the fields.");
      return;
    }

    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert("Invalid Email", "Please enter a valid email address.");
      return;
    }
  
    try {
      const user = auth.currentUser;
      if (!user) return;
  
      const userDocRef = doc(db, "users", user.uid);
      const userDoc = await getDoc(userDocRef);
  
      // Check if the document exists
      if (!userDoc.exists()) {
        // If document doesn't exist, create it with initial data
        await setDoc(userDocRef, {
          fullName,
          age,
          contact,
          email,
          department,
          isProfileComplete: true, // Mark the profile as complete
        });
      } else {
        // If document exists, update it
        await updateDoc(userDocRef, {
          fullName,
          age,
          contact,
          email, // Update email in Firestore
          department,
          isProfileComplete: true, // Mark the profile as complete
        });
      }
  
      Alert.alert("Profile Saved!");
      navigation.replace("HomePage"); // Redirect to Home or another screen
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Complete Your Profile</Text>
      </View>

      <View style={styles.formContainer}>
        <TextInput
          placeholder="Full Name"
          style={styles.input}
          value={fullName}
          onChangeText={setFullName}
        />
        <TextInput
          placeholder="Age"
          style={styles.input}
          value={age}
          onChangeText={setAge}
          keyboardType="numeric"
        />
        <TextInput
          placeholder="Contact"
          style={styles.input}
          value={contact}
          onChangeText={setContact}
          keyboardType="phone-pad"
        />
        <TextInput
          placeholder="Email Address"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        <TextInput
          placeholder="Department"
          style={styles.input}
          value={department}
          onChangeText={setDepartment}
        />
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={handleSaveProfile}>
          <Text style={styles.buttonText}>Save and Continue</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    padding: 20,
    paddingTop: Platform.OS === "ios" ? 60 : 40,
  },
  header: {
    marginBottom: 20, // Reduced margin to bring the header closer to the input fields
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  headerTitle: {
    fontSize: 25,
    fontWeight: "bold",
  },
  formContainer: {
    flex: 1,
    justifyContent: 'flex-start', // Aligned input fields closer to the header
    marginTop: 20, // Added margin top to move inputs lower
  },
  input: {
    width: "100%",
    height: 47,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingLeft: 15,
    marginBottom: 15,
    fontSize: 15, // Input text size
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    padding: 20,
    borderTopWidth: 1,
    borderColor: '#eee',
  },
  button: {
    width: "100%",
    backgroundColor: "#800000",
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default CompleteProfileScreen;
