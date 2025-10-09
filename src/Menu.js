import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, Platform } from 'react-native';
import backgroundImage from '../assets/garritano.jpg'; 
import logoImage from '../assets/logo.png'; 

const Menu = ({ navigateTo, onLogout }) => {
  return (
    <View style={styles.container}>
      {/* Imagem de Fundo */}
      <Image source={backgroundImage} style={styles.backgroundImage} />
      
      <View style={styles.card}>
        
        {/* LOGO ADICIONADA AQUI */}
        <Image source={logoImage} style={styles.logo} />
        
        <Text style={styles.title}>Menu Principal</Text>
        
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={() => navigateTo('estoque')}>
            <Text style={styles.buttonText}>Gerenciar Estoque</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => navigateTo('adicionar-produto')}>
            <Text style={styles.buttonText}>Adicionar/Excluir Produtos</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => navigateTo('gerenciar-usuarios')}>
            <Text style={styles.buttonText}>Gerenciar Usuários</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => navigateTo('relatorio-estoque')}>
            <Text style={styles.buttonText}>Relatório de Estoque</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => navigateTo('clientes')}>
            <Text style={styles.buttonText}>Gerenciar Clientes</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
            <Text style={styles.buttonText}>Sair</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  backgroundImage: { position: 'absolute', width: '100%', height: '100%', resizeMode: 'cover', opacity: 0.8 },
  card: {
    padding: 40, borderRadius: 8,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 5,
    backgroundColor: 'white', width: '90%', maxWidth: 500, alignItems: 'center', 
    marginTop: Platform.OS === 'web' ? '10vh' : 0,
  },
  logo: { 
    width: 200, 
    height: 100, 
    marginBottom: 20,
    resizeMode: 'contain',
  },
  title: { fontSize: 28, color: '#333', marginBottom: 20, fontWeight: 'bold', textAlign: 'center' },
  buttonContainer: { display: 'flex', flexDirection: 'column', gap: 15, width: '100%' }, 
  button: {
    width: '100%', padding: 12, borderRadius: 5, backgroundColor: '#007bff',
  },
  logoutButton: {
    width: '100%', padding: 12, borderRadius: 5, backgroundColor: '#dc3545', marginTop: 20,
  },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16, textAlign: 'center' }
});

export default Menu;