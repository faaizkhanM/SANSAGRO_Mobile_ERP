import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { database } from '../../database';
import FinancialLedger from '../../database/models/FinancialLedger';
import { Q } from '@nozbe/watermelondb';
import { addTransaction } from '../../services/financials';
import { useAuth } from '../Auth/RoleGuard';

export const FinancialManager: React.FC = () => {
  const { currentUser } = useAuth();
  const [logs, setLogs] = useState<FinancialLedger[]>([]);
  const [amount, setAmount] = useState('');
  const [desc, setDesc] = useState('');
  const [type, setType] = useState<'inflow'|'outflow'>('inflow');

  const loadLogs = async () => {
    const list = await database.collections.get<FinancialLedger>('financial_ledger').query(
      Q.sortBy('timestamp', Q.desc)
    ).fetch();
    setLogs(list);
  };

  useEffect(() => {
    loadLogs();
  }, []);

  const handleAddLog = async () => {
    if (!amount || !desc) return;
    
    await addTransaction(
      type,
      'general',
      parseFloat(amount),
      'USD',
      desc,
      currentUser?.id || 'unknown'
    );
    
    setAmount('');
    setDesc('');
    loadLogs();
  };

  return (
    <View className="flex-1 bg-white p-6">
      <Text className="text-2xl font-bold mb-6 text-gray-900">Financial Ledger</Text>
      
      {/* Add New */}
      <View className="bg-gray-50 p-5 rounded-3xl mb-8 border border-gray-100">
        
        <View className="flex-row gap-2 mb-4">
          <TouchableOpacity 
            className={`flex-1 py-3 rounded-xl items-center ${type === 'inflow' ? 'bg-emerald-100' : 'bg-transparent'}`}
            onPress={() => setType('inflow')}
          >
            <Text className={`font-bold ${type === 'inflow' ? 'text-emerald-700' : 'text-gray-400'}`}>INFLOW (+$)</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            className={`flex-1 py-3 rounded-xl items-center ${type === 'outflow' ? 'bg-red-100' : 'bg-transparent'}`}
            onPress={() => setType('outflow')}
          >
            <Text className={`font-bold ${type === 'outflow' ? 'text-red-700' : 'text-gray-400'}`}>OUTFLOW (-$)</Text>
          </TouchableOpacity>
        </View>

        <TextInput 
          className="bg-white border border-gray-200 rounded-xl px-4 h-14 mb-3 text-lg font-bold"
          placeholder="Amount (USD)"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
        />
        <TextInput 
          className="bg-white border border-gray-200 rounded-xl px-4 h-14 mb-4"
          placeholder="Description"
          value={desc}
          onChangeText={setDesc}
        />
        <TouchableOpacity 
          className="bg-blue-600 py-4 rounded-xl justify-center items-center"
          onPress={handleAddLog}
        >
          <Text className="text-white font-bold text-lg">POST TRANSACTION</Text>
        </TouchableOpacity>
      </View>

      {/* List */}
      <FlatList
        data={logs}
        keyExtractor={a => a.id}
        renderItem={({ item }) => (
          <View className="flex-row items-center justify-between p-4 mb-3 bg-white rounded-2xl border border-gray-100">
            <View className="flex-1 pr-4">
              <Text className="font-bold text-gray-900 text-base">{item.description}</Text>
              <Text className="text-gray-400 text-xs mt-1">{item.timestamp.toLocaleDateString()}</Text>
            </View>
            <View className="items-end">
              <Text className={`text-xl font-black ${item.type === 'inflow' ? 'text-emerald-500' : 'text-red-500'}`}>
                {item.type === 'inflow' ? '+' : '-'}${item.amount.toLocaleString()}
              </Text>
            </View>
          </View>
        )}
      />
    </View>
  );
};
