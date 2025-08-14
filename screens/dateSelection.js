import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Calendar } from 'react-native-calendars';
import DateTimePicker from '@react-native-community/datetimepicker';
import Icon from 'react-native-vector-icons/Ionicons';
import { rooms } from './roomList'; // Adjust the import path as necessary

export function SelectDateScreen({ navigation, route }) {
  const [selectedDate, setSelectedDate] = useState(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`; // 'yyyy-mm-dd'
  });

  const { selectedRoom } = route.params; // Get the selected room from navigation params

  const [timeIn, setTimeIn] = useState(new Date());
  const [timeOut, setTimeOut] = useState(new Date(new Date().getTime() + 60 * 60 * 1000));

  const [pickerMode, setPickerMode] = useState(null); // 'in' or 'out'

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleTimeChange = (event, selectedDate) => {
    if (Platform.OS === 'android') {
      setPickerMode(null); // Close the picker
    }

    if (selectedDate) {
      if (pickerMode === 'in') {
        setTimeIn(selectedDate);
      } else if (pickerMode === 'out') {
        if (selectedDate <= timeIn) {
          alert("Check-out time must be later than check-in time");
        } else {
          setTimeOut(selectedDate);
        }
      }
    }
  };

  const reservedDates = ["2025-05-09", "2025-05-10", "2025-05-15"]; // Example reserved dates
  const isReserved = (date) => reservedDates.includes(date.dateString);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Select Date</Text>
      </View>

      {/* Calendar */}
      <Calendar
        onDayPress={(day) => setSelectedDate(day.dateString)}
        markedDates={{
          [selectedDate]: {
            selected: true,
            selectedColor: '#b22222',
          },
        }}
        disabledDates={isReserved} // Disable reserved dates
        theme={{
          selectedDayBackgroundColor: '#b22222',
          todayTextColor: '#4CAF50',
          arrowColor: '#000',
        }}
        style={styles.calendar}
      />

      {/* Time Pickers */}
      <View style={styles.timeRow}>
        <TimeBox label="Time in" time={formatTime(timeIn)} onPress={() => setPickerMode('in')} />
        <Icon name="arrow-forward" size={20} color="#000" style={{ marginHorizontal: 10 }} />
        <TimeBox label="Time out" time={formatTime(timeOut)} onPress={() => setPickerMode('out')} />
      </View>

      {/* Native Time Picker (only one visible at a time) */}
      {pickerMode !== null && (
        <DateTimePicker
          value={pickerMode === 'in' ? timeIn : timeOut}
          mode="time"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleTimeChange}
        />
      )}

      {/* Continue Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate('ReserveeInformation', {
              selectedRoom: route.params.selectedRoom, // Pass the selected room data
              selectedDate,  // Ensure selectedDate is in 'yyyy-mm-dd' format
              timeIn: timeIn.toISOString(),
              timeOut: timeOut.toISOString(),
            })
          }
          style={styles.continueBtn}
        >
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function TimeBox({ label, time, onPress }) {
  return (
    <View style={{ alignItems: 'center' }}>
      <Text style={styles.timeLabel}>{label}</Text>
      <TouchableOpacity style={styles.timeBox} onPress={onPress}>
        <Text style={styles.timeText}>{time}</Text>
        <Icon name="time-outline" size={18} color="#555" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
    marginTop: Platform.OS === 'ios' ? 50 : 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  calendar: {
    borderBottomWidth: 1,
    borderColor: '#eee',
    marginBottom: 10,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
  timeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f1f1',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
    gap: 8,
  },
  timeText: {
    fontSize: 14,
    fontWeight: '500',
  },
  timeLabel: {
    marginBottom: 6,
    fontSize: 12,
    color: '#777',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    padding: 20,
    borderTopWidth: 1,
    borderColor: '#eee',
  },
  continueBtn: {
    backgroundColor: '#8B0000',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  continueText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
