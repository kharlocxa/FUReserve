import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Platform } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { rooms } from "./roomList"; // Adjust the import path as necessary
import { db } from "../util/firebaseConfig";
import { collection, addDoc } from "firebase/firestore";
import { getAuth } from "firebase/auth";


export const ReserveeInformation = ({ navigation, route }) => {
  // States for capturing user input
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dob, setDob] = useState("");
  const [email, setEmail] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const { selectedDate, timeIn, timeOut, rooms, selectedRoom } = route.params;
  const parsedTimeIn = new Date(timeIn);
  const parsedTimeOut = new Date(timeOut);


  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Name of Reservation</Text>
      </View>

      {/* Input Fields */}
      <TextInput
        style={styles.input}
        placeholder="First Name"
        placeholderTextColor="#999"
        value={firstName}
        onChangeText={setFirstName}
      />
      <TextInput
        style={styles.input}
        placeholder="Last Name"
        placeholderTextColor="#999"
        value={lastName}
        onChangeText={setLastName}
      />
      <TextInput
        style={styles.input}
        placeholder="Date of Birth"
        placeholderTextColor="#999"
        value={dob}
        onChangeText={setDob}
      />
      <TextInput
        style={styles.input}
        placeholder="Email Address"
        keyboardType="email-address"
        placeholderTextColor="#999"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Contact Number"
        keyboardType="phone-pad"
        placeholderTextColor="#999"
        value={contactNumber}
        onChangeText={setContactNumber}
      />

      {/* Continue Button */}
      <View style={styles.buttonContainer}>
      <TouchableOpacity
          onPress={async () => {
            try {
              const auth = getAuth();         // 👈 Import this from firebase/auth
              const user = auth.currentUser;

              if (!user) {
                alert("You must be signed in to make a reservation.");
                return;
              }

              // Save the reservation to Firestore, including userId
              await addDoc(collection(db, "reservations"), {
                userId: user.uid,  // 👈 This is what your Firestore rule checks
                firstName,
                lastName,
                dob,
                email,
                contactNumber,
                room: {
                  id: selectedRoom.id,
                  name: selectedRoom.name
                },
                date: selectedDate,
                timeIn: parsedTimeIn.toISOString(),
                timeOut: parsedTimeOut.toISOString(),
                createdAt: new Date().toISOString()
              });

              // Navigate to summary screen
              navigation.navigate("SummaryInfo", {
                room: selectedRoom,
                date: selectedDate,
                name: `${firstName} ${lastName}`,
                contactNumber,
                timeIn: parsedTimeIn.toISOString(),
                timeOut: parsedTimeOut.toISOString(),
              });
            } catch (error) {
              console.error("Error adding document: ", error);
            }
          }}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// Styling
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    padding: 20,
    paddingTop: Platform.OS === "ios" ? 60 : 40,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
    gap: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  input: {
    width: "100%",
    height: 50,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingLeft: 15,
    marginBottom: 15,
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
