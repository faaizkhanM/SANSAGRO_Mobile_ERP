import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { getExpectedLivestockCount, performAudit } from '../../services/audits';

interface SmartAuditSheetProps {
  currentUserPin: string;
  auditType?: string;
}

export const SmartAuditSheet: React.FC<SmartAuditSheetProps> = ({ currentUserPin, auditType = 'Livestock Count' }) => {
  const [expectedCount, setExpectedCount] = useState<number | null>(null);
  const [actualCount, setActualCount] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Dynamically fetch baseline expected counts locally entirely offline
    const fetchExpected = async () => {
      const count = await getExpectedLivestockCount('active');
      setExpectedCount(count);
    };
    fetchExpected();
  }, []);

  const handleSubmit = async () => {
    if (!actualCount || isNaN(Number(actualCount))) {
      Alert.alert('Invalid Input', 'Please enter a valid numeric actual count.');
      return;
    }
    
    if (expectedCount === null) return;

    setIsSubmitting(true);
    try {
      const numericActual = Number(actualCount);
      const auditRecord = await performAudit(auditType, expectedCount, numericActual, currentUserPin);
      
      // Dynamic logic branch triggering the red flags immediately
      if (auditRecord.discrepancyFlag) {
        Alert.alert(
          'Discrepancy Detected ⚠️', 
          `System Expected: ${expectedCount}\nManual Actual: ${numericActual}\n\nThis audit has been flagged and escalated to Owner's view.`
        );
      } else {
        Alert.alert('Audit Successful ✅', 'Counts matched perfectly. Record securely saved.');
      }
      setActualCount('');
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to generate audit sheet.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 max-w-md w-full mx-auto my-4">
      <Text className="text-2xl font-black text-gray-900 mb-2 tracking-tight">Reconciliation Audit</Text>
      <Text className="text-sm text-gray-500 font-medium mb-6 uppercase tracking-wider">{auditType}</Text>
      
      <View className="bg-blue-50 border border-blue-100 rounded-2xl p-5 mb-6 shadow-inner">
        <Text className="text-blue-800 text-xs font-bold tracking-wider mb-1 uppercase">System Expected</Text>
        <Text className="text-4xl font-black text-blue-900">
          {expectedCount !== null ? expectedCount : '...'}
        </Text>
      </View>

      <View className="space-y-2 mb-8">
        <Text className="text-gray-700 text-xs font-bold tracking-wider uppercase ml-1">Actual Manual Count</Text>
        <View className="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
          <TextInput
            className="w-full px-5 py-5 text-gray-900 text-3xl font-black"
            placeholder="0"
            placeholderTextColor="#D1D5DB"
            keyboardType="number-pad"
            value={actualCount}
            onChangeText={setActualCount}
            editable={!isSubmitting}
          />
        </View>
      </View>

      <TouchableOpacity 
        className={`w-full py-4 rounded-2xl items-center shadow-md ${isSubmitting ? 'bg-blue-400' : 'bg-blue-600 shadow-blue-200'}`}
        onPress={handleSubmit}
        disabled={isSubmitting}
        activeOpacity={0.8}
      >
        <Text className="text-white font-bold text-lg tracking-wide">Submit Verification</Text>
      </TouchableOpacity>
    </View>
  );
};
