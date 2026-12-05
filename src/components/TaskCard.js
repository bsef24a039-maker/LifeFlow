import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function TaskCard({
  task,
  onToggle,
  onDelete,
}) {
  const priorityStyle =
    task.priority === "High"
      ? styles.high
      : task.priority === "Medium"
      ? styles.medium
      : styles.low;

  return (
    <View style={styles.card}>
      <TouchableOpacity
        style={[
          styles.checkCircle,
          task.done && styles.checkedCircle,
        ]}
        onPress={onToggle}
      >
        {task.done && <Text style={styles.check}>✓</Text>}
      </TouchableOpacity>

      <View style={styles.details}>
        <Text
          style={[
            styles.title,
            task.done && styles.completed,
          ]}
        >
          {task.title}
        </Text>

        <Text style={styles.date}>
          {task.dueDate || "Today"} • {task.dueTime || "No time"}
        </Text>

        <View style={[styles.priority, priorityStyle]}>
          <Text style={styles.priorityText}>
            {task.priority || "Medium"} Priority
          </Text>
        </View>
      </View>

      {onDelete && (
        <TouchableOpacity onPress={onDelete}>
          <Text style={styles.delete}>×</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFAF5",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#EED8D0",
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 11,
  },
  checkCircle: {
    width: 23,
    height: 23,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#C94F70",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 13,
  },
  checkedCircle: {
    backgroundColor: "#C94F70",
  },
  check: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },
  details: {
    flex: 1,
  },
  title: {
    color: "#552338",
    fontSize: 14,
    fontWeight: "600",
  },
  completed: {
    textDecorationLine: "line-through",
    color: "#A98D87",
  },
  date: {
    color: "#9B8178",
    fontSize: 11,
    marginTop: 6,
  },
  priority: {
    alignSelf: "flex-start",
    paddingVertical: 4,
    paddingHorizontal: 9,
    borderRadius: 8,
    marginTop: 7,
  },
  high: {
    backgroundColor: "#F8DDE0",
  },
  medium: {
    backgroundColor: "#F4D68A",
  },
  low: {
    backgroundColor: "#E6EAD5",
  },
  priorityText: {
    color: "#552338",
    fontSize: 10,
    fontWeight: "bold",
  },
  delete: {
    color: "#C94F70",
    fontSize: 26,
    paddingHorizontal: 5,
  },
});
