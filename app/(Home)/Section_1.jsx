import { StyleSheet, Text, View,Animated,Image,FlatList,useWindowDimensions, SafeAreaView,ScrollView, Pressable, Platform } from 'react-native'
import React, { useEffect, useState } from 'react'
import Img1 from "../../assets/images/bg_1.jpeg"
import Img2 from "../../assets/images/Mood.jpeg"
import {Birds} from "../db/Birds"
import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import { Link } from 'expo-router'
import Theame from '@/hooks/theame'
import { AntDesign } from '@expo/vector-icons'
import { useDispatch } from 'react-redux'
import { setroute } from '@/component/Features/Funcslice'
const Section_1 = ({select}) => {

    const widths=useWindowDimensions().width
    const height=useWindowDimensions().height
    const [arr,setarr]=useState([])
    const {colorsh,theame}=Theame()
   
    useEffect(()=>{
        
        const ms=Birds.filter(res=>res.name.toLowerCase().includes(select.substring(0,select.indexOf(' ')).toLowerCase())||res.cate.toLowerCase().includes(select.substring(0,select.indexOf(' ')).toLowerCase())||res.sci_name.toLowerCase().includes(select.substring(0,select.indexOf(' ')).toLowerCase())||res.eng_name.toLowerCase().includes(select.substring(0,select.indexOf(' ')).toLowerCase())).reverse()
        setarr(ms)
       
    },[select])


    const dispatch=useDispatch()

    return (
         
         <FlatList
            data={arr}
            ListEmptyComponent={<Text style={{color:theame.text}}>{select.substring(0,select.indexOf(' '))} Not found</Text>}
            scrollEventThrottle={widths/2}
            showsHorizontalScrollIndicator={false}
            decelerationRate="fast"
            containerStyle={{flexGrow: 1, paddingHorizontal:Platform.OS==="web"?20: 10 ,flexDirection: 'row',}}
            horizontal={true}
            style={{width:'100%',maxHeight:Platform.OS==="web"?height/2: 270,marginVertical:10}}
            renderItem={({item:res})=>(
            <View  style={{width:'170',height:Platform.OS==="web"?height/3:'98%',marginHorizontal:10,backgroundColor:theame.background,boxShadow:`0px 0px 2px ${theame.text}`,borderRadius:15,overflow:'hidden',marginVertical:Platform.OS==="web"?20:1}} >
                <Image progressiveRenderingEnabled={true} source={res?.img} style={{width:'100%',height:'60%'}} resizeMode='stretch'/>
               <View style={{paddingHorizontal:3}}>

                <Text style={{fontSize:18,color:theame.text}}>{res.name}</Text>
                
                <Text style={{width:'90%',padding:1,fontSize:12,marginBottom:5,color:theame.text}} numberOfLines={2}>{res.description}</Text>
             <View style={{flexDirection:'row',justifyContent:'space-between',paddingHorizontal:5,alignItems:'center'}}>
                <Pressable style={{width:'70%',backgroundColor:"rgba(1, 162, 255, 0.745)",justifyContent:'center',alignItems:'center',borderRadius:10,height:30}}>

                <Link href={`${res.name}`} onPress={()=>dispatch(setroute(res.name))} >
                <Text style={{fontSize:13,color:'white'}}>Learn more</Text>
                </Link>
                </Pressable>
                <Pressable style={{width:20,height:20,borderRadius:20,backgroundColor:"rgba(210, 62, 3, 0.227)",alignItems:'center',justifyContent:'center'}}>

                <AntDesign name='hearto' color={'tomato'}/>
                </Pressable>
                
               </View>
                </View>
            </View>
        )}
         />
         
      
  )
}

export default Section_1

const styles = StyleSheet.create({})