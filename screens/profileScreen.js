import React, { useEffect, useState } from 'react';
import { View, SafeAreaView, StyleSheet } from 'react-native';
import { Avatar, Title, Caption, Text, TouchableRipple, Appbar } from 'react-native-paper';
import { MapPin, Phone, Mail, Bookmark, CreditCard, Settings, LogOut, UserCheck, ArrowLeft } from 'lucide-react-native';
import { auth, db } from "../util/firebaseConfig";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

export const ProfileScreen = ({ navigation }) => {
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const userRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(userRef);
        if (docSnap.exists()) {
          setUserData(docSnap.data());
        }
      }
    });
    return unsubscribe;
  }, []);

  if (!userData) {
    return (
      <View style={styles.container}>
        <Text style={{ textAlign: "center", marginTop: 20 }}>Loading profile...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.Action icon={() => <ArrowLeft color="#000" size={24} />} onPress={() => navigation.goBack()} />
        <Appbar.Content title="Profile" />
      </Appbar.Header>

      <SafeAreaView style={styles.container}>
        <View style={styles.userInfoSection}>
          <View style={{ flexDirection: 'row', marginTop: 15 }}>
            <Avatar.Image 
              source={{ uri: 'https://www.vecteezy.com/vector-art/20765399-default-profile-account-unknown-icon-black-silhouette' }}
              size={80} 
            />
            <View style={{ marginLeft: 20 }}> 
              <Title style={[styles.title, { marginTop: 15, marginBottom: 5 }]}>{userData.fullName}</Title>
            </View>
          </View>
        </View>

        <View style={styles.userInfoSection}>
          <View style={styles.row}>
            <Phone color="#777777" size={20} />
            <Text style={{ color: "#777777", marginLeft: 20 }}>{userData.contact || "N/A"}</Text>
          </View>
          <View style={styles.row}>
            <Mail color="#777777" size={20} />
            <Text style={{ color: "#777777", marginLeft: 20 }}>{userData.email || "N/A"}</Text>
          </View>
        </View>

        <View style={styles.menuWrapper}>
          <TouchableRipple onPress={() => navigation.navigate("BookmarksScreen")}>
            <View style={styles.menuItem}>
              <Bookmark color="#800000" size={25} />
              <Text style={styles.menuItemText}>My Bookmarks</Text>
            </View>
          </TouchableRipple>
          <TouchableRipple onPress={() => {}}>
            <View style={styles.menuItem}>
              <CreditCard color="#800000" size={25} />
              <Text style={styles.menuItemText}>Support</Text>
            </View>
          </TouchableRipple>
          <TouchableRipple onPress={() => {}}>
            <View style={styles.menuItem}>
              <UserCheck color="#800000" size={25} />
              <Text style={styles.menuItemText}>Settings</Text>
            </View>
          </TouchableRipple>
          <TouchableRipple onPress={() => navigation.navigate("LoginAcc")}>
            <View style={styles.menuItem}>
              <LogOut color="#800000" size={25} />
              <Text style={styles.menuItemText}>Logout</Text>
            </View>
          </TouchableRipple>
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  userInfoSection: {
    paddingHorizontal: 30,
    marginBottom: 25,
    marginTop: 20,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
  },
  caption: {
    fontSize: 14,
    lineHeight: 14,
    fontWeight: '500',
  },
  row: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  menuWrapper: {
    marginTop: 10,
  },
  menuItem: {
    flexDirection: 'row',
    paddingVertical: 15,
    paddingHorizontal: 30,
  },
  menuItemText: {
    color: '#777777',
    marginLeft: 20,
    fontWeight: '600',
    fontSize: 16,
    lineHeight: 26,
  },
});
