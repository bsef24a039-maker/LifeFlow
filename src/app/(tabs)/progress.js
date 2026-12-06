
import { useState } from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View, } from "react-native";

export default function Progress() {
  const [weekOffset, setWeekOffset] = useState(0);


  const completedTasks = 21;
  const pendingTasks = 4;
  const totalTasks = completedTasks + pendingTasks;

  const completion = Math.round(
    (completedTasks / totalTasks) * 100
  );

  const habitConsistency = 88;


  const getWeekRange = () => {
    const today = new Date();
    const currentDay = today.getDay();

    const monday = new Date(today);

    monday.setDate(
      today.getDate() -
        (currentDay === 0 ? 6 : currentDay - 1) +
        weekOffset * 7
    );

    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);

    const formatDate = (date) => date.toDateString().slice(4, 10);
    return `${formatDate(monday)} – ${formatDate(sunday)}`;
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <View style={styles.contentWrapper}>

        
          <View style={styles.header}>
            <Text style={styles.heading}>Weekly Progress</Text>

            <View style={styles.weekSelector}>
              <TouchableOpacity
                style={styles.arrowButton}
                onPress={() => setWeekOffset(weekOffset - 1)}
              >
                <Text style={styles.arrow}>‹</Text>
              </TouchableOpacity>

              <Text style={styles.weekText}>
                {getWeekRange()}
              </Text>

              <TouchableOpacity
                style={styles.arrowButton}
                onPress={() => {
                  if (weekOffset < 0) {
                    setWeekOffset(weekOffset + 1);
                  }
                }}
              >
                <Text
                  style={[
                    styles.arrow,
                    weekOffset === 0 && styles.disabledArrow,
                  ]}
                >
                  ›
                </Text>
              </TouchableOpacity>
            </View>
          </View>

        
          <View style={styles.heroCard}>
            <View style={styles.heroDetails}>
              <Text style={styles.heroLabel}>
                Overall Completion
              </Text>

              <Text style={styles.heroPercentage}>
                {completion}%
              </Text>

              <Text style={styles.heroSubtitle}>
                Up 8% from last week
              </Text>
            </View>

            <View style={styles.trophyCircle}>
              <Text style={styles.trophy}>🏆</Text>
            </View>
          </View>

          {/* Completed and Pending Tasks */}
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>
                Completed Tasks
              </Text>

              <Text style={styles.statNumber}>
                {completedTasks}
              </Text>

              <Text style={styles.statDescription}>
                Across 4 subjects
              </Text>
            </View>

            <View style={styles.pendingCard}>
              <Text style={styles.pendingLabel}>
                Pending Tasks
              </Text>

              <Text style={styles.pendingNumber}>
                {pendingTasks}
              </Text>

              <Text style={styles.statDescription}>
                Due before Sunday
              </Text>
            </View>
          </View>

          {/* Habit Consistency and Best Day */}
          <View style={styles.bottomStats}>
            <View style={styles.habitStatCard}>
              <Text style={styles.bottomCardLabel}>
                Habit Consistency
              </Text>

              <Text style={styles.bottomCardNumber}>
                {habitConsistency}%
              </Text>

              <Text style={styles.bottomCardDescription}>
                Water & notes led
              </Text>
            </View>

            <View style={styles.bestDayCard}>
              <Text style={styles.bestDayLabel}>
                Best Day
              </Text>

              <Text style={styles.bestDay}>
                Wednesday
              </Text>

              <Text style={styles.bestDayDescription}>
                5 tasks finished
              </Text>
            </View>
          </View>

          {/* Motivational Message - At Bottom */}
          <View style={styles.messageCard}>
            <Text style={styles.star}>✦</Text>

            <Text style={styles.messageText}>
              Amazing consistency this week! You completed
              21 tasks and kept your study streak alive.
            </Text>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFF5E9",
  },

  container: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 115,
  },

  contentWrapper: {
    flex: 1,
  },

  header: {
    marginBottom: 18,
  },

  heading: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#552338",
    marginBottom: 16,
  },

  weekSelector: {
    backgroundColor: "#FFFAF5",
    borderWidth: 1,
    borderColor: "#E6C7CB",
    borderRadius: 30,
    paddingHorizontal: 10,
    paddingVertical: 6,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  arrowButton: {
    width: 32,
    height: 32,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },

  arrow: {
    fontSize: 27,
    color: "#552338",
    lineHeight: 30,
  },

  disabledArrow: {
    color: "#CDBBC0",
  },

  weekText: {
    color: "#552338",
    fontSize: 14,
    fontWeight: "600",
  },

  // Hero Card
  heroCard: {
    backgroundColor: "#922D50",
    borderRadius: 20,
    padding: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
    elevation: 2,
  },

  heroDetails: {
    flex: 1,
  },

  heroLabel: {
    color: "#F4D68A",
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 7,
  },

  heroPercentage: {
    color: "#FFFFFF",
    fontSize: 36,
    fontWeight: "bold",
  },

  heroSubtitle: {
    color: "#F8DDE0",
    fontSize: 11,
    marginTop: 5,
  },

  trophyCircle: {
    width: 64,
    height: 64,
    borderRadius: 35,
    backgroundColor: "#552338",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },

  trophy: {
    fontSize: 29,
  },

  statsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 14,
  },

  statCard: {
    flex: 1,
    backgroundColor: "#FFFAF5",
    borderWidth: 1,
    borderColor: "#E6C7CB",
    borderRadius: 18,
    padding: 15,
    justifyContent: "space-between",
    minHeight: 125,
  },

  pendingCard: {
    flex: 1,
    backgroundColor: "#F8DDE0",
    borderWidth: 1,
    borderColor: "#E6C7CB",
    borderRadius: 18,
    padding: 15,
    justifyContent: "space-between",
    minHeight: 125,
  },

  statLabel: {
    color: "#7A4755",
    fontSize: 11,
    fontWeight: "600",
  },

  statNumber: {
    color: "#922D50",
    fontSize: 34,
    fontWeight: "bold",
    marginVertical: 5,
  },

  statDescription: {
    color: "#7A4755",
    fontSize: 10,
  },

  pendingLabel: {
    color: "#552338",
    fontSize: 11,
    fontWeight: "600",
  },

  pendingNumber: {
    color: "#552338",
    fontSize: 34,
    fontWeight: "bold",
    marginVertical: 5,
  },

  // Bottom Stats
  bottomStats: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 14,
  },

  habitStatCard: {
    flex: 1,
    backgroundColor: "#FEF2D0",
    borderWidth: 1,
    borderColor: "#F4D68A",
    borderRadius: 18,
    padding: 14,
    minHeight: 112,
    justifyContent: "space-between",
  },

  bottomCardLabel: {
    color: "#552338",
    fontSize: 11,
    fontWeight: "600",
  },

  bottomCardNumber: {
    color: "#552338",
    fontSize: 25,
    fontWeight: "bold",
    marginVertical: 4,
  },

  bottomCardDescription: {
    color: "#552338",
    fontSize: 10,
  },

  bestDayCard: {
    flex: 1,
    backgroundColor: "#FFFAF5",
    borderWidth: 1,
    borderColor: "#E6C7CB",
    borderRadius: 18,
    padding: 14,
    minHeight: 112,
    justifyContent: "space-between",
  },

  bestDayLabel: {
    color: "#7A4755",
    fontSize: 11,
    fontWeight: "600",
  },

  bestDay: {
    color: "#922D50",
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 4,
  },

  bestDayDescription: {
    color: "#7A4755",
    fontSize: 10,
  },


  messageCard: {
    backgroundColor: "#ecc4c0",
    borderRadius: 18,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    marginBottom: 10,
    marginTop: "auto",
  },

  star: {
    color: "#73304c",
    fontSize: 27,
  },

  messageText: {
    flex: 1,
    color: "#552338",
    fontSize: 12,
    lineHeight: 19,
  },
});
