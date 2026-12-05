
import { useState } from "react";
import {
  Alert,
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Planner() {
  const [tasks, setTasks] = useState([
    {
      id: "1",
      title: "Complete assignment",
      date: "2026-12-04",
      time: "09:00 AM",
      priority: "High",
      completed: true,
    },
    {
      id: "2",
      title: "Study for database quiz",
      date: "2026-12-04",
      time: "02:00 PM",
      priority: "High",
      completed: false,
    },
    {
      id: "3",
      title: "Read 10 pages",
      date: "2026-12-04",
      time: "05:00 PM",
      priority: "Normal",
      completed: false,
    },
    {
      id: "4",
      title: "Prepare weekly notes",
      date: "2026-12-04",
      time: "07:00 PM",
      priority: "Low",
      completed: false,
    },
  ]);

  const [taskTitle, setTaskTitle] = useState("");
  const [taskDate, setTaskDate] = useState("2026-12-04");
  const [taskTime, setTaskTime] = useState("10:00 AM");
  const [priority, setPriority] = useState("Normal");

  const [modalVisible, setModalVisible] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [resetVisible, setResetVisible] = useState(false);
  const [resetDate, setResetDate] = useState("2026-12-05");

  // Calculate progress
  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const progress = tasks.length
    ? (completedTasks / tasks.length) * 100
    : 0;

  // Open Add Task Modal
  function openAddTask() {
    setEditingId(null);
    setTaskTitle("");
    setTaskDate("2026-12-04");
    setTaskTime("10:00 AM");
    setPriority("Normal");
    setModalVisible(true);
  }

  // Open Edit Task Modal
  function openEditTask(task) {
    setEditingId(task.id);
    setTaskTitle(task.title);
    setTaskDate(task.date);
    setTaskTime(task.time);
    setPriority(task.priority);
    setModalVisible(true);
  }

  // Save Task
  function saveTask() {
    if (!taskTitle.trim()) {
      Alert.alert("Error", "Please enter a task name.");
      return;
    }

    if (!Date.parse(taskDate)) {
      Alert.alert("Invalid Date", "Please enter a valid date.");
      return;
    }

    const newTask = {
      id: editingId || Date.now().toString(),
      title: taskTitle.trim(),
      date: taskDate,
      time: taskTime,
      priority: priority,
      completed: false,
    };

    if (editingId) {
      setTasks(
        tasks.map((task) =>
          task.id === editingId
            ? { ...task, ...newTask, completed: task.completed }
            : task
        )
      );
    } else {
      setTasks([...tasks, newTask]);
    }

    setModalVisible(false);
  }

  // Complete Task
  function toggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  // Delete Task
  function deleteTask(id) {
    Alert.alert("Delete Task", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          setTasks(tasks.filter((task) => task.id !== id));
        },
      },
    ]);
  }

  // Plan Reset
  function resetTasks() {
    if (!Date.parse(resetDate)) {
      Alert.alert("Invalid Date", "Please enter a valid date.");
      return;
    }

    const unfinished = tasks.filter(
      (task) => !task.completed
    );

    if (unfinished.length === 0) {
      Alert.alert("All Done!", "No unfinished tasks.");
      return;
    }

    setTasks(
      tasks.map((task) =>
        task.completed
          ? task
          : { ...task, date: resetDate }
      )
    );

    setResetVisible(false);
    Alert.alert("Success", "Unfinished tasks rescheduled!");
  }

  // Priority Colors
  function getPriorityStyle(value) {
    if (value === "High") return styles.highPriority;
    if (value === "Low") return styles.lowPriority;
    return styles.normalPriority;
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.smallHeading}>STAY ON TRACK</Text>
          <Text style={styles.heading}>Daily Planner</Text>
          <Text style={styles.subtitle}>
            A little progress every day adds up.
          </Text>
        </View>

        {/* Date Card */}
        <View style={styles.dateCard}>
          <View>
            <Text style={styles.dateLabel}>YOUR PLAN</Text>
            <Text style={styles.dateTitle}>Today's Tasks</Text>
            <Text style={styles.dateSubtitle}>
              Keep your day organised.
            </Text>
          </View>
          <Text style={styles.calendarIcon}>▦</Text>
        </View>

        {/* Progress */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>Task Progress</Text>
            <Text style={styles.progressCount}>
              {completedTasks}/{tasks.length} completed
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
        </View>

        {/* Task List */}
        <View style={styles.listHeader}>
          <Text style={styles.sectionTitle}>Your Tasks</Text>

          <TouchableOpacity
            style={styles.addButton}
            onPress={openAddTask}
          >
            <Text style={styles.addButtonText}>+ Add Task</Text>
          </TouchableOpacity>
        </View>

        {tasks.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>No tasks yet</Text>
            <Text style={styles.emptyText}>
              Add a task to start planning your day.
            </Text>
          </View>
        ) : (
          tasks.map((task) => (
            <View style={styles.taskCard} key={task.id}>
              <TouchableOpacity
                style={[
                  styles.checkCircle,
                  task.completed && styles.checkedCircle,
                ]}
                onPress={() => toggleTask(task.id)}
              >
                {task.completed && (
                  <Text style={styles.checkMark}>✓</Text>
                )}
              </TouchableOpacity>

              <View style={styles.taskDetails}>
                <Text
                  style={[
                    styles.taskTitle,
                    task.completed && styles.completedTitle,
                  ]}
                >
                  {task.title}
                </Text>

                <Text style={styles.taskTime}>
                  {task.date} · {task.time}
                </Text>

                <View
                  style={[
                    styles.priorityBox,
                    getPriorityStyle(task.priority),
                  ]}
                >
                  <Text style={styles.priorityText}>
                    {task.priority} Priority
                  </Text>
                </View>
              </View>

              <View style={styles.taskActions}>
                <TouchableOpacity
                  onPress={() => openEditTask(task)}
                >
                  <Text style={styles.editText}>Edit</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => deleteTask(task.id)}
                >
                  <Text style={styles.deleteText}>×</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}

        {/* Plan Reset */}
        <View style={styles.resetCard}>
          <Text style={styles.resetTitle}>Plan Reset</Text>

          <Text style={styles.resetDescription}>
            Didn't finish everything today? That's okay.
            Move your unfinished tasks to another date.
          </Text>

          <TouchableOpacity
            style={styles.resetButton}
            onPress={() => setResetVisible(true)}
          >
            <Text style={styles.resetButtonText}>
              Reschedule unfinished tasks →
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Add / Edit Modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>
              {editingId ? "Edit Task" : "Add New Task"}
            </Text>

            <Text style={styles.inputLabel}>Task Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your task"
              placeholderTextColor="#9B8178"
              value={taskTitle}
              onChangeText={setTaskTitle}
            />

            <Text style={styles.inputLabel}>Due Date</Text>
            <TextInput
              style={styles.input}
              placeholder="2026-12-04"
              placeholderTextColor="#9B8178"
              value={taskDate}
              onChangeText={setTaskDate}
            />

            <Text style={styles.inputLabel}>Task Time</Text>
            <TextInput
              style={styles.input}
              placeholder="09:30 AM"
              placeholderTextColor="#9B8178"
              value={taskTime}
              onChangeText={setTaskTime}
              autoCapitalize="characters"
            />

            <Text style={styles.inputLabel}>Priority</Text>
            <View style={styles.priorityOptions}>
              {["High", "Normal", "Low"].map((item) => (
                <TouchableOpacity
                  key={item}
                  style={[
                    styles.priorityOption,
                    priority === item && styles.selectedPriority,
                  ]}
                  onPress={() => setPriority(item)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      priority === item && styles.selectedOptionText,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              style={styles.saveButton}
              onPress={saveTask}
            >
              <Text style={styles.saveButtonText}>
                {editingId ? "Save Changes" : "Add Task"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Plan Reset Modal */}
      <Modal
        visible={resetVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setResetVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Plan Reset</Text>

            <Text style={styles.resetModalText}>
              Your unfinished tasks will be moved to the date below.
              Completed tasks will stay unchanged.
            </Text>

            <Text style={styles.inputLabel}>New Date</Text>
            <TextInput
              style={styles.input}
              value={resetDate}
              onChangeText={setResetDate}
              placeholder="2026-12-05"
              placeholderTextColor="#9B8178"
            />

            <TouchableOpacity
              style={styles.saveButton}
              onPress={resetTasks}
            >
              <Text style={styles.saveButtonText}>
                Move Unfinished Tasks
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setResetVisible(false)}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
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
    padding: 20,
    paddingBottom: 30,
  },
  header: {
    marginTop: 15,
    marginBottom: 22,
  },
  smallHeading: {
    color: "#9B8178",
    fontSize: 10,
    fontWeight: "bold",
    letterSpacing: 1.5,
  },
  heading: {
    color: "#552338",
    fontSize: 27,
    fontWeight: "bold",
    marginTop: 7,
  },
  subtitle: {
    color: "#9B8178",
    fontSize: 13,
    marginTop: 5,
  },
  dateCard: {
    backgroundColor: "#F8DDE0",
    borderRadius: 16,
    padding: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  dateLabel: {
    color: "#B64D6B",
    fontSize: 10,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  dateTitle: {
    color: "#922D50",
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 7,
  },
  dateSubtitle: {
    color: "#B64D6B",
    fontSize: 12,
    marginTop: 5,
  },
  calendarIcon: {
    color: "#922D50",
    fontSize: 36,
  },
  progressCard: {
    backgroundColor: "#FFFAF5",
    borderRadius: 15,
    padding: 17,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: "#EED8D0",
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 6,
    marginBottom: 13,
  },
  progressTitle: {
    color: "#552338",
    fontSize: 14,
    fontWeight: "bold",
  },
  progressCount: {
    color: "#9B8178",
    fontSize: 12,
  },
  progressBar: {
    height: 8,
    backgroundColor: "#F8DDE0",
    borderRadius: 5,
  },
  progressFill: {
    height: 8,
    backgroundColor: "#922D50",
    borderRadius: 5,
  },
  listHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 13,
  },
  sectionTitle: {
    color: "#552338",
    fontSize: 17,
    fontWeight: "bold",
  },
  addButton: {
    backgroundColor: "#922D50",
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 10,
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold",
  },
  taskCard: {
    backgroundColor: "#FFFAF5",
    borderRadius: 13,
    padding: 13,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 11,
    borderWidth: 1,
    borderColor: "#EED8D0",
  },
  checkCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: "#F3A096",
    justifyContent: "center",
    alignItems: "center",
  },
  checkedCircle: {
    backgroundColor: "#922D50",
    borderColor: "#922D50",
  },
  checkMark: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "bold",
  },
  taskDetails: {
    flex: 1,
    marginLeft: 11,
  },
  taskTitle: {
    color: "#552338",
    fontSize: 13,
    fontWeight: "600",
  },
  completedTitle: {
    color: "#9B8178",
    textDecorationLine: "line-through",
  },
  taskTime: {
    color: "#9B8178",
    fontSize: 11,
    marginTop: 5,
  },
  priorityBox: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginTop: 7,
  },
  highPriority: {
    backgroundColor: "#FCE3D9",
  },
  normalPriority: {
    backgroundColor: "#FFF0C9",
  },
  lowPriority: {
    backgroundColor: "#F8DDE0",
  },
  priorityText: {
    color: "#8A6536",
    fontSize: 10,
    fontWeight: "bold",
  },
  taskActions: {
    alignItems: "center",
    marginLeft: 8,
    gap: 12,
  },
  editText: {
    color: "#922D50",
    fontSize: 12,
    fontWeight: "bold",
  },
  deleteText: {
    color: "#C65A48",
    fontSize: 22,
  },
  emptyBox: {
    backgroundColor: "#FFFAF5",
    padding: 25,
    borderRadius: 13,
    alignItems: "center",
    marginBottom: 20,
  },
  emptyTitle: {
    color: "#552338",
    fontSize: 15,
    fontWeight: "bold",
  },
  emptyText: {
    color: "#9B8178",
    fontSize: 12,
    marginTop: 6,
  },
  resetCard: {
    backgroundColor: "#FCE3D9",
    borderRadius: 15,
    padding: 17,
    marginTop: 18,
  },
  resetTitle: {
    color: "#922D50",
    fontSize: 16,
    fontWeight: "bold",
  },
  resetDescription: {
    color: "#9B655A",
    fontSize: 12,
    lineHeight: 19,
    marginTop: 7,
  },
  resetButton: {
    backgroundColor: "#FFFAF5",
    padding: 11,
    borderRadius: 9,
    alignSelf: "flex-start",
    marginTop: 13,
  },
  resetButtonText: {
    color: "#922D50",
    fontSize: 12,
    fontWeight: "bold",
  },
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(60, 25, 40, 0.45)",
    justifyContent: "center",
    alignItems: "center",
    padding: 18,
  },
  modalCard: {
    backgroundColor: "#FFF5E9",
    width: "100%",
    maxWidth: 420,
    borderRadius: 20,
    padding: 22,
    maxHeight: "90%",
  },
  modalTitle: {
    color: "#922D50",
    fontSize: 21,
    fontWeight: "bold",
    marginBottom: 20,
  },
  inputLabel: {
    color: "#552338",
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 7,
  },
  input: {
    backgroundColor: "#FFFAF5",
    borderWidth: 1,
    borderColor: "#E8CDBF",
    borderRadius: 10,
    height: 47,
    paddingHorizontal: 12,
    color: "#552338",
    fontSize: 13,
    marginBottom: 15,
  },
  priorityOptions: {
    flexDirection: "row",
    gap: 9,
    marginBottom: 20,
  },
  priorityOption: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 9,
    backgroundColor: "#F8DDE0",
    alignItems: "center",
  },
  selectedPriority: {
    backgroundColor: "#922D50",
  },
  optionText: {
    color: "#922D50",
    fontSize: 12,
    fontWeight: "600",
  },
  selectedOptionText: {
    color: "#FFFFFF",
  },
  saveButton: {
    backgroundColor: "#922D50",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "bold",
  },
  cancelButton: {
    padding: 12,
    alignItems: "center",
    marginTop: 5,
  },
  cancelText: {
    color: "#9B8178",
    fontSize: 13,
    fontWeight: "600",
  },
  resetModalText: {
    color: "#9B8178",
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 18,
  },
});
