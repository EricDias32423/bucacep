import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const checkTokenAndNavigate = async () => {
      try {
        // Verificar se existe token salvo
        const token = await AsyncStorage.getItem('@auth_token');
        const userData = await AsyncStorage.getItem('@user');
        
        // Aguardar 2 segundos para mostrar a splash
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Redirecionar com base no token
        if (token && userData) {
          navigation.replace('Home');
        } else {
          navigation.replace('Login');
        }
      } catch (error) {
        console.log("Erro ao verificar token:", error);
        navigation.replace('Login');
      }
    };

    checkTokenAndNavigate();
  }, []);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#667eea" />
      <Text style={styles.title}>Busca Ceep</Text>
      <Text style={styles.subtitle}>Carregando...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#667eea',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#fff',
  },
});