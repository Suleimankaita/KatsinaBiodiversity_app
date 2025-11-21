import { Colors } from '@/constants/Colors'
import React,{useState,useEffect} from 'react'
import { View,SafeAreaView, ScrollView, StyleSheet, useColorScheme,RefreshControl } from 'react-native'
import All_cate from '../(Home)/All_cate'
import Extintion from '../(Home)/Extintion'
import Header from "../(Home)/header"
import Search from '../(Home)/Search_home'
import Theame from '@/hooks/theame'
const index = () => {

  const {theame,colorsh}=Theame()
// const colorsh=useColorScheme();
// const theame=colorsh==="dark"?Colors.dark:Colors.light 
const [search,setsearch]=useState('')
const [refresh,setrefresh]=useState(false)

  const refreshs=()=>{
      setrefresh(true)
    setTimeout(() => {
      setrefresh(false)
    }, 1000);
  }

  return (

    <ScrollView refreshControl={
      <RefreshControl
        refreshing={refresh}
        onRefresh={refreshs}
        colors={[theame.text]}
        progressBackgroundColor={theame.background}/>
    } showsVerticalScrollIndicator={false}   style={{backgroundColor:theame.background,flex:1}}
    >
      <SafeAreaView style={{flex:1,marginBottom:"5%",backgroundColor:theame.background}}>
      <Header {...{search,setsearch}}/>
     {search.length?<Search {...{search,setsearch}}/>:(
      <>
       <Extintion {...{search,setsearch}}/> 
      <All_cate {...{search,setsearch}}/>
      </>
     )} 
      </SafeAreaView>
    </ScrollView>
  )

  
}

export default index



const styles = StyleSheet.create({})