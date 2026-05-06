import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import Icon from '@components/Icon';
import Button from '@components/Button';
import TextInput from '@components/TextInput';
import { useAuthStore } from '@store/useAuthStore';
import { formatCPF, unformatCPF, isValidCPF } from '@utils/formatters';

export default function RegistrationScreen() {
  const navigation = useNavigation();
  const { register, isLoading, error } = useAuthStore();
  const [name, setName] = useState('');
  const [cpf, setCpf] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!unformatCPF(cpf)) {
      newErrors.cpf = 'CPF is required';
    } else if (!isValidCPF(unformatCPF(cpf))) {
      newErrors.cpf = 'Invalid CPF';
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Invalid email';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validateForm()) return;

    try {
      await register({
        name,
        cpf: unformatCPF(cpf),
        email,
        password,
        confirmPassword,
      });
    } catch (err) {
      Alert.alert('Error', error || 'Registration failed');
    }
  };

  const handleCPFChange = (value: string) => {
    setCpf(formatCPF(value));
    if (errors.cpf) {
      setErrors({ ...errors, cpf: '' });
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Button variant="secondary" size="sm" onPress={() => navigation.goBack()}>
          ← Voltar
        </Button>
        <Text style={styles.title}>Cadastre-se</Text>
      </View>

      <View style={styles.card}>
        <TextInput
          label="Nome completo"
          placeholder="Seu nome"
          value={name}
          onChangeText={setName}
          error={errors.name}
        />

        <TextInput
          label="CPF"
          placeholder="000.000.000-00"
          value={cpf}
          onChangeText={handleCPFChange}
          keyboardType="numeric"
          error={errors.cpf}
          maxLength={14}
        />

        <TextInput
          label="E-mail"
          placeholder="seu@email.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          error={errors.email}
        />

        <TextInput
          label="Senha"
          placeholder="Sua senha"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword}
          rightIcon={
            showPassword ? (
              <Icon name="EyeOff" size={18} color="#666" />
            ) : (
              <Icon name="Eye" size={18} color="#666" />
            )
          }
          onRightIconPress={() => setShowPassword(!showPassword)}
          error={errors.password}
        />

        <TextInput
          label="Confirmar Senha"
          placeholder="Confirme sua senha"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry={!showConfirmPassword}
          rightIcon={
            showConfirmPassword ? (
              <Icon name="EyeOff" size={18} color="#666" />
            ) : (
              <Icon name="Eye" size={18} color="#666" />
            )
          }
          onRightIconPress={() => setShowConfirmPassword(!showConfirmPassword)}
          error={errors.confirmPassword}
        />

        <Button
          variant="primary"
          size="lg"
          onPress={handleRegister}
          isLoading={isLoading}
          style={styles.submitButton}
        >
          Criar Conta
        </Button>

        {error && <Text style={styles.errorText}>{error}</Text>}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  contentContainer: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  header: {
    marginTop: 16,
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginTop: 12,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  submitButton: {
    marginTop: 8,
  },
  errorText: {
    fontSize: 12,
    color: '#FF6B6B',
    marginTop: 12,
    textAlign: 'center',
  },
});
