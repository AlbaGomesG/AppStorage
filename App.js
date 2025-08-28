import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  TouchableOpacity
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { StatusBar } from "react-native-web";

export default function App() {
  //Estados : o que o usuário digita e o nome salvo
  const [nome, setNome] = useState("");
  const [nomeSalvo, setNomeSalvo] = useState("");

  //Busca o nome salvo quando o app abre
  useEffect(() => {
    async function buscarNome() {
      const nomeGuardado = await AsyncStorage.getItem("nomeUsuario");
      if (nomeGuardado) {
        setNomeSalvo(nomeGuardado);
      }
    }
    buscarNome();
  }, []);

  //Função para salvar o nome
  const salvarNome = async () => {
    if (nome === "") {
      alert("Digite um nome primeiro!");
      return;
    }
    await AsyncStorage.setItem("nomeUsuario", nome);
    setNomeSalvo(nome);
    setNome(""); // Limpa o campo de entrada
    alert("Nome salvo com sucesso!");
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
        <Text style={styles.titulo}>Meu Primeiro App 📲</Text>
        <Text style={styles.texto}>
          {nomeSalvo ? `Olá, ${nomeSalvo}!` : "Nenhum nome salvo."}
        </Text>
        <TextInput style={styles.input} placeholder="Digite seu nome" value={nome}
        onChangeText={setNome} />
        <TouchableOpacity title="Salvar Nome" onPress={salvarNome} style={styles.button}><Text style={styles.btn}>Salvar Nome☕</Text></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#f5eee6', 
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
    color: '#6d4c41', 
    letterSpacing: 1,
  },
  texto: {
    fontSize: 20,
    marginBottom: 24,
    textAlign: 'center',
    color: '#8d6e63', 
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#bcaaa4', 
    padding: 15,
    marginBottom: 24,
    borderRadius: 8,
    backgroundColor: '#fffaf7',
    color: '#4e342e', 
    fontSize: 18,
  },
  button: {
    backgroundColor: '#6d4c41', 
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginTop: 8,
  },
  btn: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});