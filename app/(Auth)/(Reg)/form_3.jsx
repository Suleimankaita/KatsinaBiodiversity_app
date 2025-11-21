import { Animated,StyleSheet, Text, TextInput, View,Dimensions, Pressable,Modal } from 'react-native'
import React, { useEffect, useState } from 'react'
import Theame from "../../../hooks/theame"
import {all,lgas,states} from "naija-state-local-government";
import States_loc from '../../Reports/state_and_loc' 
import AsyncStorage from '@react-native-async-storage/async-storage';

// localgove,setselect_loc,select_loc,setlocation_shown,select_state,setselect_state


  const form_3 = () => {
  
   const state=states() 

   const [show_state,setshow_state]=useState(false)

  const [select_loc,setselect_loc]=useState('')
  
  const [select_state,setselect_state]=useState('')

  const [location_shown,setlocation_shown]=useState(false)


    useEffect(()=>{
      
      const ma=async()=>{
        try{

          // await AsyncStorage.removeItem('details')
          const getitem=await AsyncStorage.getItem('details')
            
          const ms=JSON.parse(getitem)||[]
          if(ms){


            console.log(212,ms)

            setselect_state(ms?.state)
            setselect_loc(ms?.LocalGov)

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
        
          const userdata={LocalGov:select_loc,state:select_state}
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

    },[select_loc,select_state])    




   useEffect(()=>{
    console.log(states())
   },[])
  const {theame,colorsh}=Theame()
  
  const {height}=Dimensions.get('screen')

  return (
    <View style={{width:'100%',height:height/3,justifyContent:'center',margin:10,}}>
      {/* <Text>form_3</Text> */}

              <Pressable onPress={()=>{
                setselect_state('')
                setlocation_shown(true)}} style={{width:'85%',height:50,paddingHorizontal:10,borderRadius:10,marginVertical:15,backgroundColor:colorsh==='light'?'whitesmoke':theame.background,justifyContent:'center'}}>

            <Text style={{color:colorsh==='light'?'lightgray':theame.text}}>{select_state||"State"}</Text>
              </Pressable>

              <Pressable onPress={()=>{
                setlocation_shown(true)
                setselect_loc('')}} style={{width:'85%',height:50,paddingHorizontal:10,borderRadius:10,marginVertical:15,backgroundColor:colorsh==='light'?'whitesmoke':theame.background,justifyContent:'center'}}>

            <Text style={{color:colorsh==='light'?'lightgray':theame.text}}>{select_loc||"LocalGov"}</Text>
              </Pressable>
      
      <Modal visible={location_shown} transparent animationType='slide' >
          <View style={{flex:1,backgroundColor:'rgba(60, 60, 60, 0.159)'}}>

          <View style={{flex:1,backgroundColor:'white',marginTop:'50%'}}>
          {/* <Animated.FlatList
          contentContainerStyle={{padding:10}}
          data={state}
          keyExtractor={((item,_)=>_)}
          renderItem={({item})=>{
            console.log(state.length) 
            return (
              <Pressable style={{}}>

              <Text>
                {item}
              </Text>
              </Pressable>
             )
          }}
          /> */}
          <States_loc {...{setlocation_shown,select_state,setselect_state,select_loc,location_shown,setselect_loc}}/>
          </View>
          </View>
      </Modal>

    </View>
  )
}

export default form_3

const styles = StyleSheet.create({})