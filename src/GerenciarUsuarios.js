import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import backgroundImage from '../assets/garritano.jpg';

const GerenciarUsuarios = ({ goBack }) => {
  return (
    <View style={styles.container}>
      <Image source={backgroundImage} style={styles.backgroundImage} />
      <View style={styles.card}>
        <Text style={styles.title}>Gerenciar Usuários</Text>
        <Text style={styles.text}>Aqui você poderá gerenciar as permissões e informações dos usuários.</Text>
        <TouchableOpacity style={styles.button} onPress={goBack}>
          <Text style={styles.buttonText}>Voltar ao Menu</Text>
        </TouchableOpacity>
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
    backgroundColor: 'white', width: '90%', maxWidth: 600, alignItems: 'center',
  },
  title: { fontSize: 28, marginBottom: 20, color: '#333', fontWeight: 'bold' },
  text: { marginBottom: 20, fontSize: 16, textAlign: 'center' },
  button: {
    width: '100%', padding: 12, borderRadius: 5, backgroundColor: '#6c757d', marginTop: 20,
  },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16, textAlign: 'center' }
});

export default GerenciarUsuarios;