import React, { useState } from 'react';
import axios from 'axios';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import Container from '../components/Container';
import Input from '../components/Input';
import Botao from '../components/Botao';

export default function CadastroScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [cpf, setCpf] = useState('');
  const [birth_date, setBirthDate] = useState('');
  const [phone, setPhone] = useState('');
  const [avatar, setAvatar] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  function formatoApi(data) {
    if (!data) return null;
    const [dia, mes, ano] = data.split('/');
    return `${ano}-${mes}-${dia}`;
  }

  async function handleCadastro() {
    if (!name || !email || !cpf || !birth_date || !phone || !password) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }

    setLoading(true);

    const values = {
      name: name,
      email: email,
      cpf: cpf,
      birth_date: formatoApi(birth_date),
      phone: phone,
      password: password,
      password_confirmation: password,
    };

    if (avatar) {
      values.avatar = avatar;
    }

    try {
      const response = await axios.post("http://10.0.2.2:8000/api/register", values);
      console.log(response.data);

      Alert.alert('Sucesso', 'Conta criada com sucesso');
      navigation.replace('Login');
    } catch (error) {
      console.log("ERRO", error.response?.data?.errors || error.message);
      
      if (error.response?.data?.errors) {
        const erros = Object.values(error.response.data.errors).flat();
        Alert.alert('Erro', erros.join('\n'));
      } else {
        Alert.alert('Erro', 'Erro ao cadastrar usuário');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <Container>
      <View style={styles.header}>
        <Text style={styles.title}>Criar Conta</Text>
        <Text style={styles.subtitle}>Preencha seus dados</Text>
      </View>

      <Input
        placeholder="Nome completo"
        value={name}
        onChangeText={setName}
      />

      <Input
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Input
        placeholder="CPF"
        value={cpf}
        onChangeText={setCpf}
        keyboardType="numeric"
      />

      <Input
        placeholder="Data de Nascimento (DD/MM/AAAA)"
        value={birth_date}
        onChangeText={setBirthDate}
        keyboardType="numeric"
      />

      <Input
        placeholder="Telefone"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />

      <Input
        placeholder="Foto de Perfil (URL)"
        value={avatar}
        onChangeText={setAvatar}
      />

      <Input
        placeholder="Senha"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Botao titulo="CADASTRAR" onPress={handleCadastro} loading={loading} />

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.link}>Já tem conta? Faça login</Text>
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