
import React, { useState } from "react";
import {View,Text,ScrollView,TouchableOpacity,TextInput, Modal,Alert,StyleSheet,SafeAreaView,} from "react-native";

const today = new Date().toISOString().split("T")[0];

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const initialHabits = [
  {
    id: "1",
    title: "Wake up early",
    description: "Start the day on time",
    frequency: "Daily",
    selectedDays: days,
    completedDates: [],
  },
  {
    id: "2",
    title: "Drink enough water",
    description: "Stay hydrated",
    frequency: "Daily",
    selectedDays: days,
    completedDates: [],
  },
  {
    id: "3",
    title: "Study for 2 hours",
    description: "Focus on your studies",
    frequency: "Weekdays",
    selectedDays: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    completedDates: [],
  },
];

const frequencies = ["Daily", "Weekdays", "Weekends", "Custom"];

export default function Habits() {
  const [habits, setHabits] = useState(initialHabits);

  const [modalVisible, setModalVisible] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [frequency, setFrequency] = useState("Daily");
  const [selectedDays, setSelectedDays] = useState(days);

  const todayName = days[(new Date().getDay() + 6) % 7];

  const todayHabits = habits.filter((habit) =>
    habit.selectedDays.includes(todayName)
  );

  const completedCount = todayHabits.filter((habit) =>
    habit.completedDates.includes(today)
  ).length;

  const progress =
    todayHabits.length === 0
      ? 0
      : Math.round((completedCount / todayHabits.length) * 100);

  const openAddModal = () => {
    setEditingId(null);
    setTitle("");
    setDescription("");
    setFrequency("Daily");
    setSelectedDays(days);
    setModalVisible(true);
  };

  const openEditModal = (habit) => {
    setEditingId(habit.id);
    setTitle(habit.title);
    setDescription(habit.description);
    setFrequency(habit.frequency);
    setSelectedDays(habit.selectedDays);
    setModalVisible(true);
  };

  const changeFrequency = (value) => {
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
  };

  const toggleDay = (day) => {
    setSelectedDays((previous) =>
      previous.includes(day)
        ? previous.filter((item) => item !== day)
        : [...previous, day]
    );
  };

  const saveHabit = () => {
    if (!title.trim()) {
      Alert.alert("Missing Information", "Please enter a habit title.");
      return;
    }

    if (selectedDays.length === 0) {
      Alert.alert("Select Days", "Please select at least one day.");
      return;
    }

    const habit = {
      id: editingId || Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      frequency,
      selectedDays,
      completedDates: [],
    };

    if (editingId) {
      setHabits((previous) =>
        previous.map((item) =>
          item.id === editingId
            ? { ...habit, completedDates: item.completedDates }
            : item
        )
      );
    } else {
      setHabits((previous) => [...previous, habit]);
    }

    setModalVisible(false);
  };

  const toggleCompletion = (id) => {
    setHabits((previous) =>
      previous.map((habit) => {
        if (habit.id !== id) return habit;

        const alreadyCompleted = habit.completedDates.includes(today);

        return {
          ...habit,
          completedDates: alreadyCompleted
            ? habit.completedDates.filter((date) => date !== today)
            : [...habit.completedDates, today],
        };
      })
    );
  };

  const deleteHabit = (id) => {
    Alert.alert(
      "Delete Habit",
      "Are you sure you want to delete this habit?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            setHabits((previous) =>
              previous.filter((habit) => habit.id !== id)
            );
          },
        },
      ]
    );
  };

  const getFrequencyText = (habit) => {
    return habit.frequency === "Custom"
      ? habit.selectedDays.join(", ")
      : habit.frequency;
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.heading}>My Habits</Text>
          <Text style={styles.subtitle}>
            Build routines, one day at a time
          </Text>
        </View>

        <View style={styles.progressCard}>
          <Text style={styles.progressLabel}>Today's progress</Text>

          <View style={styles.progressInfo}>
            <Text style={styles.progressNumber}>{progress}%</Text>
            <Text style={styles.progressCount}>
              {completedCount} of {todayHabits.length} completed
            </Text>
          </View>

          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${progress}%` },
              ]}
            />
          </View>

          <Text style={styles.progressMessage}>
            {todayHabits.length === 0
              ? "No habits scheduled for today."
              : progress === 100
              ? "Amazing! All today's habits are complete."
              : "Keep going! Every small step counts."}
          </Text>
        </View>

        <View style={styles.habitsSection}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Your habits</Text>
              <Text style={styles.sectionSubtitle}>
                Mark each habit when you complete it
              </Text>
            </View>

            <Text style={styles.habitCount}>
              {habits.length} habits
            </Text>
          </View>

          {habits.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyEmoji}>🌱</Text>
              <Text style={styles.emptyTitle}>No habits yet</Text>
              <Text style={styles.emptyText}>
                Add your first habit and start building a routine.
              </Text>
            </View>
          ) : (
            habits.map((habit) => {
              const isScheduledToday =
                habit.selectedDays.includes(todayName);

              const isCompleted =
                habit.completedDates.includes(today);

              return (
                <View key={habit.id} style={styles.habitCard}>
                  <View style={styles.habitDetails}>
                    <Text style={styles.habitTitle}>
                      {habit.title}
                    </Text>

                    {!!habit.description && (
                      <Text style={styles.habitDescription}>
                        {habit.description}
                      </Text>
                    )}

                    <Text style={styles.frequencyText}>
                      {getFrequencyText(habit)}
                    </Text>

                    {!isScheduledToday && (
                      <Text style={styles.notTodayText}>
                        Not scheduled for today
                      </Text>
                    )}
                  </View>

                  <View style={styles.habitActions}>
                    <TouchableOpacity
                      style={[
                        styles.checkButton,
                        isCompleted && styles.checkedButton,
                        !isScheduledToday && styles.disabledButton,
                      ]}
                      disabled={!isScheduledToday}
                      onPress={() => toggleCompletion(habit.id)}
                    >
                      <Text
                        style={[
                          styles.checkText,
                          isCompleted && styles.checkedText,
                        ]}
                      >
                        {isCompleted ? "✓" : "+"}
                      </Text>
                    </TouchableOpacity>

                    <View style={styles.smallActions}>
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
                </View>
              );
            })
          )}
        </View>

        <TouchableOpacity
          style={styles.addButton}
          onPress={openAddModal}
        >
          <Text style={styles.addButtonText}>+ Add New Habit</Text>
        </TouchableOpacity>

        <View style={styles.tipCard}>
          <Text style={styles.tipTitle}>A little reminder</Text>
          <Text style={styles.tipText}>
            Consistency matters more than perfection. Focus on building
            habits that fit your daily routine.
          </Text>
        </View>
      </ScrollView>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.modalTitle}>
                {editingId ? "Edit Habit" : "Create a Habit"}
              </Text>

              <Text style={styles.inputLabel}>Habit title</Text>
              <TextInput
                style={styles.input}
                value={title}
                onChangeText={setTitle}
                placeholder="e.g. Read for 20 minutes"
                placeholderTextColor="#A98D87"
              />

              <Text style={styles.inputLabel}>Description (optional)</Text>
              <TextInput
                style={styles.input}
                value={description}
                onChangeText={setDescription}
                placeholder="Add a short description"
                placeholderTextColor="#A98D87"
              />

              <Text style={styles.inputLabel}>Frequency</Text>
              <View style={styles.frequencyOptions}>
                {frequencies.map((item) => (
                  <TouchableOpacity
                    key={item}
                    style={[
                      styles.frequencyOption,
                      frequency === item && styles.selectedFrequency,
                    ]}
                    onPress={() => changeFrequency(item)}
                  >
                    <Text
                      style={[
                        styles.frequencyOptionText,
                        frequency === item &&
                          styles.selectedFrequencyText,
                      ]}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.inputLabel}>Choose days</Text>
              <View style={styles.daysRow}>
                {days.map((day) => (
                  <TouchableOpacity
                    key={day}
                    style={[
                      styles.dayButton,
                      selectedDays.includes(day) &&
                        styles.selectedDayButton,
                    ]}
                    onPress={() => {
                      if (frequency === "Custom") {
                        toggleDay(day);
                      }
                    }}
                  >
                    <Text
                      style={[
                        styles.dayText,
                        selectedDays.includes(day) &&
                          styles.selectedDayText,
                      ]}
                    >
                      {day}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.helperText}>
                For Daily, Weekdays and Weekends, days are selected
                automatically. Choose Custom to select your own days.
              </Text>

              <TouchableOpacity
                style={styles.saveButton}
                onPress={saveHabit}
              >
                <Text style={styles.saveButtonText}>
                  {editingId ? "Save Changes" : "Create Habit"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF5E9" },
  header: { padding: 22, paddingBottom: 20 },
  heading: { fontSize: 27, fontWeight: "bold", color: "#552338" },
  subtitle: { color: "#9B8178", fontSize: 13, marginTop: 5 },
  progressCard: {
    backgroundColor: "#922D50",
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 21,
  },
  progressLabel: { color: "#F8DDE0", fontSize: 13 },
  progressInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
    marginBottom: 13,
  },
  progressNumber: { color: "#FFFFFF", fontSize: 34, fontWeight: "bold" },
  progressCount: { color: "#F8DDE0", fontSize: 11 },
  progressBar: {
    height: 10,
    backgroundColor: "#6F2943",
    borderRadius: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#F4D68A",
    borderRadius: 10,
  },
  progressMessage: { color: "#FFFFFF", fontSize: 11, marginTop: 12 },
  habitsSection: { marginHorizontal: 20, marginTop: 25 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  sectionTitle: { fontSize: 18, fontWeight: "bold", color: "#552338" },
  sectionSubtitle: { color: "#9B8178", fontSize: 11, marginTop: 5 },
  habitCount: { color: "#9B8178", fontSize: 11 },
  habitCard: {
    backgroundColor: "#FFFAF5",
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "#EED8D0",
    padding: 15,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  habitDetails: { flex: 1, marginRight: 8 },
  habitTitle: { color: "#552338", fontSize: 14, fontWeight: "bold" },
  habitDescription: { color: "#9B8178", fontSize: 11, marginTop: 5 },
  frequencyText: {
    color: "#C94F70",
    fontSize: 10,
    fontWeight: "bold",
    marginTop: 7,
  },
  notTodayText: { color: "#9B8178", fontSize: 10, marginTop: 5 },
  habitActions: { alignItems: "center" },
  checkButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "#C94F70",
    justifyContent: "center",
    alignItems: "center",
  },
  checkedButton: { backgroundColor: "#C94F70" },
  disabledButton: { opacity: 0.35 },
  checkText: { color: "#922D50", fontSize: 19, fontWeight: "bold" },
  checkedText: { color: "#FFFFFF" },
  smallActions: { flexDirection: "row", gap: 10, marginTop: 10 },
  editText: { color: "#922D50", fontSize: 10, fontWeight: "bold" },
  deleteText: { color: "#C94F70", fontSize: 10, fontWeight: "bold" },
  emptyCard: {
    backgroundColor: "#FFFAF5",
    borderRadius: 18,
    padding: 25,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EED8D0",
  },
  emptyEmoji: { fontSize: 32, marginBottom: 10 },
  emptyTitle: { color: "#552338", fontSize: 16, fontWeight: "bold" },
  emptyText: {
    color: "#9B8178",
    fontSize: 12,
    textAlign: "center",
    marginTop: 6,
  },
  addButton: {
    backgroundColor: "#922D50",
    marginHorizontal: 20,
    marginTop: 10,
    padding: 16,
    borderRadius: 15,
    alignItems: "center",
  },
  addButtonText: { color: "#FFFFFF", fontWeight: "bold", fontSize: 14 },
  tipCard: {
    backgroundColor: "#F4D68A",
    marginHorizontal: 20,
    marginTop: 18,
    marginBottom: 28,
    padding: 17,
    borderRadius: 17,
  },
  tipTitle: { color: "#552338", fontSize: 14, fontWeight: "bold" },
  tipText: { color: "#552338", fontSize: 12, lineHeight: 19, marginTop: 6 },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(45,20,30,0.45)",
    justifyContent: "center",
    padding: 20,
  },
  modalCard: {
    backgroundColor: "#FFF5E9",
    borderRadius: 22,
    padding: 20,
    maxHeight: "90%",
  },
  modalTitle: {
    color: "#552338",
    fontSize: 21,
    fontWeight: "bold",
    marginBottom: 15,
  },
  inputLabel: {
    color: "#552338",
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 7,
    marginTop: 12,
  },
  input: {
    backgroundColor: "#FFFAF5",
    borderWidth: 1,
    borderColor: "#EED8D0",
    borderRadius: 11,
    padding: 12,
    color: "#552338",
  },
  frequencyOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  frequencyOption: {
    backgroundColor: "#F8DDE0",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
  },
  selectedFrequency: { backgroundColor: "#922D50" },
  frequencyOptionText: {
    color: "#922D50",
    fontSize: 11,
    fontWeight: "600",
  },
  selectedFrequencyText: { color: "#FFFFFF" },
  daysRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 5,
  },
  dayButton: {
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: "#F8DDE0",
    alignItems: "center",
    justifyContent: "center",
  },
  selectedDayButton: { backgroundColor: "#922D50" },
  dayText: { color: "#922D50", fontSize: 11, fontWeight: "bold" },
  selectedDayText: { color: "#FFFFFF" },
  helperText: {
    color: "#9B8178",
    fontSize: 10,
    lineHeight: 16,
    marginTop: 9,
  },
  saveButton: {
    backgroundColor: "#922D50",
    padding: 15,
    borderRadius: 13,
    alignItems: "center",
    marginTop: 22,
  },
  saveButtonText: { color: "#FFFFFF", fontWeight: "bold" },
  cancelButton: { padding: 13, alignItems: "center", marginBottom: 5 },
  cancelButtonText: { color: "#9B8178", fontWeight: "600" },
});
