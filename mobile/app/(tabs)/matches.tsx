import { useCallback, useState } from "react";
import { ActivityIndicator, FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useFocusEffect } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Screen } from "../../components/Screen";
import { getMatches, type Match } from "../../lib/api";

const pink = "#FF5C8A";
export default function MatchesScreen() {
  const [matches,setMatches]=useState<Match[]>([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState("");
  const load=useCallback(async()=>{setLoading(true);setError("");try{setMatches(await getMatches());}catch(e){setError(e instanceof Error?e.message:"Could not load matches.");}finally{setLoading(false);}},[]);
  useFocusEffect(useCallback(()=>{load();},[load]));

  return <Screen>
    <View style={styles.header}><Text style={styles.eyebrow}>THE FEEL-GOOD PART</Text><Text style={styles.title}>Your <Text style={{color:pink}}>matches</Text></Text><Text style={styles.subtitle}>A little spark, from both sides. 💗</Text></View>
    {loading?<ActivityIndicator color={pink} size="large" style={{marginTop:50}}/>:error?<View style={styles.empty}><Ionicons name="cloud-offline-outline" color={pink} size={42}/><Text style={styles.emptyTitle}>Couldn't load matches</Text><Text style={styles.subtitle}>{error}</Text><Pressable style={styles.retry} onPress={load}><Text style={styles.retryText}>Try again</Text></Pressable></View>:matches.length===0?<View style={styles.empty}><View style={styles.heart}><Ionicons name="heart" size={38} color={pink}/></View><Text style={styles.emptyTitle}>Your story starts with a spark.</Text><Text style={styles.subtitle}>When you and someone else like each other, you'll find them here. No one-sided likes. Just mutual connections.</Text></View>:
    <FlatList data={matches} keyExtractor={item=>item.id} numColumns={2} columnWrapperStyle={{gap:13}} contentContainerStyle={{gap:13,paddingBottom:30}} scrollEnabled={false} renderItem={({item})=><View style={styles.card}><Image source={{uri:item.profile.photo}} style={styles.photo}/><View style={styles.cardInfo}><Text style={styles.name}>{item.profile.name}, {item.profile.age}</Text><Text style={styles.location}><Ionicons name="location" size={12} color={pink}/> {item.profile.location}</Text><Text numberOfLines={2} style={styles.bio}>{item.profile.bio}</Text></View></View>}/>}
  </Screen>;
}
const styles=StyleSheet.create({header:{marginBottom:26},eyebrow:{fontSize:9,letterSpacing:1.8,color:"#A99EAF",fontWeight:"800"},title:{fontSize:32,fontWeight:"900",color:"#FFF7FA",marginTop:7,letterSpacing:-1},subtitle:{fontSize:13,lineHeight:20,color:"#A99EAF",marginTop:7},empty:{minHeight:400,alignItems:"center",justifyContent:"center",paddingHorizontal:22,gap:13},heart:{width:78,height:78,borderRadius:26,backgroundColor:"#3B2638",alignItems:"center",justifyContent:"center"},emptyTitle:{fontSize:21,fontWeight:"900",color:"#FFF7FA",textAlign:"center"},retry:{backgroundColor:pink,paddingHorizontal:20,paddingVertical:12,borderRadius:14,marginTop:5},retryText:{color:"#fff",fontWeight:"800"},card:{flex:1,backgroundColor:"#28212F",borderRadius:19,overflow:"hidden",borderWidth:1,borderColor:"#3C3144"},photo:{width:"100%",height:190,backgroundColor:"#3B3043"},cardInfo:{padding:12},name:{fontSize:15,fontWeight:"900",color:"#FFF7FA"},location:{fontSize:10,color:"#C4B8C9",marginTop:5},bio:{fontSize:11,lineHeight:16,color:"#A99EAF",marginTop:8}});