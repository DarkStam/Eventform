import React, { useState } from "react";
import { 
  View, TextInput, StyleSheet, Text, TouchableOpacity, 
  Alert, Modal, KeyboardAvoidingView, Platform, FlatList 
} from "react-native";

const iniciandoForm = {
  nomeDoEvento: '',
  Data: '',
  Responsavel: '',
  Descricao: ''
};

export default function Formulario() {
  const [form, setForm] = useState(iniciandoForm);
  const [eventos, setEventos] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [itemSelecionado, setItemSelecionado] = useState(null);

const handleInputChange = (campo, valor) => {
  let valorFinal = valor;

  if (campo === 'Data') {
    valorFinal = aplicarMascaraData(valor);
  }

  setForm({ ...form, [campo]: valorFinal });
};

  const handleAddEvent = () => {
    if (!form.nomeDoEvento || !form.Data || !form.Responsavel || !form.Descricao) {
      Alert.alert("Erro", "Preencha todos os campos!");
      return;
    }

    const novoEvento = { id: Date.now().toString(), ...form };
    setEventos([novoEvento, ...eventos]);
    setForm(iniciandoForm);
    Alert.alert("Sucesso", "Evento cadastrado!");
  };

  const abrirDetalhes = (item) => {
    setItemSelecionado(item);
    setModalVisible(true);
  };
  const aplicarMascaraData = (valor) => {
  
  const num = valor.replace(/\D/g, "");
  let formatado = "";

  if (num.length <= 2) {
    formatado = num;
  } else if (num.length <= 4) {
    formatado = `${num.slice(0, 2)}/${num.slice(2)}`;
  } else {
    formatado = `${num.slice(0, 2)}/${num.slice(2, 4)}/${num.slice(4, 8)}`;
  }

  return formatado;
};

 
  const renderForm = () => (
    <View style={styles.formWrapper}>
      <Text style={styles.title}>Event Tracker</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Nome do Evento"
        value={form.nomeDoEvento}
        onChangeText={(v) => handleInputChange('nomeDoEvento', v)}
        autoCapitalize="words"
      />
      <TextInput
        style={styles.input}
        placeholder="DD/MM/AAAA"
        value={form.Data}
        onChangeText={(v) => handleInputChange('Data', v)}
        keyboardType="numeric"
        maxLength={10} // Impede que o usuário digite mais que o necessário
        />
      <TextInput
        style={styles.input}
        placeholder="Responsável"
        value={form.Responsavel}
        onChangeText={(v) => handleInputChange('Responsavel', v)}
      />
      <TextInput
        style={[styles.input, { height: 80 }]}
        placeholder="Descrição"
        value={form.Descricao}
        onChangeText={(v) => handleInputChange('Descricao', v)}
        multiline
      />

      <TouchableOpacity style={styles.button} onPress={handleAddEvent}>
        <Text style={styles.buttonText}>Cadastrar Evento</Text>
      </TouchableOpacity>

      <Text style={styles.subtitle}>Lista de Eventos</Text>
    </View>
  );

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <FlatList 
        data={eventos}
        keyExtractor={(item) => item.id}
       
        ListHeaderComponent={renderForm()} 
        ListEmptyComponent={<Text style={styles.empty}>Nenhum evento ainda.</Text>}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => abrirDetalhes(item)}>
            <Text style={styles.cardTitle}>{item.nomeDoEvento}</Text>
            <Text style={styles.cardData}>{item.Data}</Text>
          </TouchableOpacity>
        )}
      />

      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalCentered}>
          <View style={styles.modalView}>
            <Text style={styles.modalTitle}>Detalhes do Evento</Text>
            <Text> **Evento:** {itemSelecionado?.nomeDoEvento}</Text>
            <Text> **Data:** {itemSelecionado?.Data}</Text>
            <Text> **Responsável:** {itemSelecionado?.Responsavel}</Text>
            <Text style={styles.modalDesc}>📝 {itemSelecionado?.Descricao}</Text>

            <TouchableOpacity 
              style={styles.closeBtn} 
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.buttonText}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#66888d' },
  formWrapper: { padding: 20, paddingTop: 60 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#186a0d', marginBottom: 20 },
  subtitle: { fontSize: 18, fontWeight: 'bold', marginTop: 25, color: '#444' },
  input: { backgroundColor: '#F0F0F0', padding: 15, borderRadius: 10, marginBottom: 12 },
  button: { backgroundColor: '#4CAF50', padding: 18, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  card: { backgroundColor: '#FFF', padding: 20, marginHorizontal: 20, marginBottom: 12, borderRadius: 12, borderLeftWidth: 6, borderLeftColor: '#4CAF50', elevation: 3 },
  cardTitle: { fontSize: 18, fontWeight: 'bold' },
  cardData: { color: '#666' },
  empty: { textAlign: 'center', marginTop: 20, color: '#999' },
  modalCentered: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.6)' },
  modalView: { width: '85%', backgroundColor: '#FFF', borderRadius: 20, padding: 25 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 15 },
  modalDesc: { marginTop: 15, fontStyle: 'italic', color: '#555' },
  closeBtn: { backgroundColor: '#E91E63', padding: 12, borderRadius: 10, marginTop: 20, alignItems: 'center' }
});