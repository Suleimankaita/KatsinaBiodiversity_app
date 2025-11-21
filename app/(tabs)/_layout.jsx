import { Tabs } from 'expo-router';
import React,{useEffect} from 'react';
import { Platform ,Image,AppState} from 'react-native';
import { HapticTab } from '@/components/HapticTab';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Drawer } from 'expo-router/drawer';
import { IconSymbol } from '@/components/ui/IconSymbol';
import TabBarBackground from '@/components/ui/TabBarBackground';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import img from '../../assets/images/birds/1.jpeg'
import theames from '@/hooks/theame';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { setsecurity } from '@/component/Features/Funcslice';
import { useDispatch, useSelector } from 'react-redux';
import * as Auth from "expo-local-authentication"
import { get_role } from '@/component/Features/Funcslice';

function ProfileDrawer() {

    
  

  return (
     <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer>
        <Drawer.Screen
          name="index" // This is the name of the page and must match the url from root
          options={{
            drawerLabel: 'Home',
            title: 'overview',
          }}
        />
        <Drawer.Screen
          name="user/[id]" // This is the name of the page and must match the url from root
          options={{
            drawerLabel: 'User',
            title: 'overview',
          }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}

export default function TabLayout() {
  
  
  const Role=useSelector(get_role)
  
  const {colorsh,theame}=theames()

// useEffect(() => {
//       const isMounted = { current: true }; // track if component is mounted
//       const isAuthenticating = { current: false }; // prevent duplicate calls
  
//       const handleAppStateChange = async (nextAppState) => {
//         console.log("App state changed:", nextAppState);
  
//         if (nextAppState === "background") {
//           isAuthenticating.current = false;
//           console.log("App in foreground, checking auth...");
  
//           try {
//             const stored = await AsyncStorage.getItem("k-t");
//             if (stored) {
//               const parsed = JSON.parse(stored);
  
//               if (parsed?.security && isMounted.current) {
//                 console.log("Auth data found:", parsed);
//                 await Auth.authenticateAsync(); // ✅ safe call
//               }
//             }
//           } catch (err) {
//             if (isMounted.current) {
//               console.error("Auth error:", err.message);
//               alert(err.message);
//             }
//           } finally {
//             isAuthenticating.current = false;
//           }
//         }
//       };
  
//       const subscription = AppState.addEventListener("change", handleAppStateChange);
  
//       return () => {
//         isMounted.current = false;
//         subscription.remove();
//       };
//     }, []);

  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        headerTitleAlign: 'left',
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: Role==="Admin"?false:true,
        headerStyle:{backgroundColor:theame.background,},
        headerTintColor:theame.text,
        headerRight:()=><Image source={img} style={{width:30,height:30,borderRadius:20,marginRight:10}} resizeMode='stretch' />,
        tabBarButton: HapticTab,
        tabBarBackground: TabBarBackground,
        tabBarStyle: Platform.select({
          ios: {
            position: 'absolute',
          },
          default: {},
        }),
      }}
    >
      {/* Wrap index tab inside drawer */}
      <Tabs.Screen
        name="index"
                redirect={Role==='Admin'}

        options={{
          // headerStyle:{color:'white'},
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="house.fill" color={color} />
          ),
        }}
      >
        {/* {() => <ProfileDrawer />} */}
      </Tabs.Screen>
    
      <Tabs.Screen
        name="Admin_dashbord"
        redirect={false}
        options={{
          // headerStyle:{color:'white'},
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="house.fill" color={color} />
          ),
        }}
      >
        {/* {() => <ProfileDrawer />} */}
      </Tabs.Screen>

      <Tabs.Screen
        name="Report"
                redirect={Role==='Admin'}

        options={{
          title: 'Report',
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="paperplane.fill" color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="Map"
                redirect={Role==='Admin'}

        options={{
          headerShown:false,
          title: 'Map species',
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="map" color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="Species"
                redirect={Role==='Admin'}

        options={{
          title: 'Species List',
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="bird" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="Me"
        redirect={Role==='Admin'}
        options={{
          title: 'Me',
          tabBarIcon: ({ color,focused }) => (
            <IconSymbol size={28} name={focused?"person.fill":"person"} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="Add_new_speacies"
    
        redirect={Role==='User'}
        options={{
          title: 'New Speacies',
          tabBarIcon: ({ color,focused }) => (
            <IconSymbol size={28} name={focused?"bird":"bird"} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="AllUser"
    
        redirect={Role==='User'}
        options={{
          title: 'All Users',
          tabBarIcon: ({ color,focused }) => (
            <IconSymbol size={28} name={focused?"person.2.fill":"person.2"} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="Speacies_management"
    
        redirect={Role==='User'}
        options={{
          title: 'Speacies management',
          tabBarIcon: ({ color,focused }) => (
            <IconSymbol size={28} name={focused?"person.2.fill":"person.2"} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="System"
    
        redirect={Role==='User'}
        options={{
          title: 'Settings',
          tabBarIcon: ({ color,focused }) => (
            <IconSymbol size={28} name={focused?"gear":"gear"} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
