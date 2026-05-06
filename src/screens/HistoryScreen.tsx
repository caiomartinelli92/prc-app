import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { useState, useEffect } from 'react';
import Icon from '@components/Icon';
import { ConsumoHistory } from '@types/index';
import { formatDateTime } from '@utils/formatters';

const mockHistoryData: ConsumoHistory[] = [
  {
    id: '1',
    studentId: '1',
    studentName: 'João Silva',
    entrada: new Date(Date.now() - 86400000).toISOString(),
    saida: new Date(Date.now() - 82800000).toISOString(),
    predio: 'Central',
    curso: 'Engenharia',
    status: 'fechado',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: '2',
    studentId: '1',
    studentName: 'João Silva',
    entrada: new Date(Date.now() - 172800000).toISOString(),
    saida: new Date(Date.now() - 169200000).toISOString(),
    predio: 'Anexo I',
    curso: 'Engenharia',
    status: 'fechado',
    createdAt: new Date(Date.now() - 172800000).toISOString(),
  },
  {
    id: '3',
    studentId: '1',
    studentName: 'João Silva',
    entrada: new Date(Date.now() - 259200000).toISOString(),
    saida: new Date(Date.now() - 255600000).toISOString(),
    predio: 'Central',
    curso: 'Engenharia',
    status: 'fechado',
    createdAt: new Date(Date.now() - 259200000).toISOString(),
  },
  {
    id: '4',
    studentId: '1',
    studentName: 'João Silva',
    entrada: new Date(Date.now() - 345600000).toISOString(),
    predio: 'Anexo II',
    curso: 'Engenharia',
    status: 'aberto',
    createdAt: new Date(Date.now() - 345600000).toISOString(),
  },
];

export default function HistoryScreen() {
  const [history, setHistory] = useState<ConsumoHistory[]>(mockHistoryData);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Simulate data loading
    setIsLoading(false);
  }, []);

  const renderHistoryItem = ({ item }: { item: ConsumoHistory }) => {
    const isOpen = item.status === 'aberto';

    return (
      <View style={styles.historyItem}>
        <View style={styles.itemLeft}>
          <View
            style={[
              styles.statusIcon,
              {
                backgroundColor: isOpen ? '#FFEBEE' : '#E8F5E9',
              },
            ]}
          >
            {isOpen ? (
              <Icon name="LogIn" size={16} color="#FF6B6B" />
            ) : (
              <Icon name="LogOut" size={16} color="#4CAF50" />
            )}
          </View>
          <View style={styles.itemInfo}>
            <Text style={styles.itemTime}>
              {formatDateTime(item.entrada)}
            </Text>
            <Text style={styles.itemPredio}>{item.predio}</Text>
          </View>
        </View>

        <View style={[styles.statusBadge, { backgroundColor: isOpen ? '#FFEBEE' : '#E8F5E9' }]}>
          <Text
            style={[
              styles.statusText,
              { color: isOpen ? '#FF6B6B' : '#4CAF50' },
            ]}
          >
            {isOpen ? 'Aberto' : 'Fechado'}
          </Text>
        </View>
      </View>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Icon name="Clock" size={48} color="#CCC" />
      <Text style={styles.emptyStateText}>Nenhum histórico encontrado</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Histórico</Text>
      </View>

      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#FF6B6B" />
        </View>
      ) : (
        <FlatList
          data={history}
          renderItem={renderHistoryItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={renderEmptyState}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  listContainer: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginBottom: 8,
    backgroundColor: '#FFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  itemLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  statusIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemInfo: {
    flex: 1,
  },
  itemTime: {
    fontSize: 13,
    fontWeight: '600',
    color: '#000',
    marginBottom: 2,
  },
  itemPredio: {
    fontSize: 12,
    color: '#999',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyStateText: {
    fontSize: 14,
    color: '#999',
    marginTop: 12,
  },
});
