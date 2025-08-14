import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Image } from "react-native";
import { ArrowLeft } from "lucide-react-native"; // Make sure you have lucide-react-native installed
import BlueAVR1 from "../components/RoomImages/BlueAVR1.jpg";
import GrayAVR1 from "../components/RoomImages/GrayAVR1.jpg";
import YellowAVR1 from "../components/RoomImages/YellowAVR1.jpg";
import MaroonAVR1 from "../components/RoomImages/MaroonAVR1.jpg";
import { rooms } from "./roomList"; // Adjust the import path as necessary

export const ConfirmationScreen = ({ navigation, route }) => {
  const { room, date, name, contactNumber, timeIn, timeOut } = route.params;

  const formattedTimeIn = timeIn
  ? new Date(timeIn).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
  : "N/A";

  const formattedTimeOut = timeOut
    ? new Date(timeOut).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      })
    : "N/A";


  if (!room) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <ArrowLeft size={24} color="#000" />
          </TouchableOpacity>
          <Text style={styles.headerText}>Confirmation</Text>
        </View>
        <View style={{ padding: 20 }}>
          <Text style={{ fontSize: 16 }}>No room data was provided.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const roomImages = {
    "Blue AVR": BlueAVR1,
    "Gray AVR": GrayAVR1,
    "Yellow AVR": YellowAVR1,
    "Maroon AVR": MaroonAVR1,
  };

  const roomImage = roomImages[room.name] || { uri: room.photo };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Confirmation</Text>
      </View>

      {/* Content */}
      <ScrollView contentContainerStyle={styles.content}>
        {/* Room Info */}
        <View style={[styles.card, styles.roomRow]}>
          <Image source={roomImage} style={styles.roomImage} resizeMode="contain" />
          <Text style={styles.roomText}>{room.name}</Text>
        </View>

        {/* Time Info */}
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.label}>Time in:</Text>
            <Text style={styles.value}>{formattedTimeIn}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Time out:</Text>
            <Text style={styles.value}>{formattedTimeOut}</Text>
          </View>
        </View>



        {/* User Info */}
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.label}>Name:</Text>
            <Text style={styles.value}>{name}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Contact Number:</Text>
            <Text style={styles.value}>{contactNumber}</Text>
          </View>
        </View>
      </ScrollView>

      <TouchableOpacity
        style={styles.confirmButton}
        onPress={() => {
          alert("Reservation Confirmed!");
          navigation.navigate("HomePage");
        }}
      >
        <Text style={styles.confirmButtonText}>Confirm Reservation</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    gap: 15,
  },
  headerText: {
    fontSize: 18,
    fontWeight: "500",
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 100,
    gap: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    borderWidth: 0.5,
    borderColor: "#eee",
  },
  roomText: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  label: {
    fontSize: 16,
    color: "#000",
  },
  value: {
    fontSize: 16,
    fontWeight: "600",
  },
  confirmButton: {
    backgroundColor: "#810b0d",
    paddingVertical: 14,
    borderRadius: 25,
    marginHorizontal: 20,
    marginBottom: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  confirmButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  roomImage: {
    width: "100%",
    height: 200, // Adjust height as needed
    borderRadius: 10,
    marginBottom: 10,
  },
});
