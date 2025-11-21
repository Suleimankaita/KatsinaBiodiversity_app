
import { Ionicons } from '@expo/vector-icons';
import * as location from "expo-location";
import React, { useEffect, useRef, useState } from 'react';
import { Image, SafeAreaView, StyleSheet, Text, TouchableOpacity,View } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE, UrlTile } from "react-native-maps";
import Goat from "../../assets/images/animals_four_leg/akuyar.jpeg";
import Birth from "../../assets/images/birds/1.jpeg";
import Flower from "../../assets/images/flowers/fl2.jpeg";
import Seed from "../../assets/images/seeds/seed1.jpeg";
import Tree from "../../assets/images/trees/forest_tree.jpeg";
import Theames from '../../hooks/theame';
const Speacies_map = ({name,img,description,plant_longtitude,plant_latitude,arr}) => {

   const [latitude, setLatitude]=useState(12.93234055237566);
   const [longitude, setLongitude]=useState(7.605058750318201);
   const [speed,setspeed]=useState(0)
const mapRef = useRef(null);

  useEffect(()=>{
    console.log('arr',arr)
    console.log('name',name)
    console.log('img',img)
    console.log('description',description)
    const mas=async()=>{
      try{

        const {status}=await location.requestForegroundPermissionsAsync();
        if(status!=='granted')return alert('we dont have permission to access location')
        const getlong=await location.watchPositionAsync({
          accuracy:location.Accuracy.High,
          timeInterval:1000,
          distanceInterval:1
        },
        (position)=>{

          const {latitude,longitude,speed}=position.coords;
          setLatitude(latitude)
          setLongitude(longitude)
          setspeed(Math.round(speed))
        }
      )
        console.log(latitude,longitude)
      }catch(err){
        alert(err.message)
      }
    }

    mas()

  },[])

    const centerOnUser = () => {
    if (mapRef.current && latitude && longitude) {
      mapRef.current.animateToRegion({
        latitude: latitude,
        longitude: longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }, 1000);
    }
  };


  const plants=[
    {
      id:0,
      name:"Baobab Tree",
      description:"A large tree that stores water in its trunk. Found in dry areas.",
      latitude:12.9922,
      longitude:7.6006,
      img:Tree
    },
    {
      id:1,
      name:"flower",
      description:"A large tree that stores water in its trunk. Found in dry areas.",
      latitude:12.9822,
      longitude:7.6206,
      img:Flower
    },
    {
      id:2,
      name:"Bird",
      description:"A large tree that stores water in its trunk. Found in dry areas.",
      latitude:12.9838,
      longitude:7.6106,
      img:Birth
    },
    {
      id:2,
      name:"Seed",
      description:"Rice seed",
      latitude:12.9722,
      longitude:7.6106,
      img:Seed
    },
  ]
// const mt=Math.floor(Math.random()*2)
  const View=(
    // plants.map((res,_)=>(
      <Marker coordinate={{ latitude:12.93234055237566+0.01,
        longitude:7.605058750318201+.001}} title={name} description={description}>
        <Image source={arr[0].img} style={{width:30,height:30,borderRadius:30}} resizeMode="stretch"/>
      </Marker>
    // ))
  )


  return (
    <SafeAreaView style={{flex:1,}}>
      <MapView
       ref={mapRef}
      provider={PROVIDER_GOOGLE}
      style={StyleSheet.absoluteFill}
      showsUserLocation={true}
      focusable

      initialRegion={{
        latitude,
        longitude,
       latitudeDelta: 0.01,
      longitudeDelta: 0.01,
      }}
      >
        <UrlTile
    urlTemplate="https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
    maximumZ={17}
    />
    {/* <View style={{:"center"}} > */}
      {speed>0&&
    <Text style={{position:'absolute',top:'8%',left:'30%'}}>speed{speed}</Text>
      }
    {/* <Text style={{position:'absolute',top:'10%',left:'30%'}}>longitude{longitude}</Text> */}
    {/* <Text style={{position:'absolute',top:'12%',left:'30%'}}>latitude{latitude}</Text>  */}
    {/* </View>

        <Marker
          coordinate={{
            latitude:latitude+0.01,
        longitude
          }}
            description='Goat'
            >

            <Image source={Goat} style={{width:30,height:30,borderRadius:30}} resizeMode="stretch"/>
            </Marker>
       
       
            {/* <MapDirection
            destination={{latitude:12.9882,longitude:7.6174}}
            // apikey="AIzaSyCvnIG6Ao_yMR-p8VCLECwFRmpkICoCRMY"
            origin={{latitude,longitude}}
            strokeWidth={3}
            strokeColor="blue"
            optimizeWaypoints={true}
            onError={(errorMessage)=>console.log('error',errorMessage)}
            /> */}
            <Marker
              coordinate={{
                latitude,
            longitude
              }}
                description='Suleiman'
    
                // image={arr[0].img}
                />

            {View}
             <TouchableOpacity style={{top:'70%',left:'90%'}} onPress={centerOnUser}>
            <Ionicons name="navigate" size={28} color="tomato" />
          </TouchableOpacity>
      </MapView>
    </SafeAreaView>
  )
}

export default Speacies_map

const styles = StyleSheet.create({})