// // // LiveNavigation.tsx
// // import React, { useEffect, useState, useRef } from "react";
// // import { StyleSheet, View, TextInput, Dimensions } from "react-native";
// // import MapView, { Marker, Polyline } from "react-native-maps";
// // import * as Location from "expo-location";

// // export default function LiveNavigation() {
// //   const [region, setRegion] = useState<any>(null);
// //   const [destination, setDestination] = useState<any>(null);
// //   const [routeCoords, setRouteCoords] = useState<any[]>([]);
// //   const [search, setSearch] = useState("");
// //   const mapRef = useRef<MapView>(null);

// //   // Watch user location in real-time
// //   useEffect(() => {
// //     (async () => {
// //       let { status } = await Location.requestForegroundPermissionsAsync();
// //       if (status !== "granted") return;

// //       await Location.watchPositionAsync(
// //         {
// //           accuracy: Location.Accuracy.High,
// //           timeInterval: 1000, // update every 1s
// //           distanceInterval: 2, // update every 2 meters
// //         },
// //         (loc) => {
// //           const coords = {
// //             latitude: loc.coords.latitude,
// //             longitude: loc.coords.longitude,
// //             latitudeDelta: 0.01,
// //             longitudeDelta: 0.01,
// //           };
// //           setRegion(coords);
// //           mapRef.current?.animateToRegion(coords, 1000);
// //         }
// //       );
// //     })();
// //   }, []);

// //   // Search destination using Google Places API
// //   const searchLocation = async () => {
// //     if (!search) return;
// //     const apiKey = "AIzaSyCvnIG6Ao_yMR-p8VCLECwFRmpkICoCRMY"; // replace with real key
// //     const url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${search}&key=${apiKey}`;

// //     let response = await fetch(url);
// //     let data = await response.json();
// //     if (data.results.length > 0) {
// //       const loc = data.results[0].geometry.location;
// //       setDestination({ latitude: loc.lat, longitude: loc.lng });
// //       getDirections(loc.lat, loc.lng);
// //     }
// //   };

// //   // Fetch directions
// //   const getDirections = async (destLat: number, destLng: number) => {
// //     const apiKey = "AIzaSyCvnIG6Ao_yMR-p8VCLECwFRmpkICoCRMY";
// //     const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${region.latitude},${region.longitude}&destination=${destLat},${destLng}&key=${apiKey}`;

// //     let response = await fetch(url);
// //     let data = await response.json();
// //     if (data.routes.length) {
// //       const points = decodePolyline(data.routes[0].overview_polyline.points);
// //       setRouteCoords(points);
// //     }
// //   };

// //   // Decode polyline from Google
// //   const decodePolyline = (t: string) => {
// //     let points = [];
// //     let index = 0,
// //       lat = 0,
// //       lng = 0;

// //     while (index < t.length) {
// //       let b,
// //         shift = 0,
// //         result = 0;
// //       do {
// //         b = t.charCodeAt(index++) - 63;
// //         result |= (b & 0x1f) << shift;
// //         shift += 5;
// //       } while (b >= 0x20);
// //       let dlat = result & 1 ? ~(result >> 1) : result >> 1;
// //       lat += dlat;

// //       shift = 0;
// //       result = 0;
// //       do {
// //         b = t.charCodeAt(index++) - 63;
// //         result |= (b & 0x1f) << shift;
// //         shift += 5;
// //       } while (b >= 0x20);
// //       let dlng = result & 1 ? ~(result >> 1) : result >> 1;
// //       lng += dlng;

// //       points.push({ latitude: lat / 1e5, longitude: lng / 1e5 });
// //     }
// //     return points;
// //   };

// //   if (!region) return null;

// //   return (
// //     <View style={styles.container}>
// //       <MapView ref={mapRef} style={styles.map} region={region}>
// //         {/* Current location marker */}
// //         <Marker coordinate={region} title="You are here" pinColor="blue" />

// //         {/* Destination marker */}
// //         {destination && <Marker coordinate={destination} title="Destination" />}

// //         {/* Route */}
// //         {routeCoords.length > 0 && (
// //           <Polyline coordinates={routeCoords} strokeWidth={5} strokeColor="blue" />
// //         )}
// //       </MapView>

// //       {/* Search box */}
// //       <TextInput
// //         style={styles.searchBox}
// //         placeholder="Search location..."
// //         value={search}
// //         onChangeText={setSearch}
// //         onSubmitEditing={searchLocation}
// //       />
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: { flex: 1 },
// //   map: { width: Dimensions.get("window").width, height: Dimensions.get("window").height },
// //   searchBox: {
// //     position: "absolute",
// //     top: 50,
// //     width: "90%",
// //     alignSelf: "center",
// //     backgroundColor: "#fff",
// //     padding: 10,
// //     borderRadius: 10,
// //     elevation: 5,
// //   },
// // });
// import React, { useEffect, useState } from "react";
// import { StyleSheet, View, Dimensions, Text, Button, Platform, Alert } from "react-native";
// import MapView, { Marker, Callout, PROVIDER_GOOGLE } from "react-native-maps";
// import MapViewDirections from "react-native-maps-directions";
// import * as Location from "expo-location";

// // IMPORTANT: Replace with your actual API key
// const GOOGLE_MAPS_APIKEY = "AIzaSyCvnIG6Ao_yMR-p8VCLECwFRmpkICoCRMY";

// // Example species/environment dataset
// const pointsOfInterest = [
//   { id: 1, title: "Baobab Tree", description: "A large tree that stores water in its trunk. Found in dry areas.", latitude: 12.9922, longitude: 7.6006 },
//   { id: 2, title: "Elephant Habitat", description: "Savannah area where elephants are often seen grazing.", latitude: 12.5, longitude: 7.8 },
//   { id: 3, title: "River Bank", description: "A natural water source that supports fish and local plants.", latitude: 12.75, longitude: 7.4 },
//   { id: 4, title: "Lion Territory", description: "Grassland where lions are known to roam.", latitude: 12.7, longitude: 7.55 },
//   { id: 5, title: "Acacia Tree", description: "Common savannah tree that provides shade and food for giraffes.", latitude: 12.8, longitude: 7.7 },
//   { id: 6, title: "Wetland Area", description: "Swampy region rich in biodiversity and bird species.", latitude: 12.6, longitude: 7.3 },
//   { id: 7, title: "Giraffe Spotting Zone", description: "Area where giraffes feed on tall trees.", latitude: 12.55, longitude: 7.65 },
//   { id: 8, title: "Hippo Pool", description: "Freshwater pool inhabited by hippopotamuses.", latitude: 12.45, longitude: 7.45 },
//   { id: 9, title: "Bird Sanctuary", description: "A safe zone for migratory and native birds.", latitude: 12.95, longitude: 7.5 },
//   { id: 10, title: "Cactus Field", description: "Dry land with desert vegetation and cactus plants.", latitude: 12.4, longitude: 7.7 },
//   { id: 11, title: "Monkey Grove", description: "Forest patch where monkeys are commonly found.", latitude: 12.52, longitude: 7.52 },
//   { id: 12, title: "Medicinal Plant Area", description: "Home to plants used in traditional medicine.", latitude: 12.88, longitude: 7.68 },
// ];

// export default function App() {
//   const [location, setLocation] = useState(null);
//   const [destination, setDestination] = useState(null);
//   const [errorMsg, setErrorMsg] = useState(null);

//   useEffect(() => {
//     (async () => {
//       // Check if Google Maps API key is set
//       if (GOOGLE_MAPS_APIKEY === "AIzaSyCvnIG6Ao_yMR-p8VCLECwFRmpkICoCRMY") {
//         setErrorMsg("Please set your Google Maps API key in the code");
//         return;
//       }

//       let { status } = await Location.requestForegroundPermissionsAsync();
//       if (status !== "granted") {
//         setErrorMsg("Permission to access location was denied");
//         return;
//       }

//       try {
//         let currentLocation = await Location.getCurrentPositionAsync({});
//         setLocation(currentLocation.coords);

//         // Live tracking
//         Location.watchPositionAsync(
//           { accuracy: Location.Accuracy.High, distanceInterval: 10 },
//           (loc) => setLocation(loc.coords)
//         );
//       } catch (error) {
//         setErrorMsg("Failed to get current location");
//         console.error(error);
//       }
//     })();
//   }, []);

//   if (errorMsg) {
//     return (
//       <View style={styles.center}>
//         <Text style={styles.errorText}>{errorMsg}</Text>
//         <Button 
//           title="Retry" 
//           onPress={() => setErrorMsg(null)} 
//         />
//       </View>
//     );
//   }

//   if (!location) {
//     return (
//       <View style={styles.center}>
//         <Text>Loading map...</Text>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>
//       <MapView
//         style={styles.map}
//         provider={PROVIDER_GOOGLE}
//         initialRegion={{
//           latitude: location.latitude,
//           longitude: location.longitude,
//           latitudeDelta: 0.0922,
//           longitudeDelta: 0.0421,
//         }}
//         showsUserLocation={true}
//         showsMyLocationButton={true}
//         followsUserLocation={true}
//       >
//         {/* Current Location Marker */}
//         <Marker
//           coordinate={{
//             latitude: location.latitude,
//             longitude: location.longitude,
//           }}
//           title="Your Location"
//           pinColor="blue"
//         />

//         {/* Loop all species/environment markers */}
//         {pointsOfInterest.map((point) => (
//           <Marker
//             key={point.id}
//             coordinate={{ latitude: point.latitude, longitude: point.longitude }}
//             title={point.title}
//             description={point.description}
//           >
//             <Callout>
//               <View style={{ width: 200, padding: 5 }}>
//                 <Text style={{ fontWeight: "bold", fontSize: 16, marginBottom: 5 }}>
//                   {point.title}
//                 </Text>
//                 <Text style={{ marginBottom: 10 }}>{point.description}</Text>
//                 <Button
//                   title="Navigate Here"
//                   onPress={() =>
//                     setDestination({
//                       latitude: point.latitude,
//                       longitude: point.longitude,
//                     })
//                   }
//                 />
//               </View>
//             </Callout>
//           </Marker>
//         ))}

//         {/* Draw Route if destination is set */}
//         {destination && (
//           <MapViewDirections
//             origin={location}
//             destination={destination}
//             apikey={GOOGLE_MAPS_APIKEY}
//             strokeWidth={4}
//             strokeColor="blue"
//             onError={(errorMessage) => {
//               Alert.alert("Routing Error", errorMessage);
//               console.error("Directions error:", errorMessage);
//             }}
//           />
//         )}
//       </MapView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { 
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center'
//   },
//   center: { 
//     flex: 1, 
//     alignItems: "center", 
//     justifyContent: "center",
//     padding: 20
//   },
//   map: {
//     width: Dimensions.get("window").width,
//     height: Dimensions.get("window").height,
//   },
//   errorText: {
//     color: 'red',
//     fontSize: 16,
//     marginBottom: 20,
//     textAlign: 'center'
//   }
// });


// import { StyleSheet, Text, View } from 'react-native'
// import React, { useState } from 'react'
// import MapView, { Marker, Callout, PROVIDER_GOOGLE } from "react-native-maps";nst 
// import MapViewDirections from "react-native-maps-directions";
// import * as location from "expo-location";
// export default function(){

//   const [latitude, setLatitude]=useState(0);
//   const [longitude, setLongitude]=useState(0);
//   const [speed, setspeed]=useState(0);

//   const GOOGLE_MAPS_APIKEY = "AIzaSyCvnIG6Ao_yMR-p8VCLECwFRmpkICoCRMY";

//   useEffect(() => {

//     const mas=async()=>{
//       try{

//         const {status}=await location.requestBackgroundPermissionsAsync()

//         if(status!=='granted')return alert('we dont have permission to access location')

//           const getloc=await location.getCurrentPositionAsync({
//             accuracy:location.Accuracy.High,
//             timeInterval:1,
//           })
//           const {latitude,longitude,altitude,speed,}=getloc.coords;

//           setLatitude(latitude)
//           setLongitude(longitude)
//           setspeed(speed)

//       }catch(err){
//         alert(err.message)
//       }
//     }
//     mas()

//   },[])

//   return (
//     <View style={{flex:1}}>
     
//       <MapView
//       provider={PROVIDER_GOOGLE}
//       initialRegion={{
//         latitude,
//         longitude
//       }}
//       >

//       </MapView>
//     </View>
//   )
// }


// const styles = StyleSheet.create({})


import { Ionicons } from '@expo/vector-icons';
import * as location from "expo-location";
import React, { useEffect, useRef, useState } from 'react';
import { Image, SafeAreaView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE, UrlTile } from "react-native-maps";
import Goat from "../../assets/images/animals_four_leg/akuyar.jpeg";
import Birth from "../../assets/images/birds/1.jpeg";
import Flower from "../../assets/images/flowers/fl2.jpeg";
import Seed from "../../assets/images/seeds/seed1.jpeg";
import MapDirection from 'react-native-maps-directions';
import Tree from "../../assets/images/trees/forest_tree.jpeg";
import Theames from '../../hooks/theame';
const Map = () => {

   const [latitude, setLatitude]=useState(12.93234055237566);
   const [longitude, setLongitude]=useState(7.605058750318201);
   const [speed,setspeed]=useState(0)
const mapRef = useRef(null);

  useEffect(()=>{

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
          setspeed(speed)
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

  const View=(
    plants.map((res,_)=>(
      <Marker coordinate={{latitude:res.latitude,longitude:res.longitude}} title={res.name} description={res.description} key={_}>
        <Image source={res.img} style={{width:30,height:30,borderRadius:30}} resizeMode="stretch"/>
      </Marker>
    ))
  )

  return (
    <SafeAreaView style={{flex:1}}>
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
      
    <Text style={{position:'absolute',top:'8%',left:'30%'}}>speed{speed}</Text>
    <Text style={{position:'absolute',top:'10%',left:'30%'}}>longitude{longitude}</Text>
    <Text style={{position:'absolute',top:'12%',left:'30%'}}>latitude{latitude}</Text>
    {/* </View> */}

        <Marker
          coordinate={{
            latitude:latitude+0.01,
        longitude
          }}
            description='Goat'
            >

            <Image source={Goat} style={{width:30,height:30,borderRadius:30}} resizeMode="stretch"/>
            </Marker>
       
       
        <Marker
          coordinate={{
            latitude,
        longitude
          }}
            description='Suleiman'

            // image={}
            />
            {View}
            <MapDirection
            destination={{latitude:12.9882,longitude:7.6174}}
            apikey="AIzaSyCvnIG6Ao_yMR-p8VCLECwFRmpkICoCRMY"
            origin={{latitude,longitude}}
            strokeWidth={3}
            strokeColor="blue"
            optimizeWaypoints={true}
            onError={(errorMessage)=>console.log('error',errorMessage)}
/>

             <TouchableOpacity style={{top:'70%',left:'90%'}} onPress={centerOnUser}>
            <Ionicons name="navigate" size={28} color="tomato" />
          </TouchableOpacity>
      </MapView>
    </SafeAreaView>
  )
}

export default Map

const styles = StyleSheet.create({})