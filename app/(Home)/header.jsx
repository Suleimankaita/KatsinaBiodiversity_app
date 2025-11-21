import { Colors } from '@/constants/Colors'
import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import React, { useEffect, useState, memo } from 'react'
import { Pressable, StyleSheet, Text, TextInput, View, Dimensions, TouchableOpacity, Modal, Button } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import "../../global.css";
import * as DocumentPicker from 'expo-document-picker';
import Theame from '@/hooks/theame'; 
import Section_1 from "./Section_1"
import Tenso from "./tenso"
import { useDispatch } from 'react-redux';

const Header = ({ search, setsearch }) => {
  const arrs=['Plants  🌻',"Birds  🦅","Seeds  🌱"]
  const { height, width } = Dimensions.get('screen')
  const [select, setselect] = useState(arrs[0])
  const { theame, colorsh } = Theame()
  const [picker, setpicker] = useState(false)
  const [ts, setts] = useState(false)
  const text = "What would you like to learn About ? "
  const [write, setwrite] = useState(null)
  const [index, setindex] = useState(0)
  const [imgs, setimgs] = useState('')
  const [ismove, setismove] = useState(true)

  let cleartime;

  useEffect(() => {
    cleartime = setInterval(() => {
      setindex(prv => prv + 1)
      if (text.length > index) {
        setwrite(text.substring(0, index))
      } else if (index > text.length) {
        setismove(false)
        clearInterval(cleartime)
      }
    }, 1);
    return () => clearInterval(cleartime)
  }, [index, ismove])

  const imgpicker = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      alert('Sorry, we need media library permissions to make this work!');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });
    if (!result.canceled) {
      setimgs(result.assets[0].uri);
      setpicker(false)
      setTimeout(() => {
        
        setts(true)
      }, 1000);
    }
  }

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync()
    if (status !== "granted") return alert("sorry we dont have permission to access your camera")
    const result = await ImagePicker.launchCameraAsync({
      aspect: [4, 3],
      allowsEditing: true,
      quality: 1
    }) 
    if (!result.canceled) {
      setimgs(result.assets[0].uri)
      setpicker(false)
      setTimeout(() => {
        
        setts(true)
      }, 1000);
    }
  }

  const veiws = (
    <View style={{width:'80%',flexDirection:'row',gap:10}}>
      {arrs.map((res, _) => (
        <Pressable 
          onPress={() => setselect(res)} 
          style={{minWidth:'25%',backgroundColor:res==select?"rgba(1, 162, 255, 0.745)":"rgb(225, 224, 224)",height:40,alignItems:'center',borderRadius:10,justifyContent:'center'}} 
          key={_}>
            <Text style={{color:res===select?'white':'black'}}>{res}</Text>
        </Pressable>
      ))}
    </View>
  )

  return (
    <View>
      {search.length ? (
        <View style={{width:'100%',height:300,backgroundColor:theame.background,justifyContent:'center',alignItems:'center'}}>
          <Text style={{color:theame.text,textAlign:'left',justifyContent:'flex-start',width:"80%",marginVertical:5}}>Welcome suleiman</Text>
          <Text style={{fontSize:25,fontWeight:500,width:'80%',marginVertical:5,color:theame.text}}>{write}{ismove?"|":null} </Text>
          <View style={{marginVertical:10,width:"80%",justifyContent:'center',alignItems:'flex-start',color:theame.text}}>
            <View style={{flexDirection:'row',justifyContent:'space-evenly',gap:3}}>
              <Pressable style={{width:'80%',borderRadius:10,height:40,justifyContent:'space-between',padding:1,backgroundColor:'whitesmoke',flexDirection:'row'}}>
                <MaterialIcons name='search' size={25} style={{position:'relative',top:5}}/>
                <TextInput placeholderTextColor={theame.text} value={search} onChangeText={setsearch} placeholder='Search' style={{width:"100%",height:"100%",paddingHorizontal:5}}/>
              </Pressable>
              <TouchableOpacity onPress={() => setpicker(true)}>
                <MaterialIcons color={theame.text} name='image' size={25} style={{position:'relative',top:5}}/>
              </TouchableOpacity>
            </View>
          </View>
          {veiws}
        </View>
      ) : (
        <>
          <View style={{width:'100%',height:300,backgroundColor:theame.background,justifyContent:'center',alignItems:'center'}}>
            <Text style={{color:theame.text,textAlign:'left',justifyContent:'flex-start',width:"80%",marginVertical:5}}>Welcome suleiman</Text>
            <Text style={{fontSize:25,fontWeight:500,width:'80%',marginVertical:5,color:theame.text}}>{write}{ismove?"|":null} </Text>
            <View style={{marginVertical:10,width:"80%",justifyContent:'center',alignItems:'flex-start',color:theame.text}}>
              <View style={{flexDirection:'row',justifyContent:'space-evenly',gap:3}}>
                <Pressable style={{width:'80%',borderRadius:10,height:40,justifyContent:'space-between',padding:1,backgroundColor:'whitesmoke',flexDirection:'row'}}>
                  <MaterialIcons name='search' size={25} style={{position:'relative',top:5}}/>
                  <TextInput placeholderTextColor={theame.text} value={search} onChangeText={setsearch} placeholder='Search' style={{width:"100%",height:"100%",paddingHorizontal:5}}/>
                </Pressable>
                <TouchableOpacity onPress={() => setpicker(true)}>
                  <MaterialIcons color={theame.text} name='image' size={25} style={{position:'relative',top:5}}/>
                </TouchableOpacity>
              </View>
            </View>
            {veiws}
          </View>
          <Section_1 {...{search,setsearch,select}}/>
        </>
      )}

      {/* Modal for preview */}
      <Modal transparent animationType='slide' visible={ts}>
        <View style={{flex:1,backgroundColor:'rgba(60, 60, 60, 0.159)'}}>
          <View style={{marginTop:'7%',flex:1,backgroundColor:'white'}}>
            <View style={{alignItems:'flex-end',padding:20}}>
              <Pressable onPress={()=>{
                setts(prv=>!prv)
                setimgs('')
              }}>
                <MaterialIcons name='close' size={20} color={"tomato"}/>
              </Pressable>
            </View>
            <Tenso uri={imgs}/>
          </View>
        </View>
      </Modal>

      {/* Modal for picking image */}
      <Modal transparent visible={picker} animationType='slide'>
        <View style={{marginTop:height/1.3,flex:1,backgroundColor:'rgba(60, 60, 60, 0.159)'}}>
          <View style={{flex:1,backgroundColor:'white', justifyContent:'center'}}>
            <Button title='📂 Pick an Image' style={{marginTop: 10,
    backgroundColor: "#4CAF50",
    padding: 10,
    borderRadius: 6,
    alignItems: "center",
    width: 200,}} onPress={imgpicker} />
            <Button style={{marginTop: 10,
    backgroundColor: "#4CAF50",
    padding: 10,
    borderRadius: 6,
    alignItems: "center",
    width: 200,}} title='📷 Take Photo' onPress={takePhoto} />
          </View>
        </View>
      </Modal>
    </View>
  )
}

export default memo(Header)

const styles = StyleSheet.create({})
