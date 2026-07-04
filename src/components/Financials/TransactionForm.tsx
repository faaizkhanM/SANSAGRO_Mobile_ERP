import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { addTransaction } from '../../services/financials';

interface TransactionFormProps {
  currentUserPin: string;
  onSuccess?: () => void;
}

export const TransactionForm: React.FC<TransactionFormProps> = ({ currentUserPin, onSuccess }) => {
  const [type, setType] = useState<'inflow' | 'outflow'>('inflow');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async () => {
    if (!amount || !category) {
      Alert.alert('Incomplete Form', 'Please fill in the amount and category.');
      return;
    }
    
    try {
      await addTransaction(
        type,
        category,
        parseFloat(amount),
        'USD',
        description,
        currentUserPin
      );
      
      Alert.alert('Success', 'Transaction successfully logged locally.');
      
      setAmount('');
      setCategory('');
      setDescription('');
      
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to log the transaction into the local database.');
    }
  };

  return (
    <View className="p-6 bg-white rounded-3xl shadow-sm border border-gray-100 max-w-md w-full mx-auto my-4">
      <Text className="text-2xl font-black text-gray-900 mb-6 tracking-tight">Ledger Entry</Text>
      
      {/* Type Toggle */}
      <View className="flex-row mb-6 bg-gray-100 p-1.5 rounded-2xl">
        <TouchableOpacity 
          className={`flex-1 py-3.5 rounded-xl items-center ${type === 'inflow' ? 'bg-white shadow-sm' : ''}`}
          onPress={() => setType('inflow')}
        >
          <Text className={`text-sm font-bold tracking-wide ${type === 'inflow' ? 'text-green-600' : 'text-gray-400'}`}>CASH IN</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          className={`flex-1 py-3.5 rounded-xl items-center ${type === 'outflow' ? 'bg-white shadow-sm' : ''}`}
          onPress={() => setType('outflow')}
        >
          <Text className={`text-sm font-bold tracking-wide ${type === 'outflow' ? 'text-red-600' : 'text-gray-400'}`}>CASH OUT</Text>
        </TouchableOpacity>
      </View>

      <View className="space-y-4">
        {/* Amount Input */}
        <View className="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden">
          <TextInput
            className="w-full px-5 py-4 text-gray-900 text-lg font-semibold"
            placeholder="Amount (e.g. 150.00)"
            placeholderTextColor="#9CA3AF"
            keyboardType="decimal-pad"
            value={amount}
            onChangeText={setAmount}
          />
        </View>

        {/* Category Input */}
        <View className="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden">
          <TextInput
            className="w-full px-5 py-4 text-gray-900 font-medium"
            placeholder="Category (e.g. Feed, Salaries, Eggs)"
            placeholderTextColor="#9CA3AF"
            value={category}
            onChangeText={setCategory}
          />
        </View>

        {/* Description Input */}
        <View className="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden">
          <TextInput
            className="w-full px-5 py-4 text-gray-900 font-medium"
            placeholder="Description (Optional)"
            placeholderTextColor="#9CA3AF"
            value={description}
            onChangeText={setDescription}
          />
        </View>
        
        {/* Submit Button */}
        <TouchableOpacity 
          className="w-full bg-blue-600 py-4 rounded-2xl items-center mt-4 shadow-md shadow-blue-200"
          onPress={handleSubmit}
          activeOpacity={0.8}
        >
          <Text className="text-white font-bold text-lg tracking-wide">Save Transaction</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
