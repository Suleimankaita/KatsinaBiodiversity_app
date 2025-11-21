import { StyleSheet, Text, View,Image } from 'react-native'
import React, { useEffect } from 'react'
import { Stack, useLocalSearchParams } from 'expo-router';
import Theames from '../../hooks/theame'
import { StatusBar } from 'expo-status-bar';
import { getSpeacies_route,get_route } from '@/component/Features/Funcslice';
import img from '../../assets/images/birds/1.jpeg';
import { useSelector } from 'react-redux';
const Admin_Stacks = () => {

  const Speacies=useSelector(getSpeacies_route)
  const item_route=useSelector(get_route)

  useEffect(()=>{
    console.log(Speacies)
  },[Speacies])

  const {colorsh,theame}=Theames()

  return (
     <Stack>
        <Stack.Screen name='(tabs)' options={{headerShown:false,title:'Home',headerTitleAlign:"left",headerRight:()=><Image source={img} style={{width:30,height:30,borderRadius:20}} resizeMode='stretch' />}}/> 
        <Stack.Screen name='(Me)' options={{headerStyle:{backgroundColor:theame.background},headerTintColor:theame.text,title:item_route,headerTitleAlign:"left",headerRight:()=><Image source={img} style={{width:30,height:30,borderRadius:20}} resizeMode='stretch' />}}/> 
        <Stack.Screen name='(Home)/[id]' options={{headerStyle:{backgroundColor:theame.background},headerTintColor:theame.text,headerShown:true,title:item_route,headerTitleAlign:"left",headerRight:()=><Image source={img} style={{width:30,height:30,borderRadius:20}} resizeMode='stretch' />}}/> 
        <Stack.Screen name='(welcome)' options={{headerStyle:{backgroundColor:theame.background},headerTintColor:theame.text,headerShown:false,title:Speacies,headerTitleAlign:"left",headerRight:()=><Image source={img} style={{width:30,height:30,borderRadius:20}} resizeMode='stretch' />}}/> 
        <Stack.Screen name='(Speacies_list)' options={{headerStyle:{backgroundColor:theame.background},headerTintColor:theame.text,headerShown:true,title:Speacies,headerTitleAlign:"left",headerRight:()=><Image source={img} style={{width:30,height:30,borderRadius:20}} resizeMode='stretch' />}}/> 
        <Stack.Screen name='(Me)/Profile' options={{headerStyle:{backgroundColor:theame.background},headerTintColor:theame.text,headerStyle:{backgroundColor:theame.background},headerTintColor:theame.text,title:'Pro',headerTitleAlign:"left",headerRight:()=><Image source={img} style={{width:30,height:30,borderRadius:20}} resizeMode='stretch' />}}/> 
        <Stack.Screen name='(Auth)/(Reg)/Registration' options={{headerStyle:{backgroundColor:theame.background},headerTintColor:theame.text,headerStyle:{backgroundColor:theame.background},headerTintColor:theame.text,title:'Registration',headerTitleAlign:"left",headerRight:()=><Image source={img} style={{width:30,height:30,borderRadius:20}} resizeMode='stretch' />}}/> 
        <Stack.Screen name="+not-found" options={{headerStyle:{backgroundColor:theame.background},headerTintColor:theame.text,title:'Not found'}}/> 
        <StatusBar style='auto'  networkActivityIndicatorVisible/>
      </Stack>
  )
}

export default Admin_Stacks
