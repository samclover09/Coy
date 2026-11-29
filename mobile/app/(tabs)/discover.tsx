import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ActivityIndicator, Alert, Animated, Image, PanResponder, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Screen } from "../../components/Screen";
import { getFeed, Profile, saveSwipe } from "../../lib/api";

const pink = "#FF5C8A";
export default function DiscoverScreen() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [offset, setOffset] = useState(0);
  const pan = useRef(new Animated.ValueXY()).current;
  const rotation = pan.x.interpolate({ inputRange: [-220, 0, 220], outputRange: ["-14deg", "0deg", "14deg"] });
  const likeOpacity = pan.x.interpolate({ inputRange: [0, 80, 180], outputRange: [0, 0.35, 1], extrapolate: "clamp" });
  const passOpacity = pan.x.interpolate({ inputRange: [-180, -80, 0], outputRange: [1, 0.35, 0], extrapolate: "clamp" });
  const current = profiles[index];

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try { const result = await getFeed(); setProfiles(result); setIndex(0); setOffset(0); }
    catch (e) { setError(e instanceof Error ? e.message : "Could not load profiles."); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);

  const act = useCallback(async (action: "like" | "pass") => {
    if (!current || busy) return;
    setBusy(true);
    try {
      const result = await saveSwipe(current.id, action);
      if (result.matched) Alert.alert("It's a match! 💗", `You and ${current.name} liked each other.`);
      setIndex((v) => v + 1); setOffset(0); pan.setValue({ x: 0, y: 0 });
    } catch (e) { pan.setValue({ x: 0, y: 0 }); Alert.alert("Couldn't save your swipe", e instanceof Error ? e.message : "Please try again."); }
    finally { setBusy(false); }
  }, [current, busy, pan]);

  const responder = useMemo(() => PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 8,
    onPanResponderMove: (_, g) => pan.setValue({ x: g.dx, y: g.dy }),
    onPanResponderRelease: (_, g) => {
      if (g.dx > 110) { Animated.timing(pan, { toValue: { x: 500, y: g.dy }, duration: 180, useNativeDriver: false }).start(() => act("like")); }
      else if (g.dx < -110) { Animated.timing(pan, { toValue: { x: -500, y: g.dy }, duration: 180, useNativeDriver: false }).start(() => act("pass")); }
      else Animated.spring(pan, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).start();
    },
  }), [act, pan]);

  return <Screen>
    <View style={styles.header}><View><Text style={styles.eyebrow}>FIND YOUR KIND OF PERSON</Text><Text style={styles.heading}>Discover <Text style={{color:pink}}>people</Text></Text></View><View style={styles.count}><Text style={styles.countText}>{Math.max(profiles.length-index,0)} left</Text></View></View>
    {loading ? <View style={styles.center}><ActivityIndicator size="large" color={pink} /><Text style={styles.muted}>Finding your people…</Text></View>
    : error ? <View style={styles.center}><Ionicons name="cloud-offline-outline" size={42} color={pink}/><Text style={styles.emptyTitle}>Couldn't load the feed</Text><Text style={styles.muted}>{error}</Text><Pressable style={styles.retry} onPress={load}><Text style={styles.retryText}>Try again</Text></Pressable></View>
    : !current ? <View style={styles.center}><Ionicons name="sparkles" size={54} color={pink}/><Text style={styles.emptyTitle}>You're all caught up!</Text><Text style={styles.muted}>You've seen everyone for now. Check back soon for more connections.</Text><Pressable style={styles.retry} onPress={load}><Text style={styles.retryText}>Refresh discovery</Text></Pressable></View>
    : <>
      <Text style={styles.hint}>Swipe right to like · left to pass</Text>
      <Animated.View {...responder.panHandlers} style={[styles.card,{transform:[{translateX:pan.x},{translateY:pan.y},{rotate:rotation}]}]}>
        <Image source={{uri:current.photo}} style={styles.photo} resizeMode="cover" />
        <View style={styles.scrim}/>
        <View style={styles.profileInfo}>
          <View style={styles.nameLine}><Text style={styles.name}>{current.name}, {current.age}</Text><Ionicons name="checkmark-circle" size={21} color="#85E5C1"/></View>
          <View style={styles.location}><Ionicons name="location" size={14} color="#F8C7D7"/><Text style={styles.locationText}>{current.location}</Text></View>
          <Text style={styles.bio}>{current.bio}</Text>
          <View style={styles.tags}>{current.interests?.slice(0,4).map((tag)=><View key={tag} style={styles.tag}><Text style={styles.tagText}>{tag}</Text></View>)}</View>
        </View>
        <Animated.View style={[styles.likeStamp,{opacity:likeOpacity}]}><Text style={styles.stampText}>LIKE</Text></Animated.View>
        <Animated.View style={[styles.passStamp,{opacity:passOpacity}]}><Text style={styles.stampText}>NOPE</Text></Animated.View>
      </Animated.View>
      <View style={styles.actions}>
        <Pressable disabled={busy} onPress={()=>act("pass")} style={[styles.action,{borderColor:"#786A83"}]}><Ionicons name="close" size={31} color="#C6B7D0"/></Pressable>
        <Pressable disabled={busy} onPress={()=>act("like")} style={[styles.action,styles.like]}><Ionicons name="heart" size={27} color="#fff"/></Pressable>
      </View>
      {busy && <ActivityIndicator color={pink} style={{marginTop:8}}/>}
    </>}
  </Screen>;
}
const styles=StyleSheet.create({
 header:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",marginBottom:12},eyebrow:{fontSize:9,letterSpacing:1.7,color:"#A99EAF",fontWeight:"800"},heading:{fontSize:29,color:"#FFF7FA",fontWeight:"900",letterSpacing:-1,marginTop:5},count:{backgroundColor:"#302638",paddingHorizontal:13,paddingVertical:8,borderRadius:20},countText:{color:"#E8DDEB",fontWeight:"800",fontSize:11},hint:{textAlign:"center",color:"#93869B",fontSize:11,marginBottom:12},
 card:{height:490,borderRadius:27,overflow:"hidden",backgroundColor:"#2B2331",borderWidth:1,borderColor:"#4A3C50"},photo:{width:"100%",height:"100%",position:"absolute"},scrim:{...StyleSheet.absoluteFillObject,backgroundColor:"rgba(0,0,0,.22)",borderRadius:27},profileInfo:{position:"absolute",left:20,right:20,bottom:22},nameLine:{flexDirection:"row",alignItems:"center",gap:8},name:{fontSize:30,fontWeight:"900",color:"#fff",letterSpacing:-.6},location:{flexDirection:"row",alignItems:"center",gap:4,marginTop:5},locationText:{fontSize:12,color:"#F5EAF0"},bio:{fontSize:13,lineHeight:19,color:"#fff",marginTop:12},tags:{flexDirection:"row",flexWrap:"wrap",gap:7,marginTop:12},tag:{backgroundColor:"rgba(30,22,35,.76)",paddingHorizontal:11,paddingVertical:7,borderRadius:16},tagText:{fontSize:10,color:"#fff",fontWeight:"700"},likeStamp:{position:"absolute",top:28,left:22,borderWidth:3,borderColor:"#7DE0B6",padding:7,transform:[{rotate:"-14deg"}]},passStamp:{position:"absolute",top:28,right:22,borderWidth:3,borderColor:"#FF789E",padding:7,transform:[{rotate:"14deg"}],opacity:.0},stampText:{fontSize:18,color:"#fff",fontWeight:"900",letterSpacing:2},
 actions:{flexDirection:"row",justifyContent:"center",gap:25,marginTop:19},action:{width:62,height:62,borderRadius:31,borderWidth:1.5,backgroundColor:"#292230",alignItems:"center",justifyContent:"center"},like:{backgroundColor:pink,borderColor:pink},center:{flex:1,minHeight:440,alignItems:"center",justifyContent:"center",gap:14,paddingHorizontal:20},emptyTitle:{fontSize:23,fontWeight:"900",color:"#FFF7FA",textAlign:"center"},muted:{fontSize:13,lineHeight:20,color:"#A99EAF",textAlign:"center"},retry:{marginTop:8,backgroundColor:pink,paddingHorizontal:22,paddingVertical:13,borderRadius:15},retryText:{color:"#fff",fontWeight:"800"}
});