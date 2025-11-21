import { Colors } from '@/constants/Colors';
import { useLocalSearchParams } from 'expo-router';
import Stack from "./Stack/Stack"
import { Drawer } from 'expo-router/drawer';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { Image, Platform, useColorScheme, } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Provider, useSelector } from "react-redux";
import theames from '../hooks/theame'
import img from '../assets/images/birds/1.jpeg';
import store from '../component/Features/store';
import { get_role } from '@/component/Features/Funcslice';
import { MaterialIcons } from '@expo/vector-icons';
export default function DrawerLayout() {



  const [role,setrole]=useState('Admin')

  useEffect(()=>{
    
    // const asa=LocalAuthentication.authenticateAsync()
    // if(asa==="success"){
    //   alert("mans")
    // }

  },[])


  const colorsh=useColorScheme();
  const theame=colorsh==="dark"?Colors.dark:Colors.light
  const {id}=useLocalSearchParams()
  return (
    
     <Provider store={store}>
     {role==="Admin"?(

    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer>
         <Drawer.Screen
          name="(report)"
          options={{
            drawerLabel: 'Report',
            title: 'Report',
          }}
        /> 
        <Drawer.Screen
          name="(tabs)"
          options={{
            // drawerItemStyle:{display:'none'},
            drawerIcon:(({color,focused})=><MaterialIcons name='home' size={20} color={color}/>),
            headerRight:()=><Image source={img} style={{width:30,height:30,borderRadius:20,marginRight:20}} resizeMode='stretch' />,
            drawerLabel: 'Home',
            title: 'Home',
          }}
        />
        {/* <Drawer.Screen
          name="(tabs)/index"
          options={{
            // drawerItemStyle:{display:'none'},
            drawerLabel: 'Home',
            title: 'Home',
          }}
        /> */}
        <Drawer.Screen
          name="(Home)/All_cate"
          options={{
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Home',
            title: 'Home',
          }}
        />
        <Drawer.Screen
          name="(Home)/Extintion"
          options={{
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Home',
            title: 'Home',
          }}
        />
        <Drawer.Screen
          name="(Home)"
          options={{
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Home',
            title: 'Home',
          }}
        />
        <Drawer.Screen
          name="(Me)"
          options={{
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Home',
            title: 'Home',
          }}
        />
        <Drawer.Screen
          name="(Home)/header"
          options={{
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Home',
            title: 'Home',
          }}
        />
        
        <Drawer.Screen
          name="(Home)/[id]"
          options={{
            headerShown:false,
            drawerItemStyle:{display:'none'},
            drawerLabel: '',
            title: 'Crocks',
          }}
        />
        
        <Drawer.Screen
          name="+not-found"
          options={{
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Report',
            title: 'Report',
          }}
        />
        <Drawer.Screen
          name="Home/header"
          options={{
            
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Report',
            title: 'Report',
          }}
        />
        <Drawer.Screen
          name="(Home)/tenso"
          options={{
            
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Report',
            title: 'Report',
          }}
        />
        <Drawer.Screen
          name="Loader/loader"
          options={{
            
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Report',
            title: 'Report',
          }}
        />
        <Drawer.Screen
          name="Stack/Stack"
          options={{
            
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Report',
            title: 'Report',
          }}
        />
        <Drawer.Screen
          name="Reports/Section_1"
          options={{
            
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Report',
            title: 'Report',
          }}
        />
        <Drawer.Screen
          name="Reports/state_and_loc"
          options={{
            
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Report',
            title: 'Report',
          }}
        />
        <Drawer.Screen
          name="Admin_stack/Admin_stack"
          options={{
            
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Report',
            title: 'Report',
          }}
        />
        <Drawer.Screen
          name="(Home)/Section_1"
          options={{
            
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Report',
            title: 'Report',
          }}
        />
        <Drawer.Screen
          name="(Home)/Search_home"
          options={{
            
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Report',
            title: 'Report',
          }}
        />
        <Drawer.Screen
          name="(Home)/Speacies_Map"
          options={{
            
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Report',
            title: 'Report',
          }}
        />
        <Drawer.Screen
          name="(Users)/Api"
          options={{
            
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Report',
            title: 'Report',
          }}
        />
        <Drawer.Screen
          name="(Users)/all"
          options={{
            
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Report',
            title: 'Report',
          }}
        />
        <Drawer.Screen
          name="(welcome)"
          options={{
            
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Report',
            title: 'Report',
          }}
        />
        <Drawer.Screen
          name="(Auth)/(Reg)/otp"
          options={{
            
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Report',
            title: 'Report',
          }}
        />
        <Drawer.Screen
          name="(Auth)/(Reg)/form_1"
          
          options={{
            
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Report',
            title: 'Report',
          }}
        />
        <Drawer.Screen
          name="(Auth)/(Reg)/form_2"
          options={{
            
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Report',
            title: 'Report',
          }}
        />
        <Drawer.Screen
          name="(Auth)/(Reg)/form_3"
          options={{
            
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Report',
            title: 'Report',
          }}
        />
        <Drawer.Screen
          name="(Auth)/(Reg)/form_4"
          options={{
            
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Report',
            title: 'Report',
          }}
        />
        <Drawer.Screen
          name="(Auth)/(Reg)/Registration"
          options={{
            
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Report',
            title: 'Report',
          }}
        />
        <Drawer.Screen
          name="(Auth)/Login/login"
          options={{
            
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Report',
            title: 'Report',
          }}
        />
        <Drawer.Screen
          name="(Users)/habitat"
          options={{
            
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Report',
            title: 'Report',
          }}
        />
        <Drawer.Screen
          name="(Users)/User_location"
          options={{
            
            drawerItemStyle:{display:'none'},
            drawerLabel: 'User',
            title: 'Report',
          }}
        />
        <Drawer.Screen
          name="(Users)/Report_con"
          options={{
            drawerIcon:(({color,focused})=><MaterialIcons name='report' size={20}/>),
            // drawerItemStyle:{display:'none'},
            drawerLabel: 'Reports & Contributions',
            title: 'Reports & Contributions',
          }}
        />
        <Drawer.Screen
          name="(Users)/Users"
          options={{
            drawerIcon:(({color,focused})=><MaterialIcons name='person' color={color} size={20} />),
            // drawerItemStyle:{display:'none'},
            drawerLabel: 'User',
            title: 'User',
          }}
        />
        <Drawer.Screen
          name="(Speacies_list)"
          options={{
            
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Report',
            title: 'Report',
          }}
        />
         <Drawer.Screen
          name="profile"
          options={{
            drawerLabel: 'Profile',
            title: 'My Profile',
          }}
        /> 
      </Drawer>
    </GestureHandlerRootView>
    // </Provider>
    ):(
    //  <Provider store={store}>

    <Stack/>
    //  </Provider>
    )} 

        {/* <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer>
         <Drawer.Screen
          name="(report)"
          options={{
            drawerLabel: 'Report',
            title: 'Report',
          }}
        /> 
        <Drawer.Screen
          name="(tabs)"
          options={{
            headerRight:()=><Image source={img} style={{width:30,height:30,borderRadius:20,marginRight:20}} resizeMode='stretch' />,
            // drawerItemStyle:{display:'none'},
            drawerLabel: 'Home',
            title: 'Home',
          }}
        />
        <Drawer.Screen
          name="(Home)/All_cate"
          options={{
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Home',
            title: 'Home',
          }}
        />
        <Drawer.Screen
          name="(Home)/Extintion"
          options={{
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Home',
            title: 'Home',
          }}
        />
        <Drawer.Screen
          name="(Home)"
          options={{
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Home',
            title: 'Home',
          }}
        />
        <Drawer.Screen
          name="(Me)"
          options={{
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Home',
            title: 'Home',
          }}
        />
        <Drawer.Screen
          name="(Home)/header"
          options={{
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Home',
            title: 'Home',
          }}
        />
        
        <Drawer.Screen
          name="(Home)/[id]"
          options={{
            headerShown:false,
            drawerItemStyle:{display:'none'},
            drawerLabel: '',
            title: 'Crocks',
          }}
        />
        
        <Drawer.Screen
          name="+not-found"
          options={{
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Report',
            title: 'Report',
          }}
        />
        <Drawer.Screen
          name="Home/header"
          options={{
            
            drawerItemStyle:{display:'none'},
            drawerLabel: 'Report',
            title: 'Report',
          }}
        />
         <Drawer.Screen
          name="profile"
          options={{
            drawerLabel: 'Profile',
            title: 'My Profile',
          }}
        /> 
      </Drawer>
    </GestureHandlerRootView>


            </Provider> */}
     </Provider>
  );
}


