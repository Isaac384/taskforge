import { useState } from "react";

import {
  Portal,
  Modal,
  TextInput,
  Button
} from "react-native-paper";

interface Props {
  visible: boolean;
  onClose: () => void;
  onSave: (title: string, description: string) => void;
}

export default function CreateTaskModal({
  visible,
  onClose,
  onSave
}: Props) {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={onClose}
        contentContainerStyle={{
          backgroundColor: "white",
          padding: 20,
          margin: 20,
          borderRadius: 10,
        }}
      >
        <TextInput
          label="Título"
          value={title}
          onChangeText={setTitle}
          style={{ marginBottom: 10 }}
        />

        <TextInput
          label="Descripción"
          value={description}
          onChangeText={setDescription}
          multiline
          style={{ marginBottom: 20 }}
        />

        <Button
          mode="contained"
          onPress={() => {
            onSave(title, description);

            setTitle("");
            setDescription("");

            onClose();
          }}
        >
          Guardar
        </Button>
      </Modal>
    </Portal>
  );
}