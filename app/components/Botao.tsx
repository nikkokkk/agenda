import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function Botao({ title, onPress }: { title: string; onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.botao} onPress={onPress}>
      <Text style={styles.texto}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: {
    backgroundColor: "#a5372dff",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 5
  },
  texto: { color: "#fff", fontWeight: "bold" }
});
