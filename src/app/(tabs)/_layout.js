import { Tabs } from "expo-router";
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#922D50",
        tabBarInactiveTintColor: "#A98D87",
        tabBarStyle: {
          backgroundColor: "#FFFAF5",
          borderTopColor: "#EED8D0",
          height: 65,
          paddingBottom: 8,
          paddingTop: 7,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Dashboard",
        }}
      />

      <Tabs.Screen
        name="planner"
        options={{
          title: "Daily Planner",
        }}
      />
    </Tabs>
  );
}
