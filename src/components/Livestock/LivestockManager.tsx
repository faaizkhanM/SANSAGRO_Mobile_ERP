import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { database } from '../../database';
import Livestock from '../../database/models/Livestock';
import { Q } from '@nozbe/watermelondb';

export const LivestockManager: React.FC = () => {
  const [animals, setAnimals] = useState<Livestock[]>([]);
  const [newTag, setNewTag] = useState('');
  const [newWeight, setNewWeight] = useState('');

  const loadLivestock = async () => {
    const list = await database.collections.get<Livestock>('livestock').query(
      Q.sortBy('created_at', Q.desc)
    ).fetch();
    setAnimals(list);
  };

  useEffect(() => {
    loadLivestock();
  }, []);

  const handleAddAnimal = async () => {
    if (!newTag) return;
    
    await database.write(async () => {
      await database.collections.get<Livestock>('livestock').create(animal => {
        animal.tagNumber = newTag;
        animal.status = 'healthy';
        animal.birthDate = new Date();
        animal.currentWeight = parseFloat(newWeight) || 0;
        animal.isSynced = false;
        animal.lastModifiedBy = 'user'; // would be actual user id
      });
    });
    
    setNewTag('');
    setNewWeight('');
    loadLivestock();
  };

  return (
    <View className="flex-1 bg-white p-6">
      <Text className="text-2xl font-bold mb-6 text-gray-900">Livestock Directory</Text>
      
      {/* Add New */}
      <View className="bg-gray-50 p-4 rounded-2xl mb-8 border border-gray-100">
        <Text className="font-bold text-gray-700 mb-3">Register New Animal</Text>
        <View className="flex-row gap-2">
          <TextInput 
            className="flex-1 bg-white border border-gray-200 rounded-xl px-4 h-12"
            placeholder="Tag Number (e.g. A-102)"
            value={newTag}
            onChangeText={setNewTag}
          />
          <TextInput 
            className="w-24 bg-white border border-gray-200 rounded-xl px-4 h-12"
            placeholder="Kg"
            keyboardType="numeric"
            value={newWeight}
            onChangeText={setNewWeight}
          />
          <TouchableOpacity 
            className="bg-emerald-600 px-6 rounded-xl justify-center items-center h-12"
            onPress={handleAddAnimal}
          >
            <Text className="text-white font-bold">ADD</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* List */}
      <FlatList
        data={animals}
        keyExtractor={a => a.id}
        renderItem={({ item }) => (
          <View className="flex-row items-center justify-between p-4 mb-3 bg-white rounded-2xl border border-gray-100 shadow-sm shadow-gray-100">
            <View className="flex-row items-center">
              <View className="w-12 h-12 bg-blue-50 rounded-full items-center justify-center mr-4">
                <Text className="text-xl">🐄</Text>
              </View>
              <View>
                <Text className="font-bold text-gray-900 text-lg">{item.tagNumber}</Text>
                <Text className="text-gray-500 text-sm">{item.status.toUpperCase()}</Text>
              </View>
            </View>
            <View className="items-end">
              <Text className="text-2xl font-black text-gray-700">{item.currentWeight}</Text>
              <Text className="text-gray-400 text-xs font-bold">KG</Text>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text className="text-center text-gray-400 mt-10">No livestock registered yet.</Text>
        }
      />
    </View>
  );
};
