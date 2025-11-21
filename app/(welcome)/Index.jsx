import { StyleSheet, Text, View,SafeAreaView,ImageBackground, Image, Pressable,Animated,Easing,Dimensions, TouchableOpacity,Modal, ScrollView ,Keyboard} from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import img from '../../assets/images/trees/forest_tree.jpeg'
import img2 from '../../assets/images/bg_1.jpeg'
import { BlurView } from 'expo-blur'
import { TextInput } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'
// import Animated from 'react-native-reanimated'

const Welcome = () => {

  const {height,width}=Dimensions.get('screen');
  const value=useRef(new Animated.Value(1)).current;
  const [show,setshow]=useState(false)
  const [keyboardDidHide,setkeyboardDidHide]=useState(false)

  useEffect(()=>{
    
    const sk=Keyboard.addListener('keyboardDidShow',()=>setkeyboardDidHide(true)) 
    const hk=Keyboard.addListener('keyboardDidHide',()=>setkeyboardDidHide(false))
    
    return()=>{
      sk.remove();
      hk.remove();
    } 

  },[Keyboard])

  useEffect(()=>{
    Animated.loop(

      Animated.timing(value,{
        toValue:2,
        useNativeDriver:true,
        // delay:,
        duration:1000,
        easing:Easing.ease
      })
    ).start()
  },[])
  useEffect(()=>{

      Animated.timing(value,{
        toValue:1,
        useNativeDriver:true,
        // delay:,
        duration:1000,
        easing:Easing.ease
      }).start()
  },[])

      const rot=value.interpolate({
        inputRange:[0,1],
        outputRange:["0deg","360deg"]
      })
    
      const top=value.interpolate({
        inputRange:[0,1],
        outputRange:[0,height/3]
      })
    

  return (
      <ImageBackground  source={img} style={{flex:1}} resizeMode='cover'>
        <SafeAreaView style={{flex:1,backgroundColor:'rgba(0, 0, 0, .20)',justifyContent:'flex-end'}}>
          <View style={{position:'absolute',top:'50%',alignItems:'center',width:'100%'}}>
            {/* <Animated.View style={{position:'relative',width:74,height:74,backgroundColor:'white',justifyContent:'center',alignItems:'center',borderRadius:100}}> */}

            {/* <Animated.View style={{position:'absolute',width:74,height:74,borderWidth:2,borderTopColor:'tomato',borderBottomColor:'rgb(0,1002,100)',borderRightColor:'transparent',borderLeftColor:'transparent',borderRadius:100,transform:[{rotateZ:rot}]}}/> */}
            {/* </Animated.View> */}
          </View>
      <Animated.View style={{alignItems:'center',justifyContent:'flex-end',position:'relative',top:'-10%'}}>
 {/* <Animated.View style={{position:'relative',width:74,height:74,backgroundColor:'white',justifyContent:'center',alignItems:'center',borderRadius:100}}> */}

            {/* <Animated.View style={{position:'absolute',width:74,height:74,borderWidth:2,borderTopColor:'tomato',borderBottomColor:'rgb(0,1002,100)',borderRightColor:'transparent',borderLeftColor:'transparent',borderRadius:100,transform:[{rotateZ:rot}]}}/> */}
        <Image source={img2} style={{width:70,height:70,borderRadius:50,position:'relative',top:'-7%'}} />
            {/* </Animated.View> */}
      <Text style={{fontSize:25,color:'white',position:'relative',top:'-3%',width:'90%',textAlign:'center'}}>Welcome to Katsina Biodiversity</Text>

      <TouchableOpacity onPress={()=>setshow(true)} style={{marginVertical:10,width:"90%",height:50,backgroundColor:'rgb(0,1002,100)',alignItems:'center',justifyContent:'center',borderRadius:20}}>
        <Text style={{color:'white',}}>Log in</Text>
      </TouchableOpacity>
      <TouchableOpacity style={{width:"90%",height:50,backgroundColor:'tomato',alignItems:'center',justifyContent:'center',borderRadius:20}}>
        <Text style={{color:'white',}}>Create Account</Text>
      </TouchableOpacity>
    
      </Animated.View>
      <Modal transparent visible={show} animationType='slide' >
    <Pressable  style={{backgroundColor:'rgba(1,1,1,0.2)',width:'100%',height:height}}>
      <ScrollView  style={{flex:1}} contentContainerStyle={{height:keyboardDidHide?height/2:height/2,width:'100%',backgroundColor:'white',zIndex:10,marginTop:height/1.8}} scrollEnabled={false} automaticallyAdjustKeyboardInsets  automaticallyAdjustContentInsets>
        <View style={{position:'absolute',padding:10,width:'100%',alignItems:'flex-end'}}>
          <MaterialIcons onPress={()=>setshow(false)} name='close' size={25} color={'tomato'}/>
        </View>
        <View style={{width:'100%',alignItems:'center',justifyContent:'center',position:'relative',height:'70%'}}>

      <TextInput placeholder='Username' style={{width:"85%",height:40,borderRadius:10,borderColor:'black',borderWidth:1}} />
      <TextInput placeholder='Username' style={{width:"85%",height:40,borderRadius:10,borderColor:'black',borderWidth:1,marginTop:20}} />

        </View>
        
        <View style={{width:'100%',alignItems:'center',top:'-10%'}}>

      <Pressable style={{width:'60%',backgroundColor:'skyblue',height:40,borderRadius:10,justifyContent:'center',alignItems:'center'}}>
        <Text style={{color:'white'}}>Login</Text>
      </Pressable>
        </View>
      </ScrollView>
    </Pressable>
      </Modal>
        </SafeAreaView>
      </ImageBackground>
  )
}

export default Welcome

const styles = StyleSheet.create({})