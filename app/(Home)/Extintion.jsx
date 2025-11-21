import { StyleSheet, Text, View,Animated,Image,FlatList,useWindowDimensions, SafeAreaView,ScrollView, Pressable, Platform } from 'react-native';
import React, { useEffect } from 'react';
import Img1 from "../../assets/images/bg_1.jpeg";
import Img2 from "../../assets/images/Mood.jpeg";
import { parseISO,formatDistanceToNow } from 'date-fns';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Birds } from '../db/Birds';
import { useRouter } from 'expo-router';
import Theame from '@/hooks/theame';
import { useDispatch } from 'react-redux';
import { setroute } from '@/component/Features/Funcslice';
const Section_1 = ({search}) => {

    const widths=useWindowDimensions().width
    const height=useWindowDimensions().height
    const router=useRouter()
    const {theame,colorsh}=Theame()
   
    const refetch=()=>{
        return Birds.length
    }

    const dispatch=useDispatch()

    return (
         <View style={{width:'100%',height:250,marginVertical:10}}>
            <Text style={{fontSize:20,margin:20,color:theame.text}}>Extinction Species</Text>
         <FlatList
         data={Birds}
        // snapToInterval={20}
        scrollEventThrottle={widths}
        snapToAlignment='start'
        onEndReached={refetch}
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        containerStyle={{ flexGrow: 1, paddingHorizontal: 10 ,flexDirection: 'row'}}
        horizontal={true}
        style={{width:'100%',maxHeight:250}}
        renderItem={({item:res})=>{
            const fomart_date=parseISO(res.date)
                        const distance=formatDistanceToNow(fomart_date);
            return(
    
    <Pressable onPress={()=>{
        dispatch(setroute(res.name))
        router.push(res.name)}} style={{overflow:'hidden',width:widths/1.2,maxWidth:Platform.OS==="web"?widths/2:'300',height:Platform.OS==="web"?height/5:"50%",borderRadius:10,boxShadow:`0px 0px 2px ${theame.text}`,flexDirection:'row',marginHorizontal:20,justifyContent:'space-between',}}>
        <Image progressiveRenderingEnabled source={res.img} style={{width:'30%',height:'100%'}} resizeMode='stretch'/>
    
        <View style={{height:'100%',justifyContent:'center',alignItems:'flex-start'}}>
        <Text style={{color:theame.text}}>{res.name}</Text>
        <View style={{flexDirection:'row',alignItems:'center',gap:2}}>

        <Text style={{fontSize:12,color:'rgb(177, 174, 174)'}}>Last found :</Text>
        <Text style={{fontSize:12,color:'rgba(10, 177, 254, 0.775)'}}>{distance} ago</Text>

    </View>
    </View>
    </Pressable>
    
)}}
         />
         
         </View>
      
  )
}

export default Section_1

const styles = StyleSheet.create({})