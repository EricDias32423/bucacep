import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import Container from '../components/Container';
import Input from '../components/Input';
import Botao from '../components/Botao';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post('http://10.0.2.2:8000/api/login', {
        email: email,
        password: password,
      });

      console.log('Resposta:', response.data);

      if (response.data.success) {
        // Salvar token e dados do usuário
        await AsyncStorage.setItem('@auth_token', response.data.token);
        await AsyncStorage.setItem('@user', JSON.stringify(response.data.user));
        
        Alert.alert('Sucesso', 'Login realizado!');
        navigation.replace('Home');
      } else {
        Alert.alert('Erro', response.data.message || 'Falha no login');
      }
    } catch (error) {
      console.log('Erro:', error.response?.data || error.message);
      
      if (error.response?.data?.message) {
        Alert.alert('Erro', error.response.data.message);
      } else if (error.response?.data?.errors) {
        const erros = Object.values(error.response.data.errors).flat();
        Alert.alert('Erro', erros.join('\n'));
      } else {
        Alert.alert('Erro', 'Erro ao fazer login. Verifique sua conexão.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <View style={styles.header}>
        <Text style={styles.title}>Login</Text>
        <Text style={styles.subtitle}>Acesse sua conta</Text>
      </View>

      <Input
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Input
        placeholder="Senha"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Botao titulo="ENTRAR" onPress={handleLogin} loading={loading} />

      <TouchableOpacity onPress={() => navigation.navigate('Cadastro')}>
        <Text style={styles.link}>Não tem conta? Cadastre-se</Text>
      </TouchableOpacity>
    </Container>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  link: {
    textAlign: 'center',
    marginTop: 20,
    color: '#667eea',
    fontSize: 14,
  },
});