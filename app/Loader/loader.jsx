import { StyleSheet, Text, View,Animated, Easing,Image } from 'react-native'
import React,{useState,useEffect} from 'react'
import Img from "../../assets/images/animals_four_leg/logo.jpg"

const Registration = () => {

  const value=new Animated.Value(0)


  useEffect(()=>{

    Animated.loop(
      Animated.timing(value,{
     
        toValue:1,
        duration:1000,
        useNativeDriver:true,
        easing:Easing.linear
      })
    ).start()

  },[value])

  const rotate=value.interpolate({
    inputRange:[0,1],
    outputRange:["0deg","360deg"],
  })
  const scales=value.interpolate({
    inputRange:[0,0.5,1],
    outputRange:[1,0.5,1],
  })


  return (
    <View style={{width:'100%',height:'100%',zIndex:100,justifyContent:'center',alignItems:'center',backgroundColor:'rgba(60, 60, 60, 0.159)',position:'absolute'}}>
      <Animated.View style={{transform:[{scale:scales}],alignItems:'center',justifyContent:'center',marginVertical:20,position:'relative'}}>
      <Image source={Img} style={{width:'100',height:'100',borderRadius:100}} />
      <Animated.View style={{width:100,height:100,borderWidth:2,borderTopColor:'rgba(1, 162, 255, 0.745)',position:'absolute',borderBottomColor:'tomato',borderRightColor:'green',borderRadius:50,justifyContent:'center',alignItems:'center',transform:[{rotate}]}}></Animated.View>
      </Animated.View>
    </View>
  )
}

export default Registration

const styles = StyleSheet.create({})