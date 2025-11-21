import {Dimensions, StyleSheet, Text, View,TextInput, Pressable } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import Theame from '../../../hooks/theame';
import {useResend_otpMutation} from "../../../component/Features/api/Getslice"
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as device from "expo-device";
import { router } from 'expo-router';
const otp = () => {
  
  const [resend_otp,{isLoading}]=useResend_otpMutation()
  
  const {height}=Dimensions.get('screen')
  // const [inps,setinps]=useState(Array(5).fill(''))
  const [correct,setcorrect]=useState('')
  const [pin, setPin] = useState(['', '', '', '']);
  const [expire_time,setexpire_time]=useState(null)
  const inputs = useRef([]);
  const refs=useRef(null)

  const [time,settime]=useState(0)
  
  const [resend,setresend]=useState(false)  ;
  const [iscorrect,setiscorrect]=useState(false)  ;
  let int_time=true

  let cleartime
  let t=10
    useEffect(()=>{


     cleartime=setInterval(() => {
       settime(prv=>prv-=1)
      if(time<=0){
        return clearInterval(cleartime)}
      }, 1000);

      return()=>{ clearInterval(cleartime)}
   
    },[time,resend])

    useEffect(()=>{

      if(time<=0) {

        setresend(true)

      }
    },[time])
  
  const handleChange = (text, index) => {
    if (/^\d?$/.test(text)) {
      const newPin = [...pin];
      newPin[index] = text;
      setPin(newPin);
      if (text && index < 3) inputs.current[index + 1].focus();
      if (index === 3 && text.length === 1) inputs.current[index].blur();
    }
  };

  const handleBackspace = (index) => {
    if (pin[index] === '' && index > 0) {
      const newPin = [...pin];
      newPin[index - 1] = '';
      setPin(newPin);
      inputs.current[index - 1].focus();
    }
  };

  const devs=()=>{
      return {
                name:device?.brand,
                model:device.modelName,
                os:device.osVersion,
                // platform:device,
              }
    }


    useEffect(()=>{
      
      const ma=async()=>{
      
        try{

          let userdata;
            if(correct===Number(pin.join(''))){
              if(Date.now()>expire_time){
                
                alert('Your otp has expired please request a new otp')
              }else{
               setiscorrect(true)
               setTimeout(() => {
                
                 router.push('/')
                }, 1000);
               userdata={otp:true }
               console.log(pin.join(''))
              }
            }else{
              setiscorrect(false)
              userdata={otp:false }

            }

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

    },[pin,iscorrect])    


    useEffect(()=>{
      const mass=async()=>{
        const deviceName=await devs()
        console.log(deviceName)
            const mss=await resend_otp({id:"68c7e8aba5f769e09fa191b6",deviceName}).unwrap();
              console.log(mss.expire)
              console.log("otp:",mss?.otp)
              setcorrect(Number(mss?.otp))
              setexpire_time(Number(mss?.expire))
              const bck=Number(mss?.expire)
              const crt=bck-Date.now();
              const brk=Math.floor(crt/1000)
              console.log(brk)
              const inte=Math.floor(brk-3)
              settime(inte)
              setresend(false)

      }
      mass()
    },[])

    


  const views=(
    <View style={{flexDirection:'row',gap:20,}}>

  {pin.map((digit, index) => (
    
              <TextInput
                key={index}
                ref={(ref) => (inputs.current[index] = ref)}
                style={[{  borderWidth: 1,
                  borderRadius: 10,
                  width: 60,
                  height: 60,
                  textAlign: 'center',
                  fontSize: 24,
                  backgroundColor:'white',
                  borderColor:iscorrect?'blue':pin.join('').length>=4&&pin.join('')!==correct.toString().length?'tomato':'black',
                  
                  }]}
                keyboardType="numeric"
                maxLength={1}
                value={digit}
                onKeyPress={({ nativeEvent }) => {
                  if (nativeEvent.key === 'Backspace') handleBackspace(index);
                }}
                onChangeText={(text) => handleChange(text, index)}
                returnKeyType="done"
              />
            ))}
      </View>
    
  
    // </View>
  )

  return (
    <View style={{flex:1,height:height/3,alignItems:'center',}}>
        {/* <TextInput placeholder='Otp'  /> */}
      {views}
      
      <View style={{marginVertical:10}}>
        {
          resend ?(
            <Pressable onPress={async()=>{
              // settime(10)
              const deviceName=await devs()
              console.log(deviceName)
              
              const mss=await resend_otp({id:"68c7e8aba5f769e09fa191b6",deviceName}).unwrap();
              console.log(mss.expire)
              // setcorrect(mss.otp)
              setcorrect(Number(mss.otp))


              const bck=Number(mss.expire)
              const crt=bck-Date.now();
              const brk=Math.floor(crt/1000)
              console.log(brk)
              const inte=Math.floor(brk-3)
              settime(inte)
              setresend(false)
              }}>
              <Text>Resend otp</Text>
            </Pressable>
          ):(

            <Text>Resend otp {time} </Text>
          )
        }
      </View>
    </View>
  )
}

export default otp

const styles = StyleSheet.create({})