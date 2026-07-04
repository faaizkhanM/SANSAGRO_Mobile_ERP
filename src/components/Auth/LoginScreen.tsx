import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useAuth } from './RoleGuard';

export const LoginScreen = () => {
  const { login } = useAuth();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleKeyPress = (num: string) => {
    setError('');
    if (pin.length < 4) {
      setPin(prev => prev + num);
    }
  };

  const handleDelete = () => {
    setPin(prev => prev.slice(0, -1));
  };

  const handleLogin = async () => {
    if (pin.length === 0) return;
    
    setIsLoggingIn(true);
    setError('');
    
    // Simulate a tiny delay for UX
    await new Promise(res => setTimeout(res, 400));
    
    const success = await login(pin);
    
    if (!success) {
      setError('Invalid PIN. Please try again.');
      setPin('');
    }
    
    setIsLoggingIn(false);
  };

  return (
    <View className="flex-1 bg-gray-50 justify-center items-center px-6">
      <View className="w-full max-w-sm bg-white rounded-3xl p-8 shadow-xl shadow-gray-200">
        
        {/* Header */}
        <View className="items-center mb-8">
          <View className="w-16 h-16 bg-green-100 rounded-full items-center justify-center mb-4">
            <Text className="text-3xl">🌾</Text>
          </View>
          <Text className="text-2xl font-bold text-gray-900">SANSAGRO ERP</Text>
          <Text className="text-gray-500 mt-2 text-center">Enter your secure PIN to access the farm management system.</Text>
        </View>

        {/* PIN Display */}
        <View className="flex-row justify-center gap-4 mb-8">
          {[0, 1, 2, 3].map((index) => (
            <View 
              key={index} 
              className={`w-4 h-4 rounded-full ${index < pin.length ? 'bg-green-600' : 'bg-gray-200'}`} 
            />
          ))}
        </View>

        {/* Error Message */}
        {error ? (
          <Text className="text-red-500 text-center mb-4 font-medium">{error}</Text>
        ) : (
          <View className="h-4 mb-4" /> // Spacer to prevent layout jump
        )}

        {/* Keypad */}
        <View className="flex-row flex-wrap justify-between gap-y-4">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <TouchableOpacity
              key={num}
              onPress={() => handleKeyPress(num.toString())}
              className="w-[30%] aspect-square bg-gray-50 rounded-2xl items-center justify-center active:bg-gray-200"
            >
              <Text className="text-2xl font-semibold text-gray-800">{num}</Text>
            </TouchableOpacity>
          ))}
          
          <TouchableOpacity
            onPress={handleDelete}
            className="w-[30%] aspect-square rounded-2xl items-center justify-center active:bg-gray-100"
          >
            <Text className="text-lg font-semibold text-gray-500">DEL</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            onPress={() => handleKeyPress('0')}
            className="w-[30%] aspect-square bg-gray-50 rounded-2xl items-center justify-center active:bg-gray-200"
          >
            <Text className="text-2xl font-semibold text-gray-800">0</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            onPress={handleLogin}
            disabled={pin.length === 0 || isLoggingIn}
            className={`w-[30%] aspect-square rounded-2xl items-center justify-center ${pin.length > 0 ? 'bg-green-600 active:bg-green-700' : 'bg-gray-200'}`}
          >
            {isLoggingIn ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text className={`text-lg font-bold ${pin.length > 0 ? 'text-white' : 'text-gray-400'}`}>GO</Text>
            )}
          </TouchableOpacity>
        </View>
        
        {/* Helper Footer */}
        <View className="mt-8 pt-6 border-t border-gray-100 items-center">
          <Text className="text-xs text-gray-400">Owner PIN: 1111  |  Worker PIN: 2222</Text>
        </View>

      </View>
    </View>
  );
};
