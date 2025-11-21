import { ScrollView,StyleSheet, Text, View,Animated, Easing,Image, Pressable } from 'react-native'
import React,{useState,useEffect} from 'react'
import Img from "../../../assets/images/animals_four_leg/logo.jpg"
import Form_1 from './form_1'
import Form_2 from './form_2'
import Form_3 from './form_3'
import Form_4 from './form_4'
import Otp from './otp'
import AsyncStorage from '@react-native-async-storage/async-storage'
import {useRegsMutation,useLoginMutation} from '../../../component/Features/api/Getslice'
import Loader from '../../Loader/loader'
import { router } from 'expo-router'

const Registration = () => {

  const [Registration,{isLoading:isRegsLoading,isSuccess:isRegsSuccess,isError,error}]=useRegsMutation()
  const [Login,{isLoading:isLogsLoading,isSuccess:isLogsSuccess,isError:isLogsError,error:logerror}]=useLoginMutation()
  const pageNum=[1,2,3,4,5];
  const [page_pagination,setpage_pagination]=useState(0)
  const [firstname,setfirstname]=useState('')
  const [lastname,setlastname]=useState('')
  const [phone,setphone]=useState('')
  const [email,setemail]=useState('')
  const [state,setstate]=useState('')
  const [localGov,setlocalGov]=useState('')
  const [username,setusername]=useState('')
  const [password,setpassword]=useState('')
  const [otp,setotp]=useState('')
  const [street_name,setstreet_name]=useState('')
  const [select,setselect]=useState(pageNum[0])
  const value=new Animated.Value(0)
  const [form,setform]=useState([<Form_1 />,<Form_2/>,<Form_3/>,<Form_4/>,<Otp/>])
  const correct=1234;

  const [iscorrect,setiscorrect]=useState(false)
  const [content,setContent] = useState(null)  // ✅ fixed

  useEffect(()=>{
    const ms=async()=>{
     try {
  const getItem = await AsyncStorage.getItem('details')

  // Only try JSON.parse if it's valid JSON
  let mw = {}
  if (getItem) {
    try {
      mw = JSON.parse(getItem)
    } catch (err) {
      console.warn("Invalid JSON stored in AsyncStorage:", getItem)
      await AsyncStorage.removeItem('details') // clear the bad data
    }
  }

  if (mw) {
    setfirstname(mw?.firstname || '')
    setlastname(mw?.lastname || '')
    setphone(mw?.phone || '')
    setemail(mw?.email || '')
    setstate(mw?.state || '')
    setlocalGov(mw?.LocalGov || '')
    setusername(mw?.Username || '')
    setpassword(mw?.Password || '')
    setotp(Number(mw?.otp) || 0)
    setiscorrect(mw?.otp || false)
  }
} catch (err) {
  alert("AsyncStorage error: " + err.message)
}

    }
    let cleartime= setInterval(() => {
      ms()
    }, 100);
    return ()=>clearInterval(cleartime)
  },[])

  useEffect(()=>{
    Animated.loop(
      Animated.timing(value,{
        toValue:1,
        duration:1000,
        useNativeDriver:true,
        easing:Easing.linear
      })
    ).start()
  },[page_pagination,value])

  const rotate=value.interpolate({
    inputRange:[0,1],
    outputRange:["0deg","360deg"],
  })

  useEffect(()=>{
    if(isRegsLoading){
      setContent(<Loader/>)
    }else if(isRegsSuccess){
      setContent(null)
      alert('Registration successful please login')
    }else if(isError){
      setContent(null)

      alert(error?.data?.message||error?.error)
    }
  },[isRegsLoading,isRegsSuccess,isError,error])

  useEffect(()=>{
    if(isLogsLoading){
      setContent(<Loader/>)
    }else if(isLogsSuccess){
      setContent(null)
      alert('Login successful You will receive an otp on your email')
      setpage_pagination(prv=>prv+=1)
                  setselect(prv=>prv+=1)
    }else if(isLogsError){
      setContent(null)

      alert(logerror?.data?.message||logerror?.error)
    }
  },[isLogsLoading,isLogsSuccess,isLogsError,logerror])

  const view=(
    <View style={{width:'100%',justifyContent:'center',alignItems:'center',flexDirection:'row',marginTop:30,gap:15,}}>
      {
        pageNum.map((res,index)=>(
          <View key={index} style={{width:50,height:50,borderRadius:50,backgroundColor:res<=select?'rgba(1, 162, 255, 1)':'white',gap:10,justifyContent:'center',alignItems:'center'}}>
            {index < pageNum.length-1 &&  // ✅ fixed condition
              <View style={{position:'absolute',width:20,height:10,backgroundColor:res<select?'rgba(1, 162, 255, 0.745)':null,left:"90%"}}/>
            }
            <Text style={{color:res<=select?'white':'black'}}>{res}</Text>
          </View>
        ))
      }
    </View>
  )

  return (
    <View style={{gap:10,flex:1,backgroundColor:'white'}}>
      {view}
      <Animated.View style={{alignItems:'center',justifyContent:'center',marginVertical:20,position:'relative'}}>
        <Image source={Img} style={{width:100,height:100,borderRadius:100}} />
        <Animated.View style={{width:100,height:100,borderWidth:2,borderTopColor:'rgba(1, 162, 255, 0.745)',position:'absolute',borderBottomColor:'tomato',borderRightColor:'green',borderRadius:50,justifyContent:'center',alignItems:'center',transform:[{rotate}]}}></Animated.View>
      </Animated.View>

      {content}

      <ScrollView style={{height:'70%'}} automaticallyAdjustKeyboardInsets keyboardDismissMode='interactive'>
        {form[page_pagination]}
      </ScrollView>

      <View style={{flexDirection:'row',position:'relative',top:'-7%',justifyContent:'space-between',marginHorizontal:20}}>
        {select>1&&
        <Pressable onPress={()=>{
          setpage_pagination(prv=>prv-=1)
          setselect(prv=>prv-=1)
        }}>
          <Text>Back</Text>
        </Pressable>
        }

        {firstname.length&&lastname&&select===1?(
          <Pressable onPress={()=>{
            setpage_pagination(prv=>prv+=1)
            setselect(prv=>prv+=1)
          }}>
            <Text>Next</Text>
          </Pressable>
        )
        :phone&&email&&select===2?(
          <Pressable onPress={()=>{
            setpage_pagination(prv=>prv+=1)
            setselect(prv=>prv+=1)
          }}>
            <Text>Next</Text>
          </Pressable>
        )
        :state&&localGov&&select===3?(
          <Pressable onPress={()=>{
            setpage_pagination(prv=>prv+=1)
            setselect(prv=>prv+=1)
          }}>
            <Text>Next</Text>
          </Pressable>
        )
        :username&&password&&select===4?(
          <Pressable onPress={async()=>{
            try{
              console.log(username,password,firstname,lastname,state,localGov,street_name,phone,email)
              const regs=await Registration({username,password,firstname,lastname,state,localGov,street_name,phone,email}).unwrap();
              console.log(regs)
              if(regs.message==="Registration successful"){
                const logs=await Login({username,password,firstname,lastname,state,localGov,street_name,phone,email}).unwrap();
                if(logs.message==="Login successful"){
                  // setpage_pagination(prv=>prv+=1)
                  // setselect(prv=>prv+=1)
                } 
              }
            }
            catch(err){
              alert(err?.data?.message||err?.error)
              console.log(err?.data?.message||err?.error)
            }
          }}>
            <Text>Login</Text>
          </Pressable>
        ):iscorrect?(
          <Pressable onPress={()=>{
            // setpage_pagination(prv=>prv+=1)
            // setselect(prv=>prv+=1)
          }}>
            <Text>Submit</Text>
          </Pressable>
        ):null}
      </View>
    </View>
  )
}

export default Registration

const styles = StyleSheet.create({})
