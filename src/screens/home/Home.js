import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';


const Home = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Image
        source={require('../../../assets/Gemini_Generated_Image_rjys7urjys7urjys.png')} // Placeholder para logo
        style={styles.logo}
      />
      <Text style={styles.title}>Pristino Builds</Text>
      <Text style={styles.description}>
        Bem-vindo à Pristino Builds! Somos especialistas em criar builds personalizadas para Elden Ring,
        ajudando jogadores a dominarem o jogo com estratégias otimizadas para diferentes estilos de jogo.
        Seja você um mago arcano, um guerreiro de força ou um paladino de fé, temos a build perfeita para você.
      </Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Produtos')}
      >
        <Text style={styles.buttonText}>Ver Produtos</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Contato')}
      >
        <Text style={styles.buttonText}>Contato</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    color: '#666',
  },
  button: {
    backgroundColor: '#ffae00',
    padding: 15,
    borderRadius: 5,
    marginVertical: 10,
    width: '80%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
  },
});

export default Home;