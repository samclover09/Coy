import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import { router, useFocusEffect } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Screen } from "../../components/Screen";
import { getFeed, getMatches } from "../../lib/api";

const pink = "#FF5C8A";
export default function HomeScreen() {
  const [discoverable, setDiscoverable] = useState<number | null>(null);
  const [matches, setMatches] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const [feed, matched] = await Promise.all([getFeed(), getMatches()]);
      setDiscoverable(feed.length); setMatches(matched.length);
    } catch (e) { setError(e instanceof Error ? e.message : "Unable to connect to Coy."); }
    finally { setLoading(false); }
  }, []);
  useFocusEffect(useCallback(() => { load(); }, [load]));

  return <Screen>
    <View style={styles.top}><View><Text style={styles.eyebrow}>YOUR NEXT CHAPTER STARTS HERE</Text><Text style={styles.logo}>coy<Text style={{ color: pink }}>.</Text></Text></View><View style={styles.avatar}><Ionicons name="person" size={22} color="#F9EAF0" /></View></View>
    <View style={styles.hero}>
      <Text style={styles.kicker}>LESS SWIPING. MORE SPARK.</Text>
      <Text style={styles.title}>Make room for{ "\n" }something real.</Text>
      <Text style={styles.copy}>Meet people who match your energy. Your next great conversation could be one swipe away.</Text>
      <Pressable style={styles.primary} onPress={() => router.push("/(tabs)/discover")}><Text style={styles.primaryText}>Explore people</Text><Ionicons name="arrow-forward" size={18} color="#fff" /></Pressable>
      <View style={styles.glow}><Ionicons name="heart" size={84} color="#FF8BAD" /></View>
    </View>
    <Text style={styles.section}>YOUR COY SNAPSHOT</Text>
    {loading ? <ActivityIndicator color={pink} style={{ margin: 22 }} /> : error ? <Pressable onPress={load} style={styles.retry}><Text style={styles.error}>{error}  ·  Tap to retry</Text></Pressable> : <View style={styles.stats}>
      <View style={styles.stat}><Text style={styles.statNumber}>{discoverable}</Text><Text style={styles.statLabel}>People to discover</Text></View>
      <View style={styles.stat}><Text style={styles.statNumber}>{matches}</Text><Text style={styles.statLabel}>Your mutual matches</Text></View>
    </View>}
    <Pressable style={styles.matchCard} onPress={() => router.push("/(tabs)/matches")}><View style={styles.matchIcon}><Ionicons name="heart" color={pink} size={22} /></View><View style={{ flex: 1 }}><Text style={styles.matchTitle}>Your connections</Text><Text style={styles.matchSub}>Only mutual likes become matches.</Text></View><Ionicons name="chevron-forward" size={20} color="#A99EAF" /></Pressable>
    <Text style={styles.footer}>Good connections take a little courage. ✨</Text>
  </Screen>;
}
const styles = StyleSheet.create({
  top:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginBottom:26},eyebrow:{fontSize:9,letterSpacing:2,color:"#A99EAF",fontWeight:"800"},logo:{fontSize:38,fontWeight:"900",color:"#FFF7FA",letterSpacing:-2},avatar:{width:44,height:44,borderRadius:22,backgroundColor:"#352B3D",alignItems:"center",justifyContent:"center"},
  hero:{backgroundColor:"#2A202F",borderRadius:28,padding:24,minHeight:330,overflow:"hidden",justifyContent:"center",marginBottom:30,borderWidth:1,borderColor:"#453448"},kicker:{fontSize:10,letterSpacing:2,color:"#FF9AB6",fontWeight:"900"},title:{fontSize:35,lineHeight:40,fontWeight:"900",color:"#FFF7FA",marginTop:14,letterSpacing:-1},copy:{fontSize:14,lineHeight:22,color:"#C9BDCE",marginTop:12,maxWidth:255},primary:{flexDirection:"row",alignItems:"center",gap:12,backgroundColor:pink,paddingHorizontal:18,paddingVertical:14,borderRadius:16,alignSelf:"flex-start",marginTop:22},primaryText:{fontSize:14,fontWeight:"800",color:"#fff"},glow:{position:"absolute",right:-16,bottom:18,opacity:.17,transform:[{rotate:"-18deg"}]},
  section:{fontSize:11,letterSpacing:1.8,color:"#A99EAF",fontWeight:"900",marginBottom:14},stats:{flexDirection:"row",gap:12},stat:{flex:1,backgroundColor:"#241E2B",borderRadius:20,padding:18,borderWidth:1,borderColor:"#382E40"},statNumber:{fontSize:30,fontWeight:"900",color:"#FFF7FA"},statLabel:{fontSize:11,color:"#B5A9BA",marginTop:5},retry:{padding:14},error:{color:"#FF9AB6",fontSize:13},matchCard:{flexDirection:"row",alignItems:"center",gap:13,backgroundColor:"#241E2B",padding:17,borderRadius:20,marginTop:18,borderWidth:1,borderColor:"#382E40"},matchIcon:{width:42,height:42,borderRadius:14,backgroundColor:"#3C2637",alignItems:"center",justifyContent:"center"},matchTitle:{color:"#FFF7FA",fontWeight:"800",fontSize:14},matchSub:{color:"#A99EAF",fontSize:11,marginTop:4},footer:{textAlign:"center",color:"#776D80",fontSize:11,marginTop:30}
});