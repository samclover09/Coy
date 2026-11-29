import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const pink = "#FF5C8A";

export default function TabLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarStyle: { backgroundColor: "#211B29", borderTopColor: "#382E40", height: 76, paddingTop: 9, paddingBottom: 12 },
      tabBarActiveTintColor: pink,
      tabBarInactiveTintColor: "#958A9E",
      tabBarLabelStyle: { fontSize: 11, fontWeight: "700" },
    }}>
      <Tabs.Screen name="home" options={{ title: "Home", tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} /> }} />
      <Tabs.Screen name="discover" options={{ title: "Discover", tabBarIcon: ({ color, size }) => <Ionicons name="flame" size={size} color={color} /> }} />
      <Tabs.Screen name="matches" options={{ title: "Matches", tabBarIcon: ({ color, size }) => <Ionicons name="heart" size={size} color={color} /> }} />
    </Tabs>
  );
}