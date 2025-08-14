import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform, FlatList } from 'react-native';
import CalendarPicker from 'react-native-calendar-picker';
import Icon from 'react-native-vector-icons/Ionicons';
import { db, auth } from '../util/firebaseConfig'; // import your Firebase configuration
import { collection, query, where, getDocs } from 'firebase/firestore'; // Firestore query functions
import { format } from 'date-fns'; // For formatting dates

export const ReservedCalendar = ({ navigation }) => {
  const [reservations, setReservations] = useState([]);
  const [reservedDates, setReservedDates] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null); // State to track the selected date
  const [filteredReservations, setFilteredReservations] = useState([]); // State to store filtered reservations for the selected date

  
  
  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const user = auth.currentUser;
        if (!user) return; // If user is not logged in, exit

        const reservationsRef = collection(db, 'reservations');
        const q = query(reservationsRef, where('userId', '==', user.uid));
        const querySnapshot = await getDocs(q);

        const res = [];
        querySnapshot.forEach((doc) => {
          const data = doc.data();
          const reservedDate = data.date; // Using 'date' field (e.g., '2025-05-09')

          res.push({
            ...data,
            date: reservedDate, // Store the reservation date
          });
        });

        setReservations(res); // Store all reserved dates
      } catch (error) {
        console.error("Error fetching reservations: ", error);
      }
    };

    fetchReservations();
  }, []); // Fetch on component mount

  useEffect(() => {
    // Update reservedDates based on fetched reservations
    const dates = reservations.map((res) => res.date);
    setReservedDates(dates);
  }, [reservations]);

  // Disable dates that are in the reservedDates array
  const disableReservedDates = (date) => {
    return reservedDates.includes(date.toDateString());
  };

  // Mark dates that are reserved
  const markReservedDates = (date) => {
    return reservedDates.includes(date.toDateString())
      ? { selected: true, selectedColor: '#ff6b6b', selectedTextColor: '#fff' }
      : {};
  };

  // Handle date selection
  const handleDateSelect = (date) => {
    const formattedDate = format(date, 'yyyy-MM-dd'); // Format selected date to 'YYYY-MM-DD'
    setSelectedDate(formattedDate);

    // Filter reservations for the selected date using the actual 'date' field
    const filtered = reservations.filter((res) => res.date === formattedDate); // Compare 'date' and selectedDate
    setFilteredReservations(filtered);
  };

  // Render each reservation in the list
  const renderReservationItem = ({ item }) => {
    const formattedDate = format(new Date(item.date), 'MMM dd, yyyy');
    return (
      <View style={styles.card}>
        <Text style={styles.cardText}>{item.room.name || "No room name"}</Text>
        <Text style={styles.subText}>Reserved on: {formattedDate}</Text>
        <Text style={styles.subText}>Time-in: {format(new Date(item.timeIn), 'hh:mm a') || "N/A"}</Text>
        <Text style={styles.subText}>Time-out: {format(new Date(item.timeOut), 'hh:mm a') || "N/A"}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Top Bar */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Home</Text>
      </View>

      {/* Calendar */}
      <CalendarPicker
        disabledDates={disableReservedDates}
        selectedDayColor="#ff6b6b"
        selectedDayTextColor="#fff"
        onDateChange={handleDateSelect} // Handle date selection
        dayLabelsWrapper={{ borderBottomWidth: 0 }}
        customDatesStyles={reservedDates.map((date) => ({
          date: new Date(date),
          style: { backgroundColor: '#ff6b6b', borderRadius: 50 },
          textStyle: { color: 'white' },
        }))}
      />

      {/* Display reserved rooms for the selected date */}
      {selectedDate && filteredReservations.length === 0 ? (
        <Text style={styles.emptyText}>No reservations for this date.</Text>
      ) : (
        <FlatList
          data={filteredReservations}
          keyExtractor={(item, index) => item.id || index.toString()}
          renderItem={renderReservationItem}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16, flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    gap: 12,
    marginTop: Platform.OS === 'ios' ? 50 : 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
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
  list: {
    padding: 16,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 100,
    fontSize: 16,
    color: '#888',
  },
});
