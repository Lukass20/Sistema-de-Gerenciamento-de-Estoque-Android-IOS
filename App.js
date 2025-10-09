import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';

import Login from './src/Login';
import Cadastro from './src/Cadastro';
import Menu from './src/Menu';
import Estoque from './src/Estoque';
import AdicionarProduto from './src/AdicionarProduto';
import GerenciarUsuarios from './src/GerenciarUsuarios';
import RelatorioEstoque from './src/RelatorioEstoque';
import Clientes from './src/Clientes';


function App() {
  const [currentScreen, setCurrentScreen] = useState('login');
  const [user, setUser] = useState(null);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setCurrentScreen('menu');
  };

  const navigateTo = (screen) => {
    setCurrentScreen(screen);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'login':
        return <Login onLoginSuccess={handleLoginSuccess} navigateTo={navigateTo} />;
      case 'cadastro':
        return <Cadastro navigateTo={navigateTo} />;
      case 'menu':
        return <Menu onLogout={() => navigateTo('login')} navigateTo={navigateTo} />;
      case 'estoque':
        return <Estoque goBack={() => navigateTo('menu')} />;
      case 'adicionar-produto':
        return <AdicionarProduto goBack={() => navigateTo('menu')} />;
      case 'gerenciar-usuarios':
        return <GerenciarUsuarios goBack={() => navigateTo('menu')} />;
      case 'relatorio-estoque':
        return <RelatorioEstoque goBack={() => navigateTo('menu')} />;
      case 'clientes':
        return <Clientes goBack={() => navigateTo('menu')} />;
      default:
        return <Login onLoginSuccess={handleLoginSuccess} navigateTo={navigateTo} />;
    }
  };

  return (
    <View style={styles.container}>
      {renderScreen()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
  },
});

export default App;