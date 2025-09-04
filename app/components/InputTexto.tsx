import React from "react";
import { TextInput, StyleSheet } from "react-native";

export default function InputTexto({ value, onChangeText }: { value: string; onChangeText: (t: string) => void }) {
  return (
    <TextInput
      style={styles.input}
      value={value}
      onChangeText={onChangeText}
      placeholder="Digite a tarefa"
    />
  );
}

const styles = StyleSheet.create({
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#3b3636ff",
    padding: 8,
    marginRight: 10,
    borderRadius: 5
  }
});
