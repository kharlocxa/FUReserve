import React, { useState, useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "./util/firebaseConfig"; // Ensure db is imported from firebaseConfig
import { doc, getDoc } from "firebase/firestore"; // Import Firestore methods

// Screens
import SplashScreen from "./screens/splashScreen";
import LogInScreen from "./screens/loginScreen"; 
import { LoginAcc } from "./screens/loginAcc";
import { Registration } from "./screens/registration";
import { HomePage } from "./screens/homeScreen";
import { RoomList } from "./screens/roomList";
import { RoomDetail } from "./screens/roomDetails";
import { SelectDateScreen } from "./screens/dateSelection";
import { ReserveeInformation } from "./screens/reserveInfo";
import { ConfirmationScreen } from "./screens/summaryInfo";
import { ProfileScreen } from "./screens/profileScreen";
import { ReservedCalendar } from "./screens/viewCalendar";
import { BookmarksScreen } from "./screens/myBookmarks";
import { RecentReservationsScreen } from "./screens/recentReservation";
import CompleteProfileScreen  from "./screens/userInfo"; 

const Stack = createNativeStackNavigator();

const App = () => {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);
  const [isProfileComplete, setIsProfileComplete] = useState(false); // Define this state

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        // Check if profile is complete
        try {
          const userDocRef = doc(db, "users", user.uid);
          const userDoc = await getDoc(userDocRef);
          const data = userDoc.data();
          if (data && data.fullName && data.age && data.contact && data.department) {
            setIsProfileComplete(true);
          } else {
            setIsProfileComplete(false);
          }
        } catch (error) {
          console.error("Error checking user profile:", error);
        }
      }
      if (initializing) setInitializing(false);
    });
    return unsubscribe;
  }, [initializing]); // Fix the dependency array

  if (initializing) return <SplashScreen />; // Show splash screen while initializing

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* Screens for when the user is authenticated */}
        {user ? (
          <>
            {!isProfileComplete ? (
              <Stack.Screen name="CompleteProfileScreen" component={CompleteProfileScreen} />
            ) : (
              <>
                <Stack.Screen name="HomePage" component={HomePage} />
                <Stack.Screen name="RoomList" component={RoomList} />
                <Stack.Screen name="RoomDetails" component={RoomDetail} />
                <Stack.Screen name="ReserveeInformation" component={ReserveeInformation} />
                <Stack.Screen name="SelectDateScreen" component={SelectDateScreen} />
                <Stack.Screen name="SummaryInfo" component={ConfirmationScreen} />
                <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
                <Stack.Screen name="ReservedCalendar" component={ReservedCalendar} />
                <Stack.Screen name="BookmarksScreen" component={BookmarksScreen} />
                <Stack.Screen name="RecentReservationsScreen" component={RecentReservationsScreen} />
              </>
            )}
          </>
        ) : (
          <>
            <Stack.Screen name="LogInScreen" component={LogInScreen} />
            <Stack.Screen name="LoginAcc" component={LoginAcc} />
            <Stack.Screen name="Registration" component={Registration} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
