import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Platform, ScrollView, Image, Dimensions, KeyboardAvoidingView } from 'react-native';
import { Picker } from '@react-native-picker/picker'; 

import backgroundImage from '../assets/garritano.jpg'; 

const { height } = Dimensions.get('window');

const CARGOS_MOCK = [
  { id: '1', nome: 'Administrador' },
  { id: '2', nome: 'Gerente' },
  { id: '3', nome: 'Vendedor' },
];

const SETORES_MOCK = [
  { id: '1', nome: 'Administrativo' },
  { id: '2', nome: 'Vendas' },
  { id: '3', nome: 'Depósito' },
];

const Cadastro = ({ navigateTo }) => {
  const [nomeCompleto, setNomeCompleto] = useState('');
  const [email, setEmail] = useState('');
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  
  const [cargoId, setCargoId] = useState(CARGOS_MOCK[0].id); 
  const [setorId, setSetorId] = useState(SETORES_MOCK[0].id);  

  const BASE_URL_API = 'http://192.168.1.7:3001/api'; 
  const LOCALHOST_WEB = 'http://localhost:3001/api'; 
  const API_URL = Platform.OS === 'web' ? LOCALHOST_WEB : BASE_URL_API;

  const handleCadastro = async () => {
    if (!nomeCompleto || !usuario || !senha) {
        Alert.alert('Erro', 'Preencha os campos obrigatórios: Nome Completo, Usuário e Senha.');
        return;
    }

    const selectedCargo = CARGOS_MOCK.find(c => c.id === cargoId);
    const selectedSetor = SETORES_MOCK.find(s => s.id === setorId);

    try {
      const response = await fetch(`${API_URL}/cadastro`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nomeCompleto, email, usuario, senha,
          cargoId: selectedCargo.id, 
          setorId: selectedSetor.id,
          ativo: true,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert('Sucesso', 'Usuário cadastrado com sucesso!');
        navigateTo('login');
      } else {
        Alert.alert('Erro', data.message || 'Erro ao realizar cadastro.');
      }
    } catch (err) {
      Alert.alert('Erro de Conexão', 'Não foi possível conectar ao servidor. Verifique se o servidor Node está rodando.');
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.backgroundContainer} 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 40 : 0}
    >
      <Image source={backgroundImage} style={styles.backgroundImage} />
      
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <Text style={styles.title}>Cadastrar Novo Usuário</Text>

          <TextInput placeholder="Nome Completo" value={nomeCompleto} onChangeText={setNomeCompleto} style={styles.input} />
          <TextInput placeholder="Email (opcional)" value={email} onChangeText={setEmail} style={styles.input} keyboardType="email-address" />
          <TextInput placeholder="Usuário (Login)" value={usuario} onChangeText={setUsuario} style={styles.input} autoCapitalize="none" />
          <TextInput placeholder="Senha" value={senha} onChangeText={setSenha} style={styles.input} secureTextEntry={true} />
          
          {/* SELETOR (PICKER) PARA CARGO */}
          <Text style={styles.label}>Cargo:</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={cargoId}
              onValueChange={(itemValue) => setCargoId(itemValue)}
              style={styles.picker}
            >
              {CARGOS_MOCK.map((cargo) => (
                <Picker.Item key={cargo.id} label={cargo.nome} value={cargo.id} />
              ))}
            </Picker>
          </View>
          
          {/* SELETOR (PICKER) PARA SETOR */}
          <Text style={styles.label}>Setor:</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={setorId}
              onValueChange={(itemValue) => setSetorId(itemValue)}
              style={styles.picker}
            >
              {SETORES_MOCK.map((setor) => (
                <Picker.Item key={setor.id} label={setor.nome} value={setor.id} />
              ))}
            </Picker>
          </View>

          <TouchableOpacity style={styles.button} onPress={handleCadastro}>
            <Text style={styles.buttonText}>Cadastrar</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.backButton} onPress={() => navigateTo('login')}>
            <Text style={styles.backButtonText}>Voltar para Login</Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  backgroundContainer: { 
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center',
    width: '100%', 
  },
  backgroundImage: { position: 'absolute', width: '100%', height: '100%', resizeMode: 'cover', opacity: 0.8 },
  scrollContent: {
    flexGrow: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    paddingVertical: 70, 
    minHeight: Platform.OS === 'web' ? '100vh' : (height > 650 ? height : 650),
  },
  card: {
    padding: 30, 
    borderRadius: 10, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 }, 
    shadowOpacity: 0.2, 
    shadowRadius: 8, 
    elevation: 6,
    backgroundColor: 'white', 
    width: '90%',
    maxWidth: 450, 
    alignItems: 'stretch', 
    marginVertical: 20,
  },
  title: { fontSize: 22, marginBottom: 20, color: '#333', fontWeight: 'bold', textAlign: 'center' },
  label: { marginTop: 10, marginBottom: 5, fontSize: 14, color: '#555' },
  input: {
    width: '100%', padding: 10, marginVertical: 4, borderRadius: 5, borderWidth: 1, 
    borderColor: '#ddd', fontSize: 14, backgroundColor: '#f9f9f9'
  },
  
  pickerContainer: {
    width: '100%', 
    marginVertical: 4, 
    borderRadius: 5, 
    borderWidth: 1, 
    borderColor: '#ddd', 
    backgroundColor: '#f9f9f9', 
    overflow: 'hidden',
    height: Platform.OS === 'android' ? 50 : 'auto', 
    justifyContent: 'center', 
  },
  picker: {
    width: '100%',
    height: Platform.OS === 'ios' ? 120 : 'auto', 
  },
  button: {
    width: '100%', padding: 12, borderRadius: 5, backgroundColor: '#007bff', marginTop: 20,
  },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16, textAlign: 'center' },
  backButton: {
    marginTop: 15,
    padding: 12,
    borderRadius: 5,
    backgroundColor: '#dc3545', 
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  }
});

export default Cadastro;