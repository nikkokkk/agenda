import React from "react";
import { TouchableOpacity, View, StyleSheet } from "react-native";

export default function Checkbox({ checked, onToggle }: { checked: boolean; onToggle: () => void }) {
  return (
    <TouchableOpacity onPress={onToggle} style={styles.caixa}>
      {checked && <View style={styles.marcado} />}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  caixa: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: "#292727ff",
    marginRight: 10,
    justifyContent: "center",
    alignItems: "center"
  },
  marcado: {
    width: 12,
    height: 12,
    backgroundColor: "#df4644ff"
  }
});
