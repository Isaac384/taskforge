import { useEffect, useState } from "react";
import { View, FlatList } from "react-native";
import { FAB } from "react-native-paper";

import TaskCard from "../components/TaskCard";
import CreateTaskModal from "../components/CreateTaskModal";

import { taskService } from "../services/taskService";
import { Task } from "../types/task";

export default function TasksScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [visible, setVisible] = useState(false);

  const loadTasks = () => {
    setTasks(taskService.getAll());
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const saveTask = (title: string, description: string) => {
    taskService.create({
      title,
      description,
    });

    loadTasks();
  };

  const handleToggle = (task: Task) => {
    taskService.toggle(task);
    loadTasks();
  };

  const handleDelete = (id: number) => {
    taskService.delete(id);
    loadTasks();
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id!.toString()}
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        )}
      />

      <CreateTaskModal
        visible={visible}
        onClose={() => setVisible(false)}
        onSave={saveTask}
      />

      <FAB
        icon="plus"
        style={{
          position: "absolute",
          right: 20,
          bottom: 20,
        }}
        onPress={() => setVisible(true)}
      />
    </View>
  );
}