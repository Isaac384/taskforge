import { Card, Text, IconButton } from "react-native-paper";
import { View } from "react-native";

import { Task } from "../types/task";

interface Props {
  task: Task;
  onToggle: (task: Task) => void;
  onDelete: (id: number) => void;
}

export default function TaskCard({
  task,
  onToggle,
  onDelete,
}: Props) {
  return (
    <Card style={{ marginBottom: 10 }}>
      <Card.Content>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <View style={{ flex: 1 }}>
            <Text
              variant="titleMedium"
              style={{
                textDecorationLine:
                  task.completed ? "line-through" : "none",
              }}
            >
              {task.title}
            </Text>

            {!!task.description && (
              <Text variant="bodyMedium">
                {task.description}
              </Text>
            )}
          </View>

          <IconButton
            icon={
              task.completed
                ? "check-circle"
                : "circle-outline"
            }
            onPress={() => onToggle(task)}
          />

          <IconButton
            icon="delete"
            onPress={() => onDelete(task.id!)}
          />
        </View>

      </Card.Content>
    </Card>
  );
}