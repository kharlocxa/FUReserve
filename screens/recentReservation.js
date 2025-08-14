import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, SafeAreaView, Image } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { db, auth } from '../util/firebaseConfig'; // import your Firebase configuration
import { collection, query, where, getDocs } from 'firebase/firestore'; // Firebase query functions
import { rooms } from './roomList'; // make sure rooms have an `image` property
import { format } from 'date-fns';

//room images
import BlueAVR1 from "../components/RoomImages/BlueAVR1.jpg";
import GrayAVR1 from "../components/RoomImages/GrayAVR1.jpg";
import YellowAVR1 from "../components/RoomImages/YellowAVR1.jpg";
import MaroonAVR1 from "../components/RoomImages/MaroonAVR1.jpg";

export const RecentReservationsScreen = ({ navigation }) => {
  const [recentReservations, setRecentReservations] = useState([]);

    const roomImages = {
      "Blue AVR": BlueAVR1,
      "Gray AVR": GrayAVR1,
      "Yellow AVR": YellowAVR1,
      "Maroon AVR": MaroonAVR1,
    };

  useEffect(() => { 
    const fetchRecentReservations = async () => {
      try {
        const user = auth.currentUser;
        if (!user) return;
    
        const reservationsRef = collection(db, 'reservations');
        const q = query(reservationsRef, where('userId', '==', user.uid));
        const querySnapshot = await getDocs(q);
    
        const fetchedReservations = [];
        querySnapshot.forEach((doc) => {
          const data = doc.data();
          const room = data.room;
          
          // Convert and format dates for reservedOn, timeIn, and timeOut
          const reservedOn = new Date(data.date);
          const formattedReservedOn = format(reservedOn, 'MMM dd, yyyy'); // Example: May 07, 2025
    
          const timeIn = new Date(data.timeIn);
          const formattedTimeIn = format(timeIn, 'hh:mm a'); // Example: 02:30 AM
    
          const timeOut = new Date(data.timeOut);
          const formattedTimeOut = format(timeOut, 'hh:mm a'); // Example: 03:45 AM

          const roomImage = roomImages[room.name] || { uri: room.photo };
    
          fetchedReservations.push({
            roomId: room.id,
            roomName: room.name,
            reservedOn: formattedReservedOn,
            timeIn: formattedTimeIn,
            timeOut: formattedTimeOut,
            photo: roomImage,
          });
        });
    
        setRecentReservations(fetchedReservations);
    
      } catch (error) {
        console.error("Error fetching reservations: ", error);
      }
    };    

    fetchRecentReservations();
  }, []);

  const renderItem = ({ item }) => {
    // Ensure that item has the required data before rendering
    const roomImage = item.photo ? item.photo : null; // Check if photo exists
  
    return (
      <View style={styles.card}>
        {roomImage ? (
          <Image source={roomImage} style={styles.roomImage} />
        ) : (
          <View style={styles.roomImagePlaceholder} /> // Fallback for missing images
        )}
        <View style={styles.textContainer}>
          <Text style={styles.cardText}>{item.roomName || "No room name"}</Text>
          <Text style={styles.subText}>Reserved on: {item.reservedOn || "N/A"}</Text>
          <Text style={styles.subText}>Time-in: {item.timeIn || "N/A"}</Text>
          <Text style={styles.subText}>Time-out: {item.timeOut || "N/A"}</Text>
        </View>
      </View>
    );
  };
  

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft size={26} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Recent Reservations</Text>
        <View style={{ width: 26 }} />
      </View>

      {recentReservations.length === 0 ? (
        <Text style={styles.emptyText}>You haven’t reserved any rooms yet.</Text>
      ) : (
        <FlatList
          data={recentReservations}
          keyExtractor={(item, index) => item.id ? item.id.toString() : `room-${item.roomId}-${index}`} // Ensure a unique key using roomId and index
          renderItem={renderItem}
          contentContainerStyle={styles.list}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#000000',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  list: {
    padding: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    flexDirection: 'row',
    padding: 16,
    marginBottom: 20,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  roomImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 16,
  },
  roomImagePlaceholder: {
    width: 80,
    height: 80,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  cardText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
  },
  subText: {
    marginTop: 6,
    fontSize: 14,
    color: '#555',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 100,
    fontSize: 16,
    color: '#888',
  },
});
