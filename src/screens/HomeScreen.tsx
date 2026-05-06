import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useState, useEffect } from 'react';
import Icon from '@components/Icon';
import { useAuthStore } from '@store/useAuthStore';
import { formatDate, formatCurrency, formatDateTime } from '@utils/formatters';

interface StudentData {
  name: string;
  initials: string;
  validade: string;
  desconto: number;
  ultimoUso?: {
    entrada: string;
    saida?: string;
  };
  codigoBarras: string;
}

const mockStudentData: StudentData = {
  name: 'João Silva',
  initials: 'JS',
  validade: '31/12/2026',
  desconto: 16.9,
  ultimoUso: {
    entrada: new Date(Date.now() - 3600000).toISOString(),
    saida: new Date().toISOString(),
  },
  codigoBarras: '2024.0312.0087',
};

export default function HomeScreen() {
  const { user, logout } = useAuthStore();
  const [studentData, setStudentData] = useState<StudentData>(mockStudentData);

  const handleLogout = async () => {
    await logout();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Topbar */}
        <View style={styles.topbar}>
          <Text style={styles.greeting}>Olá, {studentData.name.split(' ')[0]}</Text>
          <TouchableOpacity>
            <Icon name="Bell" size={20} color="#666" />
          </TouchableOpacity>
        </View>

        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{studentData.initials}</Text>
          </View>
          <Text style={styles.profileName}>{studentData.name}</Text>

          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Icon name="Calendar" size={18} color="#FF6B6B" />
              <Text style={styles.statLabel}>Validade</Text>
              <Text style={styles.statValue}>{studentData.validade}</Text>
            </View>
            <View style={styles.statCard}>
              <Icon name="Percent" size={18} color="#4CAF50" />
              <Text style={styles.statLabel}>Desconto</Text>
              <Text style={styles.statValue}>{formatCurrency(studentData.desconto)}</Text>
            </View>
          </View>
        </View>

        {/* Barcode Section */}
        <View style={styles.barcodeCard}>
          <View style={styles.barcodeHeader}>
            <Icon name="BarChart3" size={16} color="#FF6B6B" />
            <Text style={styles.barcodeTitle}>Meu código de barras</Text>
          </View>
          <View style={styles.barcodeVisual}>
            {Array.from({ length: 50 }).map((_, i) => (
              <View
                key={i}
                style={[
                  styles.barcodeBar,
                  {
                    width: Math.random() > 0.4 ? 3.2 : 1.6,
                    backgroundColor: '#000',
                  },
                ]}
              />
            ))}
          </View>
          <Text style={styles.barcodeNumber}>{studentData.codigoBarras}</Text>
        </View>

        {/* Last Access Section */}
        {studentData.ultimoUso && (
          <View style={styles.lastAccessSection}>
            <Text style={styles.sectionTitle}>Último uso</Text>
            <View style={styles.accessCard}>
              <View style={styles.accessItem}>
                <View style={[styles.accessIcon, { backgroundColor: '#E8F5E9' }]}>
                  <Icon name="LogIn" size={16} color="#4CAF50" />
                </View>
                <View style={styles.accessDetails}>
                  <Text style={styles.accessLabel}>Entrada</Text>
                  <Text style={styles.accessTime}>
                    {formatDateTime(studentData.ultimoUso.entrada)}
                  </Text>
                </View>
              </View>

              {studentData.ultimoUso.saida && (
                <View style={styles.accessItem}>
                  <View style={[styles.accessIcon, { backgroundColor: '#F3E5F5' }]}>
                    <Icon name="LogOut" size={16} color="#9C27B0" />
                  </View>
                  <View style={styles.accessDetails}>
                    <Text style={styles.accessLabel}>Saída</Text>
                    <Text style={styles.accessTime}>
                      {formatDateTime(studentData.ultimoUso.saida)}
                    </Text>
                  </View>
                </View>
              )}
            </View>
          </View>
        )}

        {/* Logout Button */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
          activeOpacity={0.7}
        >
          <Text style={styles.logoutButtonText}>Sair</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  topbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  greeting: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  profileSection: {
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  avatar: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: '#FFE4E4',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderWidth: 3,
    borderColor: '#FFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FF6B6B',
  },
  profileName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F0F0F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  statLabel: {
    fontSize: 8,
    fontWeight: '600',
    color: '#999',
    textTransform: 'uppercase',
    marginTop: 4,
    letterSpacing: 0.5,
  },
  statValue: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#000',
    marginTop: 2,
  },
  barcodeCard: {
    marginHorizontal: 16,
    marginBottom: 24,
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  barcodeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  barcodeTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  barcodeVisual: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    marginBottom: 12,
    gap: 0.8,
  },
  barcodeBar: {
    height: 48,
  },
  barcodeNumber: {
    fontSize: 14,
    fontFamily: 'monospace',
    color: '#999',
    textAlign: 'center',
    letterSpacing: 2,
  },
  lastAccessSection: {
    marginHorizontal: 16,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#999',
    textTransform: 'uppercase',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  accessCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    gap: 12,
  },
  accessItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  accessIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  accessDetails: {
    flex: 1,
  },
  accessLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#999',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  accessTime: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  logoutButton: {
    marginHorizontal: 16,
    marginBottom: 40,
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: '#FF6B6B',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFF',
  },
});
