import { StyleSheet, Text, TextInput, View,Dimensions } from 'react-native'
import React, { useEffect, useState } from 'react'
import Theame from "../../../hooks/theame"
import AsyncStorage from '@react-native-async-storage/async-storage'

const form_2 = () => {
  
  const {theame,colorsh}=Theame()
  
  const {height}=Dimensions.get('screen')

    const [phone,setphone]=useState('')
    const [email,setemail]=useState('')


    useEffect(()=>{
      
      const ma=async()=>{
        try{

          // await AsyncStorage.removeItem('details')
          const getitem=await AsyncStorage.getItem('details')
            
          const ms=JSON.parse(getitem)||[]
          if(ms){


            console.log(212,ms)

            setphone(ms?.phone)
            setemail(ms?.email)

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
        
          const userdata={email,phone}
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

    },[email,phone])    


  return (
    <View style={{width:'100%',height:height/3,justifyContent:'center',margin:10,}}>
      {/* <Text>form_2</Text> */}

              <TextInput onChangeText={setemail} placeholder='Phone' value={email} placeholderTextColor={colorsh==='light'?'lightgray':theame.text} style={{width:'85%',height:50,paddingHorizontal:10,borderRadius:10,marginVertical:15,backgroundColor:colorsh==='light'?'whitesmoke':theame.background}}  />
              <TextInput onChangeText={setphone} value={phone} placeholder='Email' placeholderTextColor={colorsh==='light'?'lightgray':theame.text} style={{width:'85%',height:50,paddingHorizontal:10,borderRadius:10,backgroundColor:colorsh==='light'?'whitesmoke':theame.background}}  />
      
    </View>
  )
}

export default form_2

const styles = StyleSheet.create({})