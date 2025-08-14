import React from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity, Image
} from 'react-native';

const reservations = [
  {
    id: '1',
    name: 'Blue AVR',
    location: 'Room A101',
    status: 'Completed',
    image: require('../components/RoomImages/BlueAVR1.jpg'),
  },
  {
    id: '2',
    name: 'Gray AVR',
    location: 'Room B203',
    status: 'Completed',
    image: require('../components/RoomImages/GrayAVR2.jpg'),
  },
  {
    id: '3',
    name: 'Maroon AVR',
    location: 'Room C304',
    status: 'Completed',
    image: require('../components/RoomImages/MaroonAVR1.jpg'),
  },
];

export default function RecentReservationsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Recent Reservations</Text>

      <FlatList
        data={reservations}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.row}>
              <Image source={item.image} style={styles.image} />
              <View style={styles.cardContent}>
                <Text style={styles.roomName}>{item.name}</Text>
                <Text style={styles.location}>{item.location}</Text>
                <View style={styles.statusLabel}>
                  <Text style={styles.statusLabelText}>{item.status}</Text>
                </View>
              </View>
            </View>

            <View style={styles.successBanner}>
              <Text style={styles.successText}>✅ Yeay, you have completed it!</Text>
            </View>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 120 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 60,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 10,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginRight: 16,
  },
  cardContent: {
    flex: 1,
    justifyContent: 'center',
  },
  roomName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  location: {
    fontSize: 14,
    color: '#777',
    marginBottom: 4,
  },
  statusLabel: {
    alignSelf: 'flex-start',
    backgroundColor: '#D4EDDA',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusLabelText: {
    color: '#2E7D32',
    fontSize: 12,
    fontWeight: 'bold',
  },
  successBanner: {
    marginTop: 10,
    backgroundColor: '#D4EDDA',
    padding: 10,
    borderRadius: 12,
  },
  successText: {
    color: '#2E7D32',
    fontSize: 13,
  },
});
