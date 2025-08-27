// Import navigation
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Image, StatusBar } from "react-native"


// Import other screen
import HomeScreen from "./views/Home";
import HistoryScreen from "./views/History";
import LanguageScreen from "./views/Language";

// Import static assets
import HomeIcon from "./assets/icon1.png";
import HistoryIcon from "./assets/icon2.png";
import SelHomeIcon from "./assets/icon1Sel.png"
import SelHistoryIcon from "./assets/icon2Sel.png"


//import store
import store from "./redux/store"
import { Provider } from "react-redux";




// Create a tab navigator
const Tab = createBottomTabNavigator();
const topTab = createMaterialTopTabNavigator();

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <NavigationContainer>
          <Tab.Navigator screenOptions={({ route }) => ({
            // Icon
            tabBarIcon: ({ focused }) => {
              let iconSource;

              if (route.name === "Home") {
                iconSource = focused ? SelHomeIcon : HomeIcon;
              } else if (route.name === "History") {
                iconSource = focused ? SelHistoryIcon : HistoryIcon;
              }

              return <Image style={{ width: 30, height: 30 }} source={iconSource} />
            },
            // Bottom tab font
            tabBarActiveTintColor: "#1c1b21",
            tabBarInactiveTintColor: "#bfbfbf",
            tabBarLabelStyle: {
              fontSize: 12,
              fontWeight: "900"
            },
            // Header style
            headerStyle: {
              backgroundColor: "#4b3c96",
            },
            headerTintColor: "#fff"
          })}>
            <Tab.Screen name="Home">
              {() => (
                <topTab.Navigator>
                  <topTab.Screen name="Translate" component={HomeScreen} />
                  <topTab.Screen name="Language" component={LanguageScreen} />
                </topTab.Navigator>
              )}
            </Tab.Screen>
            <Tab.Screen name="History" component={HistoryScreen}></Tab.Screen>
          </Tab.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </Provider>

  )
}

