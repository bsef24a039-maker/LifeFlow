
import { useState } from "react";
import {Alert,  Modal, SafeAreaView,ScrollView, StyleSheet,
         Text,TextInput, TouchableOpacity,View,} from "react-native";

// Get today's date
const today = new Date().toISOString().split("T")[0];


const initialActivities = [
  {
    id: "1",
    title: "Database Systems",
    date: today,
    startTime: "09:00 AM",
    endTime: "10:30 AM",
    category: "Class",
  },
  {
    id: "2",
    title: "React Native Practice",
    date: today,
    startTime: "11:00 AM",
    endTime: "12:00 PM",
    category: "Study",
  },
  {
    id: "3",
    title: "Software Design",
    date: today,
    startTime: "02:00 PM",
    endTime: "03:00 PM",
    category: "Class",
  },
];

const categories = ["Class", "Study", "Personal"];

export default function Schedule() {
  const [activities, setActivities] = useState(initialActivities);

  const [view, setView] = useState("Daily");
  const [selectedDate, setSelectedDate] = useState(today);

  const [modalVisible, setModalVisible] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [title, setTitle] = useState("");
  const [date, setDate] = useState(today);
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [category, setCategory] = useState("Class");


  const getWeekDates = () => {
    const selected = new Date(selectedDate + "T12:00:00");

    const day = selected.getDay();
    const mondayOffset = day === 0 ? -6 : 1 - day;

    const monday = new Date(selected);
    monday.setDate(selected.getDate() + mondayOffset);

    const dates = [];

    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(monday);
      currentDate.setDate(monday.getDate() + i);

      dates.push(currentDate.toISOString().split("T")[0]);
    }

    return dates;
  };

  const weekDates = getWeekDates();

  // Convert time into minutes for correct sorting
  const getTimeValue = (time) => {
    const parts = time.trim().split(" ");
    const timeParts = parts[0].split(":");

    let hours = Number(timeParts[0]);
    const minutes = Number(timeParts[1]);
    const period = parts[1]?.toUpperCase();

    if (period === "PM" && hours !== 12) {
      hours += 12;
    }

    if (period === "AM" && hours === 12) {
      hours = 0;
    }

    return hours * 60 + minutes;
  };

  // Show activities according to selected view
  const visibleActivities = activities
    .filter((activity) => {
      if (view === "Daily") {
        return activity.date === selectedDate;
      }

      return weekDates.includes(activity.date);
    })
    .sort((a, b) => {
      if (a.date !== b.date) {
        return a.date.localeCompare(b.date);
      }

      return getTimeValue(a.startTime) - getTimeValue(b.startTime);
    });

  // Open empty form for adding an activity
  const openAddModal = () => {
    setEditingId(null);
    setTitle("");
    setDate(selectedDate);
    setStartTime("");
    setEndTime("");
    setCategory("Class");
    setModalVisible(true);
  };

  // Open form with existing activity details
  const openEditModal = (activity) => {
    setEditingId(activity.id);
    setTitle(activity.title);
    setDate(activity.date);
    setStartTime(activity.startTime);
    setEndTime(activity.endTime);
    setCategory(activity.category);
    setModalVisible(true);
  };

  
  const saveActivity = () => {
    if (
      !title.trim() ||
      !date.trim() ||
      !startTime.trim() ||
      !endTime.trim()
    ) {
      Alert.alert("Missing Information", "Please fill in all fields.");
      return;
    }

    const dateValue = new Date(date.trim() + "T00:00:00");

    if (Number.isNaN(dateValue.getTime())) {
      Alert.alert("Invalid Date", "Enter a valid date.");
      return;
    }

    const newActivity = {
      id: editingId || Date.now().toString(),
      title: title.trim(),
      date: date.trim(),
      startTime: startTime.trim(),
      endTime: endTime.trim(),
      category: category,
    };

    if (editingId) {
    
      setActivities((previous) =>
        previous.map((item) =>
          item.id === editingId ? newActivity : item
        )
      );
    } else {
      
      setActivities((previous) => [...previous, newActivity]);
    }

    setSelectedDate(date.trim());
    setView("Daily");
    setModalVisible(false);
  };

  const deleteActivity = (id) => {
    Alert.alert(
      "Delete Activity",
      "Are you sure you want to delete this activity?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            setActivities((previous) =>
              previous.filter((item) => item.id !== id)
            );
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.heading}>My Schedule</Text>
          <Text style={styles.subtitle}>
            Organize your classes and activities
          </Text>
        </View>

        {/* Daily and Weekly buttons */}
        <View style={styles.viewSelector}>
          {["Daily", "Weekly"].map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.viewButton,
                view === item && styles.activeViewButton,
              ]}
              onPress={() => setView(item)}
            >
              <Text
                style={[
                  styles.viewButtonText,
                  view === item && styles.activeViewText,
                ]}
              >
                {item} View
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Date selection */}
        <View style={styles.dateCard}>
          <Text style={styles.sectionTitle}>Select Date</Text>

          <TextInput
            style={styles.dateInput}
            value={selectedDate}
            onChangeText={setSelectedDate}
            placeholder="YYYY-MM-DD"
            placeholderTextColor="#A98D87"
          />

          <Text style={styles.helperText}>
            Enter date in YYYY-MM-DD format
          </Text>
        </View>

        {/* Activities list */}
        <View style={styles.activitiesSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              {view === "Daily" ? "Daily Activities" : "Weekly Activities"}
            </Text>

            <Text style={styles.activityCount}>
              {visibleActivities.length} activities
            </Text>
          </View>

          {visibleActivities.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyEmoji}>🌸</Text>
              <Text style={styles.emptyTitle}>
                Nothing planned yet
              </Text>
              <Text style={styles.emptyText}>
                Add a class, study session or personal activity.
              </Text>
            </View>
          ) : (
            visibleActivities.map((activity) => (
              <View key={activity.id} style={styles.activityCard}>
                <View style={styles.activityTop}>
                  <View style={styles.activityInfo}>
                    <Text style={styles.activityTitle}>
                      {activity.title}
                    </Text>

                    <Text style={styles.activityDate}>
                      {activity.date}
                    </Text>

                    <Text style={styles.activityTime}>
                      {activity.startTime} - {activity.endTime}
                    </Text>
                  </View>

                  <View
                    style={[
                      styles.categoryBadge,
                      activity.category === "Class"
                        ? styles.classBadge
                        : activity.category === "Study"
                        ? styles.studyBadge
                        : styles.personalBadge,
                    ]}
                  >
                    <Text style={styles.categoryText}>
                      {activity.category}
                    </Text>
                  </View>
                </View>

                {/* Edit and Delete buttons */}
                <View style={styles.actionRow}>
                  <TouchableOpacity
                    onPress={() => openEditModal(activity)}
                  >
                    <Text style={styles.editText}>✎ Edit</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => deleteActivity(activity.id)}
                  >
                    <Text style={styles.deleteText}>× Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </View>

        {/* Add Activity button */}
        <TouchableOpacity
          style={styles.addButton}
          onPress={openAddModal}
        >
          <Text style={styles.addButtonText}>+ Add Activity</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Add and Edit Modal */}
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
                {editingId ? "Edit Activity" : "Add Activity"}
              </Text>

              <Text style={styles.inputLabel}>Activity Title</Text>
              <TextInput
                style={styles.input}
                value={title}
                onChangeText={setTitle}
                placeholder="Enter activity title"
                placeholderTextColor="#A98D87"
              />

              <Text style={styles.inputLabel}>Date</Text>
              <TextInput
                style={styles.input}
                value={date}
                onChangeText={setDate}
                placeholder="YYYY-MM-DD"
                placeholderTextColor="#A98D87"
              />

              <Text style={styles.inputLabel}>Start Time</Text>
              <TextInput
                style={styles.input}
                value={startTime}
                onChangeText={setStartTime}
                placeholder="09:00 AM"
                placeholderTextColor="#A98D87"
              />

              <Text style={styles.inputLabel}>End Time</Text>
              <TextInput
                style={styles.input}
                value={endTime}
                onChangeText={setEndTime}
                placeholder="10:30 AM"
                placeholderTextColor="#A98D87"
              />

              <Text style={styles.inputLabel}>Category</Text>

              <View style={styles.categoryOptions}>
                {categories.map((item) => (
                  <TouchableOpacity
                    key={item}
                    style={[
                      styles.categoryOption,
                      category === item && styles.selectedCategory,
                    ]}
                    onPress={() => setCategory(item)}
                  >
                    <Text
                      style={[
                        styles.categoryOptionText,
                        category === item && styles.selectedCategoryText,
                      ]}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <TouchableOpacity
                style={styles.saveButton}
                onPress={saveActivity}
              >
                <Text style={styles.saveButtonText}>
                  {editingId ? "Save Changes" : "Add Activity"}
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
  container: {
    flex: 1,
    backgroundColor: "#FFF5E9",
  },
  scrollContent: {
    paddingBottom: 115,
  },
  header: {
    padding: 22,
    paddingBottom: 18,
  },
  heading: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#552338",
  },
  subtitle: {
    fontSize: 13,
    color: "#9B8178",
    marginTop: 5,
  },
  viewSelector: {
    flexDirection: "row",
    marginHorizontal: 20,
    backgroundColor: "#F8DDE0",
    padding: 5,
    borderRadius: 14,
  },
  viewButton: {
    flex: 1,
    padding: 11,
    alignItems: "center",
    borderRadius: 11,
  },
  activeViewButton: {
    backgroundColor: "#922D50",
  },
  viewButtonText: {
    color: "#922D50",
    fontWeight: "600",
  },
  activeViewText: {
    color: "#FFFFFF",
  },
  dateCard: {
    backgroundColor: "#FFFAF5",
    margin: 20,
    padding: 17,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#EED8D0",
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#552338",
  },
  dateInput: {
    borderWidth: 1,
    borderColor: "#EED8D0",
    borderRadius: 11,
    padding: 12,
    marginTop: 12,
    color: "#552338",
  },
  helperText: {
    color: "#9B8178",
    fontSize: 10,
    marginTop: 6,
  },
  activitiesSection: {
    marginHorizontal: 20,
    marginTop: 5,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  activityCount: {
    color: "#9B8178",
    fontSize: 11,
  },
  activityCard: {
    backgroundColor: "#FFFAF5",
    borderRadius: 17,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#EED8D0",
  },
  activityTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  activityInfo: {
    flex: 1,
    marginRight: 8,
  },
  activityTitle: {
    color: "#552338",
    fontSize: 15,
    fontWeight: "bold",
  },
  activityDate: {
    color: "#9B8178",
    fontSize: 11,
    marginTop: 7,
  },
  activityTime: {
    color: "#C94F70",
    fontSize: 12,
    marginTop: 5,
  },
  categoryBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 9,
  },
  classBadge: {
    backgroundColor: "#F8DDE0",
  },
  studyBadge: {
    backgroundColor: "#F4D68A",
  },
  personalBadge: {
    backgroundColor: "#E6EAD5",
  },
  categoryText: {
    color: "#552338",
    fontSize: 10,
    fontWeight: "bold",
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 20,
    marginTop: 15,
    borderTopWidth: 1,
    borderTopColor: "#EED8D0",
    paddingTop: 12,
  },
  editText: {
    color: "#922D50",
    fontWeight: "bold",
    fontSize: 12,
  },
  deleteText: {
    color: "#C94F70",
    fontWeight: "bold",
    fontSize: 12,
  },
  emptyCard: {
    backgroundColor: "#FFFAF5",
    borderRadius: 18,
    padding: 25,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EED8D0",
  },
  emptyEmoji: {
    fontSize: 32,
    marginBottom: 10,
  },
  emptyTitle: {
    color: "#552338",
    fontWeight: "bold",
    fontSize: 16,
  },
  emptyText: {
    color: "#9B8178",
    fontSize: 12,
    textAlign: "center",
    marginTop: 6,
  },
  addButton: {
    backgroundColor: "#922D50",
    marginHorizontal: 20,
    marginTop: 12,
    marginBottom: 28,
    padding: 16,
    borderRadius: 15,
    alignItems: "center",
  },
  addButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 14,
  },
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
    marginBottom: 18,
  },
  inputLabel: {
    color: "#552338",
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 7,
    marginTop: 11,
  },
  input: {
    backgroundColor: "#FFFAF5",
    borderWidth: 1,
    borderColor: "#EED8D0",
    borderRadius: 11,
    padding: 12,
    color: "#552338",
  },
  categoryOptions: {
    flexDirection: "row",
    gap: 8,
    marginTop: 5,
  },
  categoryOption: {
    flex: 1,
    backgroundColor: "#F8DDE0",
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  selectedCategory: {
    backgroundColor: "#922D50",
  },
  categoryOptionText: {
    color: "#922D50",
    fontSize: 11,
    fontWeight: "600",
  },
  selectedCategoryText: {
    color: "#FFFFFF",
  },
  saveButton: {
    backgroundColor: "#922D50",
    padding: 15,
    borderRadius: 13,
    alignItems: "center",
    marginTop: 23,
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  cancelButton: {
    padding: 13,
    alignItems: "center",
    marginBottom: 5,
  },
  cancelButtonText: {
    color: "#9B8178",
    fontWeight: "600",
  },
});
