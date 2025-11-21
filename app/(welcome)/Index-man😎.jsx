import { StyleSheet, Text, View,SafeAreaView,ImageBackground, Image, Pressable,Animated,Easing,Dimensions, TouchableOpacity,Modal, ScrollView ,Keyboard,Platform,KeyboardAvoidingView} from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import img from '../../assets/images/trees/forest_tree.jpeg'
import img2 from '../../assets/images/bg_1.jpeg'
import { BlurView } from 'expo-blur'
import { TextInput } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'
import { Link } from 'expo-router'
// import Animated from 'react-native-reanimated'
import Entypo from '@expo/vector-icons/Entypo';
import Img from "../../assets/images/animals_four_leg/logo.jpg"
import { useRouter } from 'expo-router'

const Welcome = () => {

  const router=useRouter();
  const {height,width}=Dimensions.get('screen');
  const value=useRef(new Animated.Value(1)).current;
  const [visible,setvisible]=useState(false)
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [password_shown,setpassword_shown]=useState(false)
  const [keyboardDidHide,setkeyboardDidHide]=useState(false)
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const scrolltoTop=useRef(null)



  useEffect(() => {


        const showSubscription = Keyboard.addListener('keyboardDidShow', () => {
          setKeyboardVisible(true);
          scrolltoTop.current.scrollTo({x:0,y:0,animated:true})
        });
        const hideSubscription = Keyboard.addListener('keyboardDidHide', () => {
          setKeyboardVisible(false);
        });

    return () => {
      scrolltoTop.current=null
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  useEffect(()=>{
    Animated.loop(

      Animated.timing(value,{
        toValue:2,
        useNativeDriver:true,
        // delay:,
        duration:1000,
        easing:Easing.ease
      })
    ).start()
  },[])
  useEffect(()=>{

      Animated.timing(value,{
        toValue:1,
        useNativeDriver:true,
        // delay:,
        duration:1000,
        easing:Easing.ease
      }).start()
  },[])

      const rot=value.interpolate({
        inputRange:[0,1],
        outputRange:["0deg","360deg"]
      })
    
      const top=value.interpolate({
        inputRange:[0,1],
        outputRange:[0,height/3]
      })
    

  return (
      <ImageBackground  source={img} style={{flex:1}} resizeMode='cover'>
        <SafeAreaView style={{flex:1,backgroundColor:'rgba(0, 0, 0, .20)',justifyContent:'flex-end'}}>
          <View style={{position:'absolute',top:'50%',alignItems:'center',width:'100%'}}>
            {/* <Animated.View style={{position:'relative',width:74,height:74,backgroundColor:'white',justifyContent:'center',alignItems:'center',borderRadius:100}}> */}

            {/* <Animated.View style={{position:'absolute',width:74,height:74,borderWidth:2,borderTopColor:'tomato',borderBottomColor:'rgb(0,1002,100)',borderRightColor:'transparent',borderLeftColor:'transparent',borderRadius:100,transform:[{rotateZ:rot}]}}/> */}
            {/* </Animated.View> */}
          </View>
      <Animated.View style={{alignItems:'center',justifyContent:'flex-end',position:'relative',top:'-10%'}}>
 {/* <Animated.View style={{position:'relative',width:74,height:74,backgroundColor:'white',justifyContent:'center',alignItems:'center',borderRadius:100}}> */}

            {/* <Animated.View style={{position:'absolute',width:74,height:74,borderWidth:2,borderTopColor:'tomato',borderBottomColor:'rgb(0,1002,100)',borderRightColor:'transparent',borderLeftColor:'transparent',borderRadius:100,transform:[{rotateZ:rot}]}}/> */}
        <Image source={Img} resizeMode='stretch' style={{width:100,height:100,borderRadius:50,position:'relative',top:'-7%'}} />
            {/* </Animated.View> */}
      <Text style={{fontSize:25,color:'white',position:'relative',top:'-3%',width:'90%',textAlign:'center'}}>Welcome to Katsina Biodiversity</Text>

      <TouchableOpacity onPress={()=>setvisible(true)} style={{marginVertical:10,width:"90%",height:50,backgroundColor:'rgb(0,1002,100)',alignItems:'center',justifyContent:'center',borderRadius:20}}>
        <Text style={{color:'white',}}>Log in</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={()=>router.replace('Registration')} style={{width:"90%",height:50,backgroundColor:'tomato',alignItems:'center',justifyContent:'center',borderRadius:20}}>
        <Text style={{color:'white',}}>Create Account</Text>
      </TouchableOpacity>
    
      </Animated.View>
    
      <Modal visible={visible} transparent animationType='slide' >

        <ScrollView ref={scrolltoTop} style={{marginTop:keyboardVisible? height/3:Platform.OS==="android"?height/2.5:height/2,backgroundColor:'rgb(43, 42, 42)',width:"100%",height:keyboardVisible? "90%":'70%',}} contentContainerStyle={{justifyContent:'flex-start'}}  automaticallyAdjustKeyboardInsets scrollEnabled={false} >
        
        <KeyboardAvoidingView   keyboardVerticalOffset={100}   behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>


      <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'flex-end',margin:10}}>
    <Text style={{color:'white',fontSize:20}}>Sign In</Text>
    <Pressable onPress={()=>setvisible(prv=>!prv)}>

      <MaterialIcons name={"arrow-downward"} size={30} color={'white'}/>
    </Pressable>
      </View>
      <View style={{flex:1,alignItems:'center',justifyContent:'center',marginTop:20}}>

      <View style={{alignItems:'center',flexDirection:'row',borderBlockColor:'solid',borderColor:'white',borderWidth:1,height:50,padding:10,width:'80%',marginVertical:20,borderRadius:15}}>
      <MaterialIcons name='person' color={'white'} size={20} />
     <TextInput
  value={username}
  onChangeText={setUsername}
  style={{fontSize:16,color:'white',height:100,width:'88%',marginLeft:4}}
  placeholder='username'
  placeholderTextColor={'white'}
/>
      </View>
     
      <View style={{alignItems:'center',flexDirection:'row',borderBlockColor:'solid',borderColor:'white',borderWidth:1,height:50,padding:10,width:'80%',marginVertical:2,borderRadius:15}}>
      <MaterialIcons name='lock' color={'white'} size={20} />
     

<TextInput
  value={password}
  onChangeText={setPassword}
  secureTextEntry={password_shown}
  autoCapitalize='none'
  style={{fontSize:16,color:'white',height:50,width:'85%',marginLeft:4}}
  placeholder='password'
  placeholderTextColor={'white'}
/>

      <Pressable onPress={()=>setpassword_shown(prv=>!prv)} style={{marginLeft:5}}>
    {password_shown ? (
      <MaterialIcons name={'remove-red-eye'} color={'white'} size={20} />

    ):(
      <Entypo name="eye-with-line"  color={'white'} size={20} />
    )}
      </Pressable>

      </View>
     <TouchableOpacity  style={{height:50,width:'50%',alignItems:'center',justifyContent:'center',borderRadius:10,backgroundColor:'rgb(94, 175, 246)',marginVertical:20,marginTop:30}}>
      <Text style={{color:'white'}}>Login</Text>
      </TouchableOpacity>
      </View>

      <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginVertical:10,marginHorizontal:20}}>
       <Link href="./(Register)/Register" style={{color:'rgb(94, 175, 246)',fontSize:16,marginLeft:5}}><Text>Register</Text></Link>
      <Link href="/forgot" style={{color:'rgb(94, 175, 246)',fontSize:16,marginLeft:5}}><Text>forgot password</Text></Link>
      </View>

        </KeyboardAvoidingView>
        </ScrollView>
      
        {/* </View> */}

      </Modal>
        </SafeAreaView>
      </ImageBackground>
  )
}

export default Welcome

const styles = StyleSheet.create({})