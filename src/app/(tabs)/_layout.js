
import { Tabs } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

function TabIcon({ icon, focused }) {
  return (
    <View
      style={[
        styles.iconContainer,
        focused && styles.activeIconContainer,
      ]}
    >
      <Text style={styles.icon}>{icon}</Text>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#922D50",
        tabBarInactiveTintColor: "#A98D87",

        tabBarStyle: {
          position: "absolute",
          bottom: 12,
          left: 16,
          right: 16,
          height: 76,
          backgroundColor: "#FFFAF5",
          borderRadius: 22,
          borderTopWidth: 0,
          elevation: 8,
          shadowColor: "#552338",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.10,
          shadowRadius: 10,
          paddingTop: 7,
          paddingBottom: 7,
        },

        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: "600",
          marginTop: 3,
        },

        tabBarItemStyle: {
          justifyContent: "center",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="⌂" focused={focused} />
          ),
        }}
      />

      <Tabs.Screen
        name="planner"
        options={{
          title: "Tasks",
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="▤" focused={focused} />
          ),
        }}
      />

      <Tabs.Screen
        name="schedule"
        options={{
          title: "Schedule",
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="▦" focused={focused} />
          ),
        }}
      />

      <Tabs.Screen
        name="habits"
        options={{
          title: "Habits",
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="◎" focused={focused} />
          ),
        }}
      />

      <Tabs.Screen
        name="progress"
        options={{
          title: "Progress",
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="↗" focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    width: 36,
    height: 30,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  activeIconContainer: {
    backgroundColor: "#F8DDE0",
  },

  icon: {
    fontSize: 21,
    color: "#922D50",
    fontWeight: "bold",
  },
});

