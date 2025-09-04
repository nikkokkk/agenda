import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Checkbox from "./checkbox";

export default function ItemLista({ item, onToggle }: { item: any; onToggle: () => void }) {
  return (
    <View style={styles.item}>
      <Checkbox checked={item.concluido} onToggle={onToggle} />
      <Text style={styles.texto}>{item.texto}</Text>

    </View>
  );
}

const styles = StyleSheet.create({
  item: { flexDirection: "row", alignItems: "center", marginBottom: 5 },
  texto: { fontSize: 16 },
  concluido: { color: "#d6bfbfff" } 
});

