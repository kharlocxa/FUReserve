import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, SafeAreaView, Image } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { rooms } from './roomList';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../util/firebaseConfig';
import { getAuth } from 'firebase/auth';

export const BookmarksScreen = ({ navigation }) => {
  const [bookmarked, setBookmarked] = useState([]);

  useEffect(() => {
    const fetchBookmarks = async () => {
      try {
        const auth = getAuth();
        const user = auth.currentUser;
        if (!user) return;
    
        console.log('Fetching bookmarks for user:', user.uid); // Debug log
    
        const q = query(
          collection(db, "bookmarks"),
          where("userId", "==", user.uid)
        );
    
        const querySnapshot = await getDocs(q);
        console.log('Bookmarks snapshot:', querySnapshot.docs); // Debug log
    
        const bookmarkedIds = querySnapshot.docs.map(doc => {
          console.log('Bookmark document data:', doc.data()); // Debug log
          return doc.data().roomId; // Retrieve roomId
        });
    
        console.log('Bookmarked room IDs:', bookmarkedIds); // Debug log
    
        // Now filter rooms based on roomIds
        const filtered = rooms.filter((room) => bookmarkedIds.includes(room.id));
        console.log('Filtered bookmarked rooms:', filtered); // Debug log
    
        setBookmarked(filtered);
      } catch (error) {
        console.error("Error fetching bookmarks:", error);
      }
    };    
  
    fetchBookmarks();
  }, []);
  

  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => navigation.navigate('RoomDetails', { room: item })}>
      <View style={styles.card}>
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
          <ArrowLeft size={26} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Bookmarks</Text>
        <View style={{ width: 26 }} />
      </View>

      {bookmarked.length === 0 ? (
        <Text style={styles.emptyText}>You haven’t bookmarked any rooms yet.</Text>
      ) : (
        <FlatList
          data={bookmarked}
          keyExtractor={(item) => item.id}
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
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  roomImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 16,
    backgroundColor: '#ddd',
  },
  cardText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 100,
    fontSize: 16,
    color: '#666',
  },
});
