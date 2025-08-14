import React from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, SafeAreaView, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons"; // or your icon lib of choice
import { ArrowLeft, CircleUserRound } from "lucide-react-native"; // Ensure you have this package installed
import BlueAVR1 from "../components/RoomImages/BlueAVR1.jpg"; // or use react-native's Image component
import GrayAVR1 from "../components/RoomImages/GrayAVR1.jpg"; // or use react-native's Image component
import YellowAVR1 from "../components/RoomImages/YellowAVR1.jpg"; // or use react-native's Image component
import MaroonAVR1 from "../components/RoomImages/MaroonAVR1.jpg"; // or use react-native's Image component

export const rooms = [
  { id: "1", name: "Blue AVR", photo: BlueAVR1 },
  { id: "2", name: "Yellow AVR", photo: YellowAVR1 },
  { id: "3", name: "Maroon AVR", photo: MaroonAVR1 },
  { id: "4", name: "Gray AVR", photo: GrayAVR1 },
  { id: "5", name: "Cisco Lab", photo: "https://source.unsplash.com/100x100/?computer-lab" },
  { id: "6", name: "CS Lab", photo: "https://source.unsplash.com/100x100/?tech-classroom" },
];

export const RoomList = ({ navigation }) => {
  const handleSelectRoom = (room) => {
    navigation.navigate("RoomDetails", { room });
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => handleSelectRoom(item)}>
      <View style={styles.cardRow}>
        <Image
          source={typeof item.photo === 'string' ? { uri: item.photo } : item.photo}
          style={styles.roomImage}
        />
        <Text style={styles.cardText}>{item.name}</Text>
      </View>
    </TouchableOpacity>
  );
  
  

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft size ={26} color="#000"/>
          {/* <Ionicons name="arrow-back" size={24} color="#000" /> */}
        </TouchableOpacity>
        <Text style={styles.headerTitle}>FUReserve</Text>
        {/* Placeholder for profile icon */}
        <TouchableOpacity onPress={() => navigation.navigate("ProfileScreen")}>
        <CircleUserRound size={26} color="#000"/>
        </TouchableOpacity>
      </View>

      <FlatList
        data={rooms}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#000000",
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "700",
  },
  list: {
    padding: 16,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 8,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  roomImage: {
    width: 80,   // ⬆️ Bigger image
    height: 80,
    borderRadius: 10,
    backgroundColor: '#ddd',
  },
  cardText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#000",
  },
  
  
});
