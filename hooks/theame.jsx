import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useMemo, useState } from 'react'
import { useColorScheme } from 'react-native'
import { Colors } from '../constants/Colors'
import {get_theame} from '../component/Features/Funcslice'
import { useSelector,useDispatch } from 'react-redux'
import Theames from '../app/(Me)/Theames'
import AsyncStorage from '@react-native-async-storage/async-storage'
 
  const theame = () => {

    const colorsh=useColorScheme();
    
    const Bg=useSelector(get_theame);

    const [theame,settheame]=useState(colorsh==="dark"?Colors.dark:Colors.light)
    useEffect(()=>{
    
    
        const mss=async()=>{
            try{
                const get=await AsyncStorage.getItem('k-t')
                const ls=JSON.parse(get).theame||Bg;
                
                if(ls==="auto"){
                    const ms=colorsh==="dark"?Colors.dark:Colors.light
                    settheame(ms)
                }else if(ls==="light"){
                    settheame(Colors.light)
                }else if(ls==="dark"){
                    settheame(Colors.dark)
                }
            }catch(err){
                alert(err.message)
            }
    }
    mss()
    },[])


    
    useMemo(()=>{
        if(Bg==="auto"){
            const ms=colorsh==="dark"?Colors.dark:Colors.light
            settheame(ms)
        }else if(Bg==="light"){
            settheame(Colors.light)
        }else if(Bg==="dark"){
            settheame(Colors.dark)
        }
    },[Bg,colorsh])



  return {colorsh,theame}
}

export default theame

const styles = StyleSheet.create({})