import AntDesign from '@expo/vector-icons/AntDesign';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import { formatDistanceToNow, parseISO } from "date-fns";
import React, { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    Image,
    PanResponder,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    View
} from 'react-native';
import Img1 from "../../assets/images/bg_1.jpeg";
import Img2 from "../../assets/images/Mood.jpeg";
import { Birds } from '../db/Birds';
import { flowers } from '../db/Flowers';
import { Tree } from '../db/tree';
import Comment from "../../component/comment";
import { useRouter } from 'expo-router';
import Not_Img from "../../assets/images/Vecto1.png"
import { useLocalSearchParams } from 'expo-router';
import { setSpeacies_route,setroute } from '../../component/Features/Funcslice';
import { useDispatch } from 'react-redux';
import Theame from '../../hooks/theame';
const { height,width } = Dimensions.get("window");

const ID = ({}) => {
  
    const {theame,colorsh}=Theame()

    const dispatch=useDispatch()

    const router=useRouter()

    const emojis=['🥰','😍','🤣','🤩','👍🏻','👎🏻','👏🏻','💥','🔥']

    const [comment_arr,setcomment_arr]=useState([
      {
        id:0,
        name:'suleiman',
        img:Img1,
        tought:"jioehuhsdosdnvjds vjdbojvnojdsbvnojbodsjbsjvbsjnjnsnckkmksmdkmksmkdmksememsmemlel,wledl,eld,lw,ld,wl,dlwmkdmkdmpwmdpmksndiwndpnwnnowifmioehu jew 8wegreujiewyegufnuevfbsbjvbjgeobadifowanjvyVN EJRABU4H4U94UGFOUEW9Y084UHGYHVNUEUJ 9JI GUNVW OKKMXDNVTUCNWIUGICSJGRUYAECAJGIHGUGHVVKJCKSJPFIhudyib kcnowejiareh9gvnvkj",
        date:new Date().toISOString(),
        time:new Date().toLocaleTimeString()
  
      },
   
    ])

    const {id}=useLocalSearchParams()

    const search=id;
  const [like, setlike] = useState(true);
  const [comment, setcomment] = useState(false);
  const [comment_text, setcomment_text] = useState('');
  const {height}=Dimensions.get("screen")
  const translateY = useRef(new Animated.Value(0)).current;

     const [arr,setarr]=useState([])
  
      useEffect(()=>{
          const ms=Birds.filter(res=>res.cate.toLowerCase().includes(search.toLowerCase().trim()))
          setarr(ms)
      },[search])
  
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dy > 0) {
          translateY.setValue(gestureState.dy);
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dy > height * 0.4) {
          Animated.timing(translateY, {
            toValue: height,
            duration: 200,
            useNativeDriver: true,
          }).start(() => {
            setcomment(false);
            translateY.setValue(0); 
          });
        } else {
          // Snap back
          Animated.spring(translateY, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        }
      },
    })
  ).current;


  const submit=()=>{
    if(!comment_text.length) return
    const id=comment_arr.length?comment_arr[comment_arr.length-1].id+1:1
    const write_com={
      name:'yusuf',
      id,
      img:Img2,
      tought:comment_text,
      Iswriter:id,
      time:new Date().toLocaleTimeString()

    }

    setcomment_arr(prv=>([...prv,write_com]))
    setcomment_text('')
  }

  useEffect(()=>{
    console.log(comment_arr)
  },[comment_arr])


  const emojiss=(
    <View style={{flexDirection:'row',gap:10}}>
    {
      emojis.map((res,_)=>(
        <Pressable onPress={()=>setcomment_text(prv=>prv+res)} key={_}>
        <Text>{res}</Text>
      </Pressable>
    ))}
    </View>
  )

  const styles=style(colorsh,theame)

  useEffect(()=>{
    Birds.map((res,_)=>{
      
      console.log(_%2)
      if(_%2===0){

        console.log("even",_%2===0)
      }else{
        console.log("odd",)

      }
    })
  },[])

  return (
    <View style={{ flex: 1, backgroundColor:theame.background}}>
      <Animated.FlatList
        data={arr}
        contentContainerStyle={{ alignItems: 'flex-start', gap: 20, padding: 10,backgroundColor:theame.background }}
        horizontal={false}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
        <View style={{width:width,height:height/2.8,marginVertical:20}}>
          <Image source={Not_Img} style={{width:"100%",height:height/3}} resizeMode='cover'/>
        <Text style={{textAlign:'center',color:theame.text}}>{search} Not found </Text>
        </View>
      }
        numColumns={Platform.OS==="web"?4:2}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item }) => {
            const fomart_date=parseISO(item.date)
            const distance=formatDistanceToNow(fomart_date);
          return(
          <Pressable onPress={()=>{
            dispatch(setroute(item.name))
            router.push(`/(Home)/${item.name}`)}} style={styles.card}>
            <Image progressiveRenderingEnabled resizeMode='stretch' source={item.img} style={{ width: '100%', height: '50%' }} />
            <View style={{ paddingHorizontal: 3 }}>
              <Text style={{ fontSize: 18,color:theame.text }}>{item.name}</Text>
              <Text numberOfLines={2} style={{ fontSize: 12,color:theame.text }}>
                {item.description}
              </Text>

              <View style={styles.actions}>
                {/* Like */}
                <View style={styles.actionBtn}>
                  <Pressable
                    onPress={() => setlike((prv) => !prv)}
                    style={styles.iconBtn}
                  >
                    <AntDesign
                      name={like ? 'hearto' : 'heart'}
                      size={15}
                      color="tomato"
                    />
                  </Pressable>
                  <Text style={styles.actionText}>Like</Text>
                </View>

                {/* Comment */}
                <View style={styles.actionBtn}>
                  <Pressable
                    onPress={() => setcomment(true)}
                    style={styles.iconBtn}
                  >
                    <EvilIcons name="comment" size={20} color="black" />
                  </Pressable>
                  <Text style={styles.actionText}>Comment</Text>
                </View>

                {/* Save */}
                <View style={styles.actionBtn}>
                  <Pressable onPress={() => {}} style={styles.iconBtn}>
                    <AntDesign name="save" size={17} color="black" />
                  </Pressable>
                  <Text style={styles.actionText}>Save</Text>
                </View>
              </View>
            </View>
          </Pressable>
        )}}
      />

      {/* Comment Modal */}
      <Comment {...{comment, setcomment}}/>
    </View>
  );
};

export default ID;

const style=(colorsh,theame) => StyleSheet.create({
  card: {
    width:Platform.OS==="web"?width/4.3: width/2.2,
    marginHorizontal:Platform.OS==="web"?10: 0,
    marginRight:10,
    height: 250,
    borderRadius: 15,
    overflow: 'hidden',
    backgroundColor: theame.background,
    boxShadow:'0px 0px 3px black',
    elevation: 2,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 20,
    margin:10,
    marginTop:20,
    paddingHorizontal: 5,
    color:theame.text,
    alignItems: 'center',
  },
  actionBtn: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtn: {
    width: 23,
    height: 23,
    borderRadius: 23,
    backgroundColor: 'rgba(210, 62, 3, 0.227)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionText: {
    fontSize: 10,
    textAlign: 'center',
    color:theame.text,
    
  },
  modalBackground: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  sheet: {
    height: height * .9,
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  dragHandle: {
    width: "50%",
    height: 10,
    borderRadius: 10,
    backgroundColor: '#aaa',
    alignSelf: 'center',
  },
});
