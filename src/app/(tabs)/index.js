import React, { useState } from "react";
import {View,Text,ScrollView,TouchableOpacity,StyleSheet,SafeAreaView, Alert,} from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "../../context/AuthContext";
import TaskCard from "../../components/TaskCard";

export default function Dashboard() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const [tasks, setTasks] = useState([
    {
      id: "1",
      title: "Complete Database Assignment",
      dueDate: "Today",
      dueTime: "10:00 AM",
      priority: "High",
      done: false,
    },
    {
      id: "2",
      title: "Study React Native",
      dueDate: "Today",
      dueTime: "02:00 PM",
      priority: "Medium",
      done: false,
    },
    {
      id: "3",
      title: "Read Software Design Notes",
      dueDate: "Today",
      dueTime: "05:00 PM",
      priority: "Low",
      done: true,
    },
  ]);

  const completedTasks = tasks.filter((task) => task.done).length;

  const progress =
    tasks.length === 0
      ? 0
      : Math.round((completedTasks / tasks.length) * 100);

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, done: !task.done }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleLogout = () => {
    Alert.alert("Log Out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log Out",
        onPress: () => {
          logout();
          router.replace("/login");
        },
      },
    ]);
  };

  const firstName = user?.name || "Student";

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.greeting}>
              HELLO, {firstName.toUpperCase()}!
            </Text>
            <Text style={styles.heading}>Your Dashboard</Text>
            <Text style={styles.subtitle}>
              Make today a little more productive.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.logoutButton}
            onPress={handleLogout}
          >
            <Text style={styles.logoutText}>Log Out</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.welcomeCard}>
          <View style={styles.welcomeText}>
            <Text style={styles.welcomeTitle}>
              A fresh day, a fresh start!
            </Text>
            <Text style={styles.welcomeSubtitle}>
              Stay focused and take one task at a time.
            </Text>
          </View>
          <Text style={styles.welcomeIcon}>✦</Text>
        </View>

        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.sectionTitle}>Today's Progress</Text>
            <Text style={styles.progressNumber}>{progress}%</Text>
          </View>

          <View style={styles.progressBackground}>
            <View
              style={[styles.progressFill, { width: `${progress}%` }]}
            />
          </View>

          <Text style={styles.progressCaption}>
            {completedTasks} of {tasks.length} tasks completed
          </Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Today's Tasks</Text>

          <TouchableOpacity onPress={() => router.push("/planner")}>
            <Text style={styles.seeAll}>View Planner →</Text>
          </TouchableOpacity>
        </View>

        {tasks.length === 0 ? (
          <Text style={styles.emptyText}>
            No tasks yet. Add your first task in the Planner!
          </Text>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggle={() => toggleTask(task.id)}
              onDelete={() => deleteTask(task.id)}
            />
          ))
        )}

        <TouchableOpacity
          style={styles.plannerButton}
          onPress={() => router.push("/planner")}
        >
          <Text style={styles.plannerButtonText}>
            + Open Daily Planner
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF5E9",
  },
  content: {
    padding: 22,
    paddingBottom: 35,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 22,
  },
  headerText: {
    flex: 1,
  },
  greeting: {
    color: "#C94F70",
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 1.5,
  },
  heading: {
    color: "#552338",
    fontSize: 27,
    fontWeight: "bold",
    marginTop: 6,
  },
  subtitle: {
    color: "#9B8178",
    fontSize: 12,
    marginTop: 5,
  },
  logoutButton: {
    backgroundColor: "#F8DDE0",
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginLeft: 8,
  },
  logoutText: {
    color: "#922D50",
    fontSize: 12,
    fontWeight: "bold",
  },
  welcomeCard: {
    backgroundColor: "#922D50",
    borderRadius: 20,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 22,
  },
  welcomeText: {
    flex: 1,
  },
  welcomeTitle: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },
  welcomeSubtitle: {
    color: "#F8DDE0",
    fontSize: 12,
    marginTop: 8,
    lineHeight: 18,
  },
  welcomeIcon: {
    color: "#F4D68A",
    fontSize: 38,
    marginLeft: 10,
  },
  progressCard: {
    backgroundColor: "#FFFAF5",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#EED8D0",
    padding: 18,
    marginBottom: 25,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 13,
  },
  sectionTitle: {
    color: "#552338",
    fontSize: 16,
    fontWeight: "bold",
  },
  progressNumber: {
    color: "#C94F70",
    fontSize: 16,
    fontWeight: "bold",
  },
  progressBackground: {
    height: 9,
    backgroundColor: "#F8DDE0",
    borderRadius: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: 9,
    backgroundColor: "#C94F70",
    borderRadius: 10,
  },
  progressCaption: {
    color: "#9B8178",
    fontSize: 11,
    marginTop: 10,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  seeAll: {
    color: "#C94F70",
    fontSize: 12,
    fontWeight: "bold",
  },
  emptyText: {
    color: "#9B8178",
    fontSize: 13,
    textAlign: "center",
    padding: 20,
    backgroundColor: "#FFFAF5",
    borderRadius: 15,
  },
  plannerButton: {
    backgroundColor: "#F8DDE0",
    height: 50,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 12,
  },
  plannerButtonText: {
    color: "#922D50",
    fontSize: 14,
    fontWeight: "bold",
  },
});
