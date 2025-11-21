import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { BlurView } from "expo-blur";
import { Birds } from "../db/Birds";
import { flowers } from "../db/Flowers";
import { Tree } from "../db/tree";
import Img1 from "../../assets/images/bg_1.jpeg";
import Img2 from "../../assets/images/Mood.jpeg";
import Species_Map from './Speacies_Map'
const { width, height } = Dimensions.get("screen");

const Id = () => {
  const { id } = useLocalSearchParams();
    const [names,setnames]=useState(['Hausa','english','scientific'])
    const [cate,setcate]=useState([`${id}`,'Map'])

  const scrollY = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef(null);
  const [indexs,setindes]=useState(0)
  const [select,setselect]=useState(names[0])
  const [select_cate,setselect_cate]=useState(id)
  const [arr,setarr]=useState([])


  useEffect(()=>{

    const find=Birds.filter(res=>res.name.includes(id))
    setarr(find)
    console.log(id)
    // const find2=flowers.find(res=>res.name==="flowers")
    // console.log(find2)
    // const find3=flowers.find(res=>res.name==="tree")

    // console.log(find3)
    // if(find){
    //     setarr(find)
    
    // } else if(find2){
    //     setarr(find2)

    
    // } else if(find3){
    //     setarr(find3)

    // }

  },[id])

  const sci=(
    names.map((res,_)=>(
        <Pressable onPress={()=>setselect(res)} style={{backgroundColor:res===select?"gray":'lightgray',width:'60',justifyContent:'center',alignItems:'center',alignItems:'center',height:20,borderRadius:5}}  key={_}>
            <Text style={{color:res===select?"white":'black'}}>{res}</Text>
        </Pressable>
    ))
  )

  
  const select_map=(
    <View style={{backgroundColor:'rgba(195, 195, 195, 0.279)',zIndex:10,flexDirection:'row',width:'30%',height:'30',alignItems:'center',justifyContent:'space-between'}}>

    {cate.map((res,_)=>(
      
        <Pressable onPress={()=>setselect_cate(res)} style={{transition:"1s",backgroundColor:res===select_cate?"white":null,width:'45%',justifyContent:'center',alignItems:'center',alignItems:'center',height:"100%",borderRadius:res===select_cate?5:null,}}  key={_}>
            <Text numberOfLines={1} style={{color:res===select_cate?"black":'white',fontSize:13}}>{res}</Text>
        </Pressable>
    ))}
    </View>
  )



  return (
    <View style={{ flex: 1, backgroundColor: "black",position:'relative'}}>

        {select_cate===id?(

        <>
      <Animated.FlatList
        ref={flatListRef}
        data={arr}
        keyExtractor={(item) => item.id.toString()}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={height}
        decelerationRate="fast"
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
        renderItem={({ item, index }) => {
          const inputRange = [
            (index - 1) * height,
            index * height,
            (index + 1) * height,
          ];

          // animation for description container
          const translateY = scrollY.interpolate({
            inputRange,
            outputRange: [80, 0, -80],
            extrapolate: "clamp",
          });

          const opacity = scrollY.interpolate({
            inputRange,
            outputRange: [0, 1, 0],
            extrapolate: "clamp",
          });

          return (
            <ImageBackground
              source={item.img}
              style={{
                width,
                height,
                justifyContent: "flex-end",
                alignItems: "center",
              }}
            >
              <Animated.View
                style={{
                  marginBottom: 100,
                  width: "80%",
                  borderRadius: 20,
                  overflow: "hidden",
                  transform: [{ translateY }],
                  opacity,
                }}
              >
                {/* Blur container */}
                <BlurView intensity={60}  tint="dark" style={styles.blurBox}>
                    <View style={{flexDirection:'row',gap:10,}}>
                        {sci}
                    </View>
                    {select==="english"?(
<View style={{marginVertical:10,alignItems:'flex-start'}}>
                        <View>
                        <Text style={{color:'white',fontSize:15}}>Name</Text>
                  <Text style={styles.title}>{item.name}</Text>
                    </View>
                    <View>
                        <Text style={{color:'white',fontSize:15}}>Type</Text>
                  <Text style={styles.title}>{item?.type}</Text>
                    </View>
                  <Text style={styles.desc}>{item.description}</Text>
</View>
                ):select==="Hausa"?(
                    <View style={{marginVertical:10,alignItems:'flex-start'}}>
                        <View>
                        <Text style={{color:'white',fontSize:15}}>Suna</Text>
                  <Text style={styles.title}>{item.Hausa_name}</Text>
                    </View>
                    <View>
                        <Text style={{color:'white',fontSize:15}}>Launi</Text>
                  <Text style={styles.title}>{item?.type}</Text>
                    </View>
                    <View>
                        <Text style={{color:'white',fontSize:15}}>bayani</Text>
                  <Text style={styles.desc}>{item.description}</Text>
                    </View>
</View>
                ):(<View style={{marginVertical:10,alignItems:'flex-start'}}>
                        <View>
                        <Text style={{color:'white',fontSize:15}}>Name</Text>
                  <Text style={styles.title}>{item.name}</Text>
                    </View>
                    <View>
                        <Text style={{color:'white',fontSize:15}}>Type</Text>
                  <Text style={styles.title}>{item?.type}</Text>
                    </View>
                  <Text style={styles.desc}>{item.description}</Text>
</View>)}
                </BlurView>
              </Animated.View>
            </ImageBackground>
          );
        }}
      />


      {/* Pagination Dots */}
      <View
        style={{
          position: "absolute",
          top: "45%",
          right: 20,
          transform: [{ translateY: -height * 0.1 }],
        }}
      >
        {arr.map((_, i) => {
          const inputRange = [(i - 1) * height, i * height, (i + 1) * height];

          const dotSize = scrollY.interpolate({
            inputRange,
            outputRange: [8, 16, 8],
            extrapolate: "clamp",
          });

          const dotColor = scrollY.interpolate({
            inputRange,
            outputRange: [
              "rgba(255,255,255,0.5)",
              "yellow",
              "rgba(255,255,255,0.5)",
            ],
            extrapolate: "clamp",
          });

          return (
            <Pressable
              key={i}
              onPress={() => {
                flatListRef.current?.scrollToOffset({
                  offset: i * height,
                  animated: true,
                });
              }}
              style={{ alignItems: "center", marginVertical: 6 }}
            >
              <Animated.View
                style={{
                  height: dotSize,
                  width: dotSize,
                  borderRadius: 10,
                  backgroundColor: dotColor,
                }}
              />
            </Pressable>
          );
        })}
      </View>
        </>

):<Species_Map arr={arr} name={arr[0]?.name} description={arr[0]?.description} img={arr[0]?.img} plant_lontitude={arr[0]?.lontitude} plant_latitude={arr[0]?.latitude} />
}
      <View style={{position:'absolute',flexDirection:'row',width:'100%',top:'10%',justifyContent:'center',gap:20}}>
        {select_map }
      </View>
    </View>
  );
};

export default Id;

const styles = StyleSheet.create({
  blurBox: {
    padding: 20,
    minHeight:'300',
    maxHeight:'auto',
    alignItems: "flex-start",
  },
  title: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
  },
  desc: {
    color: "white",
    fontSize: 16,
    textAlign: "center",
    lineHeight: 22,
  },
});
