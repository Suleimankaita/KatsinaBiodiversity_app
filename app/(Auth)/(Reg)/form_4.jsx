import { StyleSheet, Text, TextInput, View,Dimensions } from 'react-native'
import React, { useEffect, useState } from 'react'
import Theame from "../../../hooks/theame"
import AsyncStorage from '@react-native-async-storage/async-storage'

const form_4 = () => {
  
  const {theame,colorsh}=Theame()
  
  const {height}=Dimensions.get('screen')
    const [username,setusername]=useState('')
    const [password,setpassword]=useState('')

   useEffect(()=>{
      
      const ma=async()=>{
        try{

          // await AsyncStorage.removeItem('details')
          const getitem=await AsyncStorage.getItem('details')
            
          const ms=JSON.parse(getitem)||[]
          if(ms){


            console.log(212,ms)

            setusername(ms?.Username)
            setpassword(ms?.Password)

            }
          

        }catch(err){
          alert(err.message)
        }
      }
      ma()
    },[])

    useEffect(()=>{
      
      const ma=async()=>{
      
        try{
        
          const userdata={Username:username,Password:password}
            const getItem=await AsyncStorage.getItem('details')
            if(getItem){
              const ms=JSON.parse(getItem)||[]
              console.log(ms)
              const setitem=await AsyncStorage.setItem('details',JSON.stringify({...ms,...userdata}))
            }
        }catch(err){
          alert(err.message)
        }
      }
      ma()

    },[username,password])    


  return (
    <View style={{width:'100%',height:height/3,justifyContent:'center',margin:10,}}>
      {/* <Text>form_4</Text> */}

              <TextInput onChangeText={setusername} value={username} placeholder='Username' placeholderTextColor={colorsh==='light'?'lightgray':theame.text} style={{width:'85%',height:50,paddingHorizontal:10,borderRadius:10,marginVertical:15,backgroundColor:colorsh==='light'?'whitesmoke':theame.background}}  />
              <TextInput onChangeText={setpassword} value={password} placeholder='Password' placeholderTextColor={colorsh==='light'?'lightgray':theame.text} style={{width:'85%',height:50,paddingHorizontal:10,borderRadius:10,backgroundColor:colorsh==='light'?'whitesmoke':theame.background}}  />
      
    </View>
  )
}

export default form_4

const styles = StyleSheet.create({})