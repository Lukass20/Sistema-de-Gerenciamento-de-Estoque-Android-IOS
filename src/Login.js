import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Platform, Dimensions, Alert } from 'react-native';
import backgroundImage from '../assets/garritano.jpg'; 
import logoImage from '../assets/logo.png';

const { height } = Dimensions.get('window');

const Login = ({ onLoginSuccess, navigateTo }) => {
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  
  const BASE_URL_API = 'http://192.168.1.7:3001/api';
  const LOCALHOST_WEB = 'http://localhost:3001/api'; 
  const API_URL = Platform.OS === 'web' ? LOCALHOST_WEB : BASE_URL_API;

  const handleLogin = async () => {
    
    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ usuario, senha }),
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert('Sucesso', 'Login realizado com sucesso.');
        onLoginSuccess(data.user);
      } else {
        Alert.alert('Erro', data.message || 'Credenciais inválidas.');
      }
    } catch (err) {
      Alert.alert('Erro de Conexão', 'Não foi possível conectar ao servidor. Verifique o IP e se o servidor Node está rodando.');
    }
  };

  return (
    <View style={styles.backgroundContainer}>
        <Image source={backgroundImage} style={styles.backgroundImage} />
        
        <View style={styles.card}>
            <Image source={logoImage} style={styles.logo} />
            <Text style={styles.title}>Sistema Garritano</Text>
            
            <TextInput
                placeholder="Usuário"
                value={usuario}
                onChangeText={setUsuario}
                style={styles.input}
                autoCapitalize="none"
            />
            <TextInput
                placeholder="Senha"
                value={senha}
                onChangeText={setSenha}
                style={styles.input}
                secureTextEntry={true}
            />
            
            <TouchableOpacity style={styles.button} onPress={handleLogin}>
                <Text style={styles.buttonText}>Entrar</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.registerButton} onPress={() => navigateTo('cadastro')}>
                <Text style={styles.buttonText}>Cadastrar</Text>
            </TouchableOpacity>
        </View>
    </View>
  );
};

const styles = StyleSheet.create({
  backgroundContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  backgroundImage: { position: 'absolute', width: '100%', height: '100%', resizeMode: 'cover', opacity: 0.8 },
  card: {
    padding: 40, borderRadius: 8,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 5,
    backgroundColor: 'white', width: '90%', maxWidth: 400, alignItems: 'center',
    marginTop: Platform.OS === 'web' ? height * 0.15 : 0, 
  },
  logo: { width: 200, height: 100, marginBottom: 20, resizeMode: 'contain' },
  title: { fontSize: 28, marginBottom: 20, color: '#333', fontWeight: 'bold' },
  input: {
    width: '100%', padding: 12, marginVertical: 10, borderRadius: 5, borderWidth: 1, borderColor: '#ccc', fontSize: 16,
  },
  button: {
    width: '100%', padding: 12, borderRadius: 5, backgroundColor: '#007bff', marginTop: 10,
  },
  registerButton: {
    width: '100%', backgroundColor: '#6c757d', marginTop: 10, padding: 12, borderRadius: 5,
  },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16, textAlign: 'center' }
});

export default Login;