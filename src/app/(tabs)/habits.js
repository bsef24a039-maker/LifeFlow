
import { useState } from "react";
import { Alert, Modal, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, } from "react-native";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function getDateString(date) {

  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}
function getMonday(date) {
  const monday = new Date(date);
  const day = monday.getDay();
  const difference = day === 0 ? -6 : 1 - day;

  monday.setDate(monday.getDate() + difference);
  return monday;
}

function getWeekDates() {
  const monday = getMonday(new Date());

  return days.map((day, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);

    return {
      name: day,
      date: getDateString(date),
      number: date.getDate(),
    };
  });
}

const weekDates = getWeekDates();
const today = getDateString(new Date());

const initialHabits = [
  {
    id: "1",
    title: "Drink 8 glasses of water",
    description: "Stay hydrated throughout the day",
    frequency: "Daily",
    selectedDays: days,
    completedDates: [today],
  },
  {
    id: "2",
    title: "Read for 20 minutes",
    description: "Spend some time reading",
    frequency: "Daily",
    selectedDays: days,
    completedDates: [],
  },
  {
    id: "3",
    title: "Exercise",
    description: "Keep your body active",
    frequency: "Weekdays",
    selectedDays: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    completedDates: [],
  },
];

export default function Habits() {
  const [habits, setHabits] = useState(initialHabits);
  const [selectedDate, setSelectedDate] = useState(today);

  const [modalVisible, setModalVisible] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [frequency, setFrequency] = useState("Daily");
  const [selectedDays, setSelectedDays] = useState(days);

  const selectedDayName = days[
    new Date(selectedDate + "T00:00:00").getDay() === 0
      ? 6
      : new Date(selectedDate + "T00:00:00").getDay() - 1
  ];

  const todayHabits = habits.filter((habit) =>
    habit.selectedDays.includes(selectedDayName)
  );

  const completedCount = todayHabits.filter((habit) =>
    habit.completedDates.includes(selectedDate)
  ).length;

  const totalCount = todayHabits.length;

  const percentage =
    totalCount === 0
      ? 0
      : Math.round((completedCount / totalCount) * 100);

  function openAddModal() {
    setEditingId(null);
    setTitle("");
    setDescription("");
    setFrequency("Daily");
    setSelectedDays(days);
    setModalVisible(true);
  }

  function openEditModal(habit) {
    setEditingId(habit.id);
    setTitle(habit.title);
    setDescription(habit.description);
    setFrequency(habit.frequency);
    setSelectedDays(habit.selectedDays);
    setModalVisible(true);
  }

  function changeFrequency(value) {
    setFrequency(value);

    if (value === "Daily") {
      setSelectedDays(days);
    } else if (value === "Weekdays") {
      setSelectedDays(["Mon", "Tue", "Wed", "Thu", "Fri"]);
    } else if (value === "Weekends") {
      setSelectedDays(["Sat", "Sun"]);
    } else {
      setSelectedDays([]);
    }
  }

  function toggleDay(day) {
    if (selectedDays.includes(day)) {
      setSelectedDays(selectedDays.filter((item) => item !== day));
    } else {
      setSelectedDays([...selectedDays, day]);
    }
  }

  function saveHabit() {
    if (title.trim() === "") {
      Alert.alert("Missing title", "Please enter a habit name.");
      return;
    }

    if (selectedDays.length === 0) {
      Alert.alert("Select days", "Please select at least one day.");
      return;
    }

    const newHabit = {
      id: editingId || Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      frequency,
      selectedDays,
      completedDates: [],
    };

    if (editingId) {
      setHabits(
        habits.map((habit) =>
          habit.id === editingId
            ? { ...newHabit, completedDates: habit.completedDates }
            : habit
        )
      );
    } else {
      setHabits([...habits, newHabit]);
    }

    setModalVisible(false);
  }

  function toggleCompletion(habitId) {
    setHabits(
      habits.map((habit) => {
        if (habit.id !== habitId) {
          return habit;
        }

        const isCompleted = habit.completedDates.includes(selectedDate);

        const updatedDates = isCompleted
          ? habit.completedDates.filter((date) => date !== selectedDate)
          : [...habit.completedDates, selectedDate];

        return {
          ...habit,
          completedDates: updatedDates,
        };
      })
    );
  }

  function deleteHabit(habitId) {
    Alert.alert(
      "Delete Habit",
      "Are you sure you want to delete this habit?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            setHabits(habits.filter((habit) => habit.id !== habitId));
          },
        },
      ]
    );
  }

  function getWeekCompletion(habit) {
    return weekDates.map((day) =>
      habit.completedDates.includes(day.date)
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.heading}>Habit Tracker</Text>
            <Text style={styles.subtitle}>
              Small daily wins build big semester momentum.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.addButton}
            onPress={openAddModal}
          >
            <Text style={styles.addButtonText}>+ Add</Text>
          </TouchableOpacity>
        </View>

       
        <View style={styles.weekContainer}>
          {weekDates.map((day) => (
            <TouchableOpacity
              key={day.date}
              style={[
                styles.dayButton,
                selectedDate === day.date && styles.selectedDay,
              ]}
              onPress={() => setSelectedDate(day.date)}
            >
              <Text
                style={[
                  styles.dayName,
                  selectedDate === day.date && styles.selectedDayText,
                ]}
              >
                {day.name.substring(0, 1)}
              </Text>

              <Text
                style={[
                  styles.dayNumber,
                  selectedDate === day.date && styles.selectedDayText,
                ]}
              >
                {day.number}
              </Text>
            </TouchableOpacity>
          ))}
        </View>


        <View style={styles.summaryCard}>
          <View style={styles.summaryDetails}>
            <Text style={styles.summaryLabel}>
              {selectedDate === today ? "Today's Habits" : "Daily Habits"}
            </Text>

            <Text style={styles.summaryCount}>
              {completedCount} of {totalCount} completed
            </Text>

            <Text style={styles.summaryMessage}>
              {percentage === 100
                ? "Amazing! You completed all your habits."
                : "Keep your healthy study rhythm going!"}
            </Text>
          </View>

          <View style={styles.percentageCircle}>
            <Text style={styles.percentageText}>{percentage}%</Text>
          </View>
        </View>

        
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your Habits</Text>
          <Text style={styles.sectionCount}>
            {totalCount} {totalCount === 1 ? "habit" : "habits"}
          </Text>
        </View>

        {todayHabits.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyEmoji}>🌷</Text>
            <Text style={styles.emptyTitle}>No habits for this day</Text>
            <Text style={styles.emptyText}>
              Add a habit or choose another day to see your routine.
            </Text>
          </View>
        ) : (
          todayHabits.map((habit, index) => {
            const isCompleted =
              habit.completedDates.includes(selectedDate);

            const weeklyProgress = getWeekCompletion(habit);

            return (
              <View key={habit.id} style={styles.habitCard}>
                <View style={styles.habitTop}>
                  <View
                    style={[
                      styles.habitIcon,
                      index % 3 === 0
                        ? styles.pinkIcon
                        : index % 3 === 1
                        ? styles.yellowIcon
                        : styles.coralIcon,
                    ]}
                  >
                    <Text style={styles.habitEmoji}>
                      {index % 3 === 0
                        ? "💧"
                        : index % 3 === 1
                        ? "📖"
                        : "🌸"}
                    </Text>
                  </View>

                  <View style={styles.habitDetails}>
                    <Text style={styles.habitTitle}>{habit.title}</Text>

                    <Text style={styles.habitDescription}>
                      {habit.description || habit.frequency}
                    </Text>

                    <Text style={styles.frequencyText}>
                      {habit.frequency}
                    </Text>
                  </View>

                  <TouchableOpacity
                    style={[
                      styles.checkButton,
                      isCompleted && styles.completedButton,
                    ]}
                    onPress={() => toggleCompletion(habit.id)}
                  >
                    <Text
                      style={[
                        styles.checkText,
                        isCompleted && styles.completedCheckText,
                      ]}
                    >
                      {isCompleted ? "✓" : ""}
                    </Text>
                  </TouchableOpacity>
                </View>

                {/* Weekly Completion Indicators */}
                <View style={styles.weeklyRow}>
                  <Text style={styles.weeklyLabel}>This week</Text>

                  <View style={styles.weeklyDots}>
                    {weeklyProgress.map((done, index) => (
                      <View
                        key={index}
                        style={[
                          styles.weekDot,
                          done && styles.completedDot,
                        ]}
                      />
                    ))}
                  </View>
                </View>

               
                <View style={styles.habitActions}>
                  <TouchableOpacity
                    onPress={() => openEditModal(habit)}
                  >
                    <Text style={styles.editText}>Edit</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => deleteHabit(habit.id)}
                  >
                    <Text style={styles.deleteText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })
        )}

        <View style={styles.encouragementCard}>
          <Text style={styles.encouragementEmoji}>✨</Text>
          <View style={styles.encouragementDetails}>
            <Text style={styles.encouragementTitle}>
              Every small step counts!
            </Text>
            <Text style={styles.encouragementText}>
              Stay consistent and build habits one day at a time.
            </Text>
          </View>
        </View>

      </ScrollView>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalCard}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>
                  {editingId ? "Edit Habit" : "Create a Habit"}
                </Text>

                <TouchableOpacity
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.closeButton}>×</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.inputLabel}>Habit Name</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Read for 20 minutes"
                placeholderTextColor="#B69A96"
                value={title}
                onChangeText={setTitle}
              />

              <Text style={styles.inputLabel}>Description (Optional)</Text>
              <TextInput
                style={styles.input}
                placeholder="Add a short description"
                placeholderTextColor="#B69A96"
                value={description}
                onChangeText={setDescription}
              />

              <Text style={styles.inputLabel}>Frequency</Text>

              <View style={styles.frequencyOptions}>
                {["Daily", "Weekdays", "Weekends", "Custom"].map(
                  (item) => (
                    <TouchableOpacity
                      key={item}
                      style={[
                        styles.frequencyButton,
                        frequency === item &&
                          styles.selectedFrequency,
                      ]}
                      onPress={() => changeFrequency(item)}
                    >
                      <Text
                        style={[
                          styles.frequencyButtonText,
                          frequency === item &&
                            styles.selectedFrequencyText,
                        ]}
                      >
                        {item}
                      </Text>
                    </TouchableOpacity>
                  )
                )}
              </View>

              {frequency === "Custom" && (
                <>
                  <Text style={styles.inputLabel}>Choose Days</Text>

                  <View style={styles.customDays}>
                    {days.map((day) => (
                      <TouchableOpacity
                        key={day}
                        style={[
                          styles.customDayButton,
                          selectedDays.includes(day) &&
                            styles.selectedCustomDay,
                        ]}
                        onPress={() => toggleDay(day)}
                      >
                        <Text
                          style={[
                            styles.customDayText,
                            selectedDays.includes(day) &&
                              styles.selectedCustomDayText,
                          ]}
                        >
                          {day.substring(0, 1)}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </>
              )}

              <TouchableOpacity
                style={styles.saveButton}
                onPress={saveHabit}
              >
                <Text style={styles.saveButtonText}>
                  {editingId ? "Save Changes" : "Create Habit"}
                </Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFF5E9",
  },
  container: {
    padding: 20,
    paddingBottom: 115,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 22,
  },
  headerText: {
    flex: 1,
    marginRight: 8,
  },
  heading: {
    fontSize: 24,
    fontWeight: "800",
    color: "#552338",
  },
  subtitle: {
    fontSize: 13,
    color: "#9B8178",
    marginTop: 5,
    lineHeight: 19,
  },
  addButton: {
    backgroundColor: "#922D50",
    paddingHorizontal: 15,
    paddingVertical: 11,
    borderRadius: 25,
  },
  addButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 13,
  },
  weekContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  dayButton: {
    width: "13%",
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 13,
    backgroundColor: "#FFFAF5",
    borderWidth: 1,
    borderColor: "#EED8D0",
  },
  selectedDay: {
    backgroundColor: "#922D50",
    borderColor: "#922D50",
  },
  dayName: {
    color: "#7A4755",
    fontWeight: "700",
    fontSize: 12,
  },
  dayNumber: {
    color: "#552338",
    fontWeight: "700",
    fontSize: 13,
    marginTop: 5,
  },
  selectedDayText: {
    color: "#FFFFFF",
  },
  summaryCard: {
    backgroundColor: "#FEF2D0",
    borderColor: "#F4D68A",
    borderWidth: 1,
    borderRadius: 22,
    padding: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },
  summaryDetails: {
    flex: 1,
    marginRight: 10,
  },
  summaryLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#552338",
  },
  summaryCount: {
    fontSize: 20,
    fontWeight: "800",
    color: "#552338",
    marginTop: 6,
  },
  summaryMessage: {
    fontSize: 12,
    color: "#9B8178",
    marginTop: 5,
  },
  percentageCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: "#FFFAF5",
    borderWidth: 5,
    borderColor: "#C94F70",
    justifyContent: "center",
    alignItems: "center",
  },
  percentageText: {
    fontSize: 15,
    fontWeight: "800",
    color: "#922D50",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#552338",
  },
  sectionCount: {
    fontSize: 12,
    color: "#9B8178",
  },
  habitCard: {
    backgroundColor: "#FFFAF5",
    borderWidth: 1,
    borderColor: "#EED8D0",
    borderRadius: 20,
    padding: 14,
    marginBottom: 12,
  },
  habitTop: {
    flexDirection: "row",
    alignItems: "center",
  },
  habitIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  pinkIcon: {
    backgroundColor: "#F8DDE0",
  },
  yellowIcon: {
    backgroundColor: "#FEF2D0",
  },
  coralIcon: {
    backgroundColor: "#F3A096",
  },
  habitEmoji: {
    fontSize: 23,
  },
  habitDetails: {
    flex: 1,
    marginLeft: 12,
  },
  habitTitle: {
    color: "#552338",
    fontSize: 14,
    fontWeight: "700",
  },
  habitDescription: {
    color: "#9B8178",
    fontSize: 11,
    marginTop: 4,
  },
  frequencyText: {
    color: "#922D50",
    fontSize: 10,
    fontWeight: "700",
    marginTop: 5,
  },
  checkButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#922D50",
    justifyContent: "center",
    alignItems: "center",
  },
  completedButton: {
    backgroundColor: "#922D50",
  },
  checkText: {
    color: "#922D50",
    fontWeight: "800",
    fontSize: 18,
  },
  completedCheckText: {
    color: "#FFFFFF",
  },
  weeklyRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 15,
  },
  weeklyLabel: {
    fontSize: 11,
    color: "#9B8178",
    fontWeight: "600",
  },
  weeklyDots: {
    flexDirection: "row",
    gap: 7,
  },
  weekDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#EED8D0",
  },
  completedDot: {
    backgroundColor: "#922D50",
  },
  habitActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 20,
    marginTop: 13,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#F2E5DE",
  },
  editText: {
    color: "#922D50",
    fontWeight: "700",
    fontSize: 12,
  },
  deleteText: {
    color: "#BA4A4A",
    fontWeight: "700",
    fontSize: 12,
  },
  emptyCard: {
    backgroundColor: "#FFFAF5",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EED8D0",
  },
  emptyEmoji: {
    fontSize: 35,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#552338",
    marginTop: 10,
  },
  emptyText: {
    color: "#9B8178",
    fontSize: 12,
    textAlign: "center",
    marginTop: 6,
    lineHeight: 18,
  },
  encouragementCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8DDE0",
    padding: 16,
    borderRadius: 18,
    marginTop: 10,
  },
  encouragementEmoji: {
    fontSize: 25,
    marginRight: 12,
  },
  encouragementDetails: {
    flex: 1,
  },
  encouragementTitle: {
    color: "#552338",
    fontWeight: "800",
    fontSize: 13,
  },
  encouragementText: {
    color: "#7A4755",
    fontSize: 11,
    marginTop: 4,
    lineHeight: 17,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(40, 15, 25, 0.45)",
    justifyContent: "center",
    padding: 20,
  },
  modalCard: {
    backgroundColor: "#FFFAF5",
    borderRadius: 24,
    padding: 22,
    maxHeight: "85%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 21,
    fontWeight: "800",
    color: "#552338",
  },
  closeButton: {
    fontSize: 30,
    color: "#922D50",
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#552338",
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    backgroundColor: "#FFF5E9",
    borderWidth: 1,
    borderColor: "#EED8D0",
    borderRadius: 13,
    padding: 13,
    fontSize: 13,
    color: "#552338",
  },
  frequencyOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  frequencyButton: {
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#EED8D0",
    backgroundColor: "#FFF5E9",
  },
  selectedFrequency: {
    backgroundColor: "#922D50",
    borderColor: "#922D50",
  },
  frequencyButtonText: {
    color: "#7A4755",
    fontSize: 11,
    fontWeight: "600",
  },
  selectedFrequencyText: {
    color: "#FFFFFF",
  },
  customDays: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 5,
  },
  customDayButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#EED8D0",
    justifyContent: "center",
    alignItems: "center",
  },
  selectedCustomDay: {
    backgroundColor: "#922D50",
    borderColor: "#922D50",
  },
  customDayText: {
    color: "#7A4755",
    fontWeight: "700",
  },
  selectedCustomDayText: {
    color: "#FFFFFF",
  },
  saveButton: {
    backgroundColor: "#922D50",
    padding: 15,
    borderRadius: 25,
    alignItems: "center",
    marginTop: 25,
    marginBottom: 8,
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },
});
