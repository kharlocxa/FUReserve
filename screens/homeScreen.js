import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { auth } from "../util/firebaseConfig"; // Make sure auth is correctly imported
import { CircleUserRound, SquarePlus, CalendarDays } from "lucide-react-native"; // Your icons

export const HomePage = ({ navigation }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser); // Set the user state when the authentication state changes
    });
  
    return () => unsubscribe(); // Cleanup the subscription when the component unmounts
  }, []);  

  // If the user is logged in, show the home screen
  if (!user) {
    // If not logged in, show a message asking to log in
    return (
      <View style={styles.container}>
        <Text style={styles.greeting}>Please log in to continue.</Text>
        <TouchableOpacity onPress={() => navigation.navigate("LoginAcc")}>
          <Text style={styles.loginButton}>Go to Login</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // If the user is logged in, show the actual home page content
  return (
    <View style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <Text style={styles.logoText}>FUReserve</Text>
        <TouchableOpacity onPress={() => navigation.navigate("ProfileScreen")}>
          <CircleUserRound size={38} color="#000" style={styles.profileIcon} />
        </TouchableOpacity>
      </View>

      {/* Greeting */}
      <Text style={styles.greeting}>Hey, {user.displayName || "User"}!</Text>
      <Text style={styles.question}>What would you like{"\n"}to do today?</Text>

      {/* Main Buttons */}
      <View style={styles.mainButtonContainer}>
        <View style={styles.row}>
          <TouchableOpacity
            onPress={() => navigation.navigate("RoomList")}
            style={styles.redBox}
          >
            <Text style={styles.buttonText}>Create a new{"\n"}reservation</Text>
            <SquarePlus size={24} color="#fff" style={styles.iconSmall} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate("ReservedCalendar")}
            style={styles.grayBox}
          >
            <Text style={styles.buttonTextBlack}>View My{"\n"}Calendar</Text>
            <CalendarDays size={24} color="#000" style={styles.iconSmall} />
          </TouchableOpacity>
        </View>

        {/* Small Buttons */}
        <TouchableOpacity
          onPress={() => navigation.navigate("RecentReservationsScreen")}
          style={styles.smallBox}
        >
          <Text style={styles.smallText}>Recent Reservation</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate("BookmarksScreen")}
          style={styles.smallBox}
        >
          <Text style={styles.smallText}>My Bookmark</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.smallBox}
          onPress={async () => {
            try {
              await auth.signOut();
              navigation.navigate("LoginAcc"); // Redirect to Login page after logging out
            } catch (error) {
              console.error("Logout failed:", error.message);
            }
          }}
        >
          <Text style={styles.smallText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    flex: 1,
    alignItems: "center",
    paddingTop: 60,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "90%",
    alignItems: "center",
    marginBottom: 30,
  },
  logoText: {
    fontSize: 28,
    fontWeight: "400",
  },
  profileIcon: {
    width: 28,
    height: 28,
  },
  greeting: {
    fontSize: 28,
    fontStyle: "italic",
    fontWeight: "200",
    marginTop: 10,
    textAlign: "center",
  },
  question: {
    fontSize: 26,
    fontWeight: "600",
    textAlign: "center",
    marginTop: 20,
  },
  mainButtonContainer: {
    marginTop: 30,
    width: "90%",
    alignItems: "center",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 20,
  },
  redBox: {
    backgroundColor: "#810b0d",
    width: "48%",
    height: 130,
    padding: 10,
    justifyContent: "space-between",
    borderRadius: 10,
  },
  grayBox: {
    backgroundColor: "#d9d9d9",
    width: "48%",
    height: 130,
    padding: 10,
    justifyContent: "space-between",
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
  },
  buttonTextBlack: {
    color: "#000",
    fontSize: 16,
    fontWeight: "500",
  },
  iconSmall: {
    width: 20,
    height: 20,
    alignSelf: "flex-end",
  },
  smallBox: {
    backgroundColor: "#d9d9d9",
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 8,
    width: "100%",
    alignItems: "center",
    marginTop: 10,
  },
  smallText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#000",
    textAlign: "center",
  },
  loginButton: {
    color: "#007AFF",
    fontSize: 16,
    textAlign: "center",
    marginTop: 20,
  },
});

export default HomePage;
