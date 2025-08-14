import React, { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, FlatList, Dimensions, Platform, SafeAreaView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import BlueAVR1 from "../components/RoomImages/BlueAVR1.jpg";
import BlueAVR2 from "../components/RoomImages/BlueAVR2.jpg";
import GrayAVR1 from "../components/RoomImages/GrayAVR1.jpg";
import GrayAVR2 from "../components/RoomImages/GrayAVR2.jpg";
import YellowAVR1 from "../components/RoomImages/YellowAVR1.jpg";
import YellowAVR2 from "../components/RoomImages/YellowAVR2.jpg";
import MaroonAVR1 from "../components/RoomImages/MaroonAVR1.jpg";
import MaroonAVR2 from "../components/RoomImages/MaroonAVR2.jpg";
import { rooms } from './roomList';
import { db } from '../util/firebaseConfig';
import { collection, addDoc, getDocs, query, where } from 'firebase/firestore'; 
import { auth } from '../util/firebaseConfig';  // Adjust the path if necessary

const screenWidth = Dimensions.get('window').width;

const roomGalleries = {
  "Blue AVR": [BlueAVR1, BlueAVR2],
  "Gray AVR": [GrayAVR1, GrayAVR2],
  "Yellow AVR": [YellowAVR1, YellowAVR2],
  "Maroon AVR": [MaroonAVR1, MaroonAVR2],
};

export function RoomDetail({ route, navigation }) {
  const { room } = route.params;
  const gallery = roomGalleries[room.name] || [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [isBookmarked, setIsBookmarked] = useState(false);

  // ✅ Check if bookmarked on mount
  useEffect(() => {
    const checkBookmarkStatus = async () => {
      try {
        const user = auth.currentUser;
        if (!user) return;

        const bookmarksRef = collection(db, 'bookmarks');
        const q = query(bookmarksRef, where("roomId", "==", room.id), where("userId", "==", user.uid));
        const snapshot = await getDocs(q);
        if (!snapshot.empty) {
          setIsBookmarked(true);
        }
      } catch (error) {
        console.error("Failed to fetch bookmark status:", error);
      }
    };

    checkBookmarkStatus();
  }, [room.id]);

  const handleScroll = (event) => {
    const slide = Math.ceil(event.nativeEvent.contentOffset.x / screenWidth);
    if (slide !== activeIndex) {
      setActiveIndex(slide);
    }
  };

  const handleBookmark = async () => {
    try {
      const user = auth.currentUser;
      if (!user) {
        console.warn("User not authenticated");
        return;
      }

      const bookmarksRef = collection(db, 'bookmarks');
      const q = query(bookmarksRef, where("roomId", "==", room.id), where("userId", "==", user.uid));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        await addDoc(bookmarksRef, {
          userId: user.uid,
          roomId: room.id,
          roomName: room.name || '',
          createdAt: new Date(),
        });
        setIsBookmarked(true);
      } else {
        setIsBookmarked(true);
        console.log("Already bookmarked.");
      }
    } catch (error) {
      console.error('Error bookmarking room: ', error);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={styles.imageContainer}>
        <FlatList
          data={gallery}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <Image source={item} style={styles.carouselImage} />
          )}
        />

        {/* Back Icon */}
        <TouchableOpacity
          style={styles.backIcon}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-left" size={20} color="#000" />
        </TouchableOpacity>

        {/* Bookmark Icon */}
        <TouchableOpacity
          style={styles.bookmarkIcon}
          onPress={handleBookmark}
        >
          <Icon
            name={isBookmarked ? "bookmark" : "bookmark-outline"}
            size={20}
            color={isBookmarked ? "#800000" : "#000"}
          />
        </TouchableOpacity>

        {/* Indicator Dots */}
        <View style={styles.indicatorContainer}>
          {gallery.map((_, index) => (
            <View
              key={index}
              style={[styles.indicatorDot, activeIndex === index && styles.activeDot]}
            />
          ))}
        </View>
      </View>

      <ScrollView>
        <View style={styles.content}>
          <Text style={styles.title}>{room?.name || 'Room Name'}</Text>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Description</Text>
          </View>
          <Text style={styles.descriptionText}>
            The {room?.name || 'AVR'} is a compact auditorium-style room featuring rows of modern seats, ideal for seminars, film viewings, and lectures. With dimmable overhead lighting and a cozy atmosphere, it’s designed for focused group engagement.
          </Text>
          <Text style={styles.inclusionsHeader}>Inclusions:</Text>
          <Text style={styles.inclusionsText}>
            - TV{'\n'}
            - Whiteboard and markers{'\n'}
            - Audio system{'\n'}
            - Wi-Fi access{'\n'}
            - Air conditioning{'\n'}
          </Text>
        </View>
      </ScrollView>

      <View style={styles.reserveContainer}>
        <TouchableOpacity
          onPress={() => navigation.navigate('SelectDateScreen', { selectedRoom: room })}
          style={styles.reserveButton}
        >
          <Text style={styles.reserveText}>Reserve Now</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  imageContainer: {
    position: 'relative',
    backgroundColor: '#000',
  },
  carouselImage: {
    width: screenWidth,
    height: 240,
    resizeMode: 'cover',
  },
  backIcon: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 20 : 30,
    left: 16,
    backgroundColor: '#ffffffcc',
    borderRadius: 25,
    padding: 10,
    zIndex: 10,
  },
  bookmarkIcon: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 20 : 30,
    right: 16,
    backgroundColor: '#ffffffcc',
    borderRadius: 25,
    padding: 10,
    zIndex: 10,
  },
  indicatorContainer: {
    position: 'absolute',
    bottom: 10,
    alignSelf: 'center',
    flexDirection: 'row',
  },
  indicatorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
    margin: 4,
  },
  activeDot: {
    backgroundColor: '#800000',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 120,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  descriptionText: {
    color: '#333',
    fontSize: 14,
    lineHeight: 22,
  },
  inclusionsHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 25,
  },
  inclusionsText: {
    color: '#333',
    fontSize: 14,
    lineHeight: 22,
    marginTop: 8,
  },
  reserveContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    padding: 20,
    borderTopWidth: 1,
    borderColor: '#eee',
  },
  reserveButton: {
    backgroundColor: '#800000',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  reserveText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
