import { StyleSheet, Text, TextInput, View,Dimensions } from 'react-native'
import React, { cache, useEffect, useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import Theame from "../../../hooks/theame"

const form_1 = () => {
  
  const {theame,colorsh}=Theame()
  
  const {height}=Dimensions.get('screen')

    const [firstname,setfirstname]=useState('')
    const [lastname,setlastname]=useState('')
 
    useEffect(()=>{
      
      const ma=async()=>{
        try{

          // await AsyncStorage.removeItem('details')
          const getitem=await AsyncStorage.getItem('details')
            
          if(getitem){

            const ms=JSON.parse(getitem)||[]

            console.log(212,ms)

            setfirstname(ms?.firstname)
            setlastname(ms?.lastname)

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
          const userdata={
            firstname,
            lastname
          }
          const getitem=await AsyncStorage.getItem('details')

          
          if(firstname||lastname){
            console.log({...userdata})
            
              const ms=JSON.parse(getitem)||[]
              
              console.log(21,ms)
              
              const setitem=await AsyncStorage.setItem('details',JSON.stringify({...ms,...userdata}))
              console.log(setitem)
              
            }
            
          

        }catch(err){
          alert(err.message)
        }
      }
      ma()
    },[firstname,lastname])    

  return (
    <View style={{width:'100%',height:height/3,justifyContent:'center',margin:10,}}>
      {/* <Text>form_1</Text> */}

              <TextInput onChangeText={setfirstname} value={firstname}  placeholder='firstname' placeholderTextColor={colorsh==='light'?'lightgray':theame.text} style={{width:'85%',height:50,paddingHorizontal:10,borderRadius:10,marginVertical:15,backgroundColor:colorsh==='light'?'whitesmoke':theame.background}}  />
              <TextInput onChangeText={setlastname} value={lastname} placeholder='Lastname' placeholderTextColor={colorsh==='light'?'lightgray':theame.text} style={{width:'85%',height:50,paddingHorizontal:10,borderRadius:10,backgroundColor:colorsh==='light'?'whitesmoke':theame.background}}  />
      
    </View>
  )
}

export default form_1

const styles = StyleSheet.create({})