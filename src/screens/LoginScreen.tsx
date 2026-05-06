import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import Icon from '@components/Icon';
import Button from '@components/Button';
import TextInput from '@components/TextInput';
import { useAuthStore } from '@store/useAuthStore';
import { formatCPF, unformatCPF, isValidCPF } from '@utils/formatters';

export default function LoginScreen() {
  const navigation = useNavigation();
  const { login, isLoading, error } = useAuthStore();
  const [cpf, setCpf] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [cpfError, setCpfError] = useState('');

  const handleCPFChange = (value: string) => {
    const formatted = formatCPF(value);
    setCpf(formatted);
    setCpfError('');
  };

  const handleLogin = async () => {
    const unformatted = unformatCPF(cpf);

    if (!unformatted) {
      setCpfError('CPF is required');
      return;
    }

    if (!isValidCPF(unformatted)) {
      setCpfError('Invalid CPF');
      return;
    }

    if (!password) {
      Alert.alert('Validation', 'Password is required');
      return;
    }

    try {
      await login(unformatted, password);
      // Navigation will be handled by the root navigation after auth state changes
    } catch (err) {
      Alert.alert('Error', error || 'Login failed');
    }
  };

  const handleForgotPassword = () => {
    navigation.navigate('ForgotPassword' as never);
  };

  const handleRegister = () => {
    navigation.navigate('Registration' as never);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Logo Section */}
      <View style={styles.logoSection}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoText}>P</Text>
        </View>
        <Text style={styles.appTitle}>PRC Consumos</Text>
        <Text style={styles.appSubtitle}>Acesso ao benefício</Text>
      </View>

      {/* Form Section */}
      <View style={styles.formSection}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Entrar</Text>

          <TextInput
            label="CPF"
            placeholder="000.000.000-00"
            value={cpf}
            onChangeText={handleCPFChange}
            keyboardType="numeric"
            error={cpfError}
            maxLength={14}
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
          />

          <Button
            variant="outline"
            size="sm"
            onPress={handleForgotPassword}
            style={styles.forgotButton}
          >
            <Text style={styles.forgotButtonText}>Esqueci minha senha</Text>
          </Button>

          <Button
            variant="primary"
            size="lg"
            onPress={handleLogin}
            isLoading={isLoading}
            style={styles.loginButton}
          >
            Entrar
          </Button>

          <Button
            variant="outline"
            size="lg"
            onPress={handleRegister}
            style={styles.registerButton}
          >
            Cadastre-se
          </Button>

          {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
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
  logoSection: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
    marginBottom: 40,
  },
  logoCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FF6B6B',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  logoText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
  },
  appTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  appSubtitle: {
    fontSize: 14,
    color: '#999',
  },
  formSection: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: 20,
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
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 16,
  },
  forgotButton: {
    alignSelf: 'flex-end',
    paddingHorizontal: 0,
    backgroundColor: 'transparent',
    borderWidth: 0,
    height: 'auto',
    paddingVertical: 8,
    marginBottom: 12,
  },
  forgotButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FF6B6B',
  },
  loginButton: {
    marginBottom: 12,
  },
  registerButton: {
    marginBottom: 12,
  },
  errorText: {
    fontSize: 12,
    color: '#FF6B6B',
    marginTop: 12,
    textAlign: 'center',
  },
});
