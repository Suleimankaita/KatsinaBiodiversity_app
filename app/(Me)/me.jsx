import { StyleSheet, Text, View,Image, Pressable,Animated, FlatList,Dimensions,Switch } from 'react-native'
import * as Imagepicker from "expo-image-picker"
import React,{useState,useEffect} from 'react'
import { useColorScheme } from 'react-native'
import {Colors} from "../../constants/Colors"
import AntDesign from '@expo/vector-icons/AntDesign';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import {MaterialIcons} from "@expo/vector-icons"
import {useDispatch,useSelector} from 'react-redux'
import { setroute } from '../../component/Features/Funcslice'
import { useRouter } from 'expo-router'
import Theame from '../../hooks/theame';

const index = () => {

    const [val,setval]=useState(false)
    const {height,width}=Dimensions.get('screen')
    const {theame,colorsh}=Theame()
    const router=useRouter()
    const settings=[
    {
        id:0,
        name:'Profile',
        Hausa:'Bayani akan ka',
        icon:<MaterialIcons name='arrow-forward' color={theame.text} size={20}/>

    },
    {
        id:20,
        name:'Security',
        Hausa:'Bayani akan ka',
        icon:<MaterialIcons name='arrow-forward' color={theame.text} size={20}/>

    },
    {
        id:1,
        name:'Language',
        Hausa:'Yare',
        icon:<MaterialIcons name='arrow-forward' color={theame.text} size={20}/>

    },
    {
        id:2,
        name:'Theames',
        Hausa:'Kalar background',
        icon:<MaterialIcons name='arrow-forward' color={theame.text} size={20}/>


    },
    {
        id:3,
        name:'Reports',
        hausa:'Rahoton da ka aika',
        icon:<MaterialIcons name='arrow-forward' color={theame.text} size={20}/>


    },
    {
        id:4,
        name:'Faq',
        hausa:'Bayani akan manhaja',
        icon:<MaterialIcons name='arrow-forward' color={theame.text} size={20}/>
    },
    {
        id:7,
        name:'../(welcome)/Index',
        hausa:'Fita',
        icon:<MaterialIcons name='door-front' color={theame.text} size={20}/>
    },
    {
        id:5,
        name:'Logout',
        hausa:'Fita',
        icon:<MaterialIcons name='door-front' color={theame.text} size={20}/>
    },
]
   
    const [img,setimg]=useState(null)

    const upload=async()=>{
        try{
            const {status}=await Imagepicker.getMediaLibraryPermissionsAsync();

            if(status!=='granted'){
                alert("Sorry, we need media library permissions to make this work! ")
            }

            const result=await Imagepicker.launchImageLibraryAsync({
                mediaTypes:Imagepicker.MediaTypeOptions.Images,
                allowsEditing:true,

                quality:1
            }) 

            setimg(result.assets[0].uri)

        }catch(err){
            console.log(err.message)
        }
    } 

    const dispatch=useDispatch()

  return (
    <View style={{flex:1,width:width,marginBottom:'21%',backgroundColor:theame.background}}>
        {/* <Pressable onPress={upload}>

        </Pressable>
        <Image source={{uri:img}} style={{width:100,height:100,borderRadius:100}} resizeMode='cover'/>
         */}
        <FlatList
            data={settings}
            contentContainerStyle={{width:width,marginHorizontal:'auto',marginVertical:20,backgroundColor:theame.background}}
            keyExtractor={(item)=>item.id}
            renderItem={({item})=>(
                <Pressable onPress={()=>{
                    dispatch(setroute(item.name))
                    if(item.name==="Logout"||item.name==="Fita"){

                    }else{
                        // dispatch(setroute(item.name))
                        router.push(`(Me)/${item.name}`)
                    }
                }} style={{width:'90%',height:100,backgroundColor:theame.background,marginHorizontal:"5%",marginVertical:10,borderRadius:10,alignItems:'center',justifyContent:'space-between',flexDirection:'row',padding:10,boxShadow:`0px 0px 3px ${theame.text}`}}>
                    <Text style={{color:theame.text}}>{item.name}</Text>
                    {item.icon}
                </Pressable>
            )}
        />
    </View>
  )
}

export default index

const styles = StyleSheet.create({})