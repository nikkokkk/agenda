import React, { useState } from "react";
import { View, FlatList, StyleSheet } from "react-native";
import Titulo from "./components/Titulo";
import Botao from "./components/Botao";
import InputTexto from "./components/InputTexto";
import ItemLista from "./components/ItemLista";

export default function App() {
  const [tarefa, setTarefa] = useState("");
  const [lista, setLista] = useState<{ id: string; texto: string; concluido: boolean }[]>([]);

  const adicionarTarefa = () => {
    if (tarefa.trim() === "") return;
    setLista([...lista, { id: Date.now().toString(), texto: tarefa, concluido: false }]);
    setTarefa("");
  };

  const alternarConcluido = (id: string) => {
    setLista(lista.map(item =>
      item.id === id ? { ...item, concluido: !item.concluido } : item
    ));
  };

  return (
    <View style={styles.container}>
      <Titulo texto="Tarefas" />
      <View style={styles.inputArea}>
        <InputTexto value={tarefa} onChangeText={setTarefa} />
        <Botao title="Adicionar" onPress={adicionarTarefa} />
      </View>
      <FlatList
        data={lista}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ItemLista item={item} onToggle={() => alternarConcluido(item.id)} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 50 },
  inputArea: { flexDirection: "row", alignItems: "center" }
});
