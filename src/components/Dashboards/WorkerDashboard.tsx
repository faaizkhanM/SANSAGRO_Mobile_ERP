import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';

export const WorkerDashboard: React.FC = () => {
  return (
    <ScrollView className="flex-1 bg-white" contentContainerStyle={{ padding: 24 }}>
      
      {/* Header */}
      <View className="mb-8 mt-4">
        <Text className="text-3xl font-black text-gray-900">Field Operations</Text>
        <Text className="text-gray-500 font-bold mt-1 uppercase tracking-widest text-xs">Worker Terminal</Text>
      </View>

      {/* Primary Action Grid */}
      <View className="flex-row flex-wrap justify-between gap-y-4 mb-8">
        
        <TouchableOpacity className="w-[48%] bg-blue-50 rounded-3xl p-6 items-center shadow-sm border border-blue-100 active:bg-blue-100">
          <Text className="text-4xl mb-3">📋</Text>
          <Text className="text-blue-900 font-bold text-center">Daily Tasks</Text>
        </TouchableOpacity>

        <TouchableOpacity className="w-[48%] bg-emerald-50 rounded-3xl p-6 items-center shadow-sm border border-emerald-100 active:bg-emerald-100">
          <Text className="text-4xl mb-3">⚖️</Text>
          <Text className="text-emerald-900 font-bold text-center">Log Weight</Text>
        </TouchableOpacity>

        <TouchableOpacity className="w-[48%] bg-purple-50 rounded-3xl p-6 items-center shadow-sm border border-purple-100 active:bg-purple-100">
          <Text className="text-4xl mb-3">🥛</Text>
          <Text className="text-purple-900 font-bold text-center">Production</Text>
        </TouchableOpacity>

        <TouchableOpacity className="w-[48%] bg-orange-50 rounded-3xl p-6 items-center shadow-sm border border-orange-100 active:bg-orange-100">
          <Text className="text-4xl mb-3">📸</Text>
          <Text className="text-orange-900 font-bold text-center">Audit Photo</Text>
        </TouchableOpacity>

      </View>

      {/* Offline Status */}
      <View className="bg-gray-100 rounded-2xl p-5 flex-row items-center">
        <View className="w-3 h-3 rounded-full bg-green-500 mr-3" />
        <View>
          <Text className="font-bold text-gray-800">Local Database Active</Text>
          <Text className="text-gray-500 text-xs">All records saved securely to device.</Text>
        </View>
      </View>

    </ScrollView>
  );
};
