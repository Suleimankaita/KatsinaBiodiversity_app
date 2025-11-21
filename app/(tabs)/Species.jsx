import { StyleSheet, Text, View,SafeAreaView,Dimensions, Image, Pressable, TextInput } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Birds } from '../db/Birds'
import fl1 from '../../assets/images/flowers/1.jpeg'
import s1 from '../../assets/images/seeds/seed1.jpeg'
import b1 from '../../assets/images/birds/1.jpeg'
import Trees from '../../assets/images/trees/forest_tree.jpeg'
import { FlatList } from 'react-native'
import Not_Img from "../../assets/images/Vecto1.png"
import {formatDistanceToNow,parseISO} from "date-fns"
import { useColorScheme } from 'react-native'
import { useRouter } from 'expo-router'
import { Colors} from '../../constants/Colors' 
import { setSpeacies_route } from '../../component/Features/Funcslice'
import { useDispatch } from 'react-redux'
import Theame from '../../hooks/theame'
import { MaterialIcons } from '@expo/vector-icons'
  const arrs=[
    {
      id:0,
      name:'Plants',
      cate:'Plants',
      description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque magni delectus ad quaerat, dolorem itaque voluptas cupiditate minus modi repellat quidem qui consectetur, natus blanditiis voluptate facere voluptatum, illo aut",
      type:"nigerian",
      sci_name:'plants',
      eng_name:'plants',
      img:Trees,
      date:new Date().toISOString()

  },
    

    {
      id:3,
      name:'Animals',
      cate:'Animals',
      description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque magni delectus ad quaerat, dolorem itaque voluptas cupiditate minus modi repellat quidem qui consectetur, natus blanditiis voluptate facere voluptatum, illo aut",
      type:"nigerian",
      sci_name:'Animals',
      eng_name:'Animals',
      img:b1,
      date:new Date().toISOString()

  },

]


const Species = () => {

  const router=useRouter()
  const {theame,colorsh}=Theame()
  const dispatch=useDispatch()
  const {width,height}=Dimensions.get('screen')

  const [search,setsearch]=useState('')
  const [arr,setarr]=useState([])

  useEffect(()=>{

    const search_ar=arrs.filter(res=>res.name.toLowerCase().includes(search.toLowerCase().trim())||res.cate.toLowerCase().includes(search.toLowerCase().trim())||res.sci_name.toLowerCase().includes(search.toLowerCase().trim())||res.eng_name.toLowerCase().includes(search.toLowerCase().trim()))

    setarr(search_ar)
  },[search])

  

  return (
    <SafeAreaView style={{flex:1,backgroundColor:theame.background}}>
      <View style={{marginTop:40,justifyContent:'center',alignItems:'center',height:"1%"}}>
    <Pressable style={{alignItems:'center',flexDirection:'row',width:'70%',height:40,borderRadius:10,justifyContent:'flex-start',paddingHorizontal:10,backgroundColor:colorsh==="light"?'whitesmoke':theame.background}}>
    <MaterialIcons name='search' size={20}/>
      <TextInput style={{width:'100%',height:"100%"}} placeholder='Search by category' onChangeText={setsearch} value={search}/>
    </Pressable>
      </View>
      <FlatList
      data={arr}
      ListEmptyComponent={
        <View style={{width:width,height:height/2.8,marginVertical:20}}>
          <Image source={Not_Img} style={{width:"100%",height:height/2}} resizeMode='cover'/>
        <Text style={{textAlign:'center',color:theame.text}}>{search} Not found </Text>
        </View>
      }
      keyboardDismissMode='on-drag'
      numColumns={2}
      keyExtractor={(item)=>item.id}
      contentContainerStyle={{flex:1,margin:'0px auto',gap:20,padding:10}}
      style={{flex:1,marginTop:'10%'}}
      renderItem={({item})=>{
        
        const date_to=parseISO(item?.date);
        const distance=formatDistanceToNow(date_to)

        return(
        
        <Pressable onPress={()=>{
          dispatch(setSpeacies_route(item.name))
          router.push(`../(Speacies_list)/${item.cate}`)}} style={{overflow:'hidden',marginRight:20,width:'47%',height:250,boxShadow:`0px 0px 3px ${theame.text}`,borderRadius:10}}>
          <Image resizeMode='stretch' source={item.img} style={{width:'100%',height:'50%'}}/>
          <View style={{padding:5,}}>

          <Text style={{fontSize:19,color:theame.text,}}>{item.name}</Text>
          <Text numberOfLines={2} style={{marginTop:4,color:theame.text,fontSize:13}}>{item.description}</Text>
          <View style={{alignItems:'flex-start',marginTop:2}}>

          <Text numberOfLines={2} style={{fontSize:13,color:'skyblue',marginTop:10,}}>Found {distance}</Text>
          </View>
          </View>
        </Pressable>

)}}
      />
    </SafeAreaView>
  )
}

export default Species

const styles = StyleSheet.create({})