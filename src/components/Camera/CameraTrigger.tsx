import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { compressAndSaveImage } from '../../utils/fileSystem';
import { updateTaskImage } from '../../services/kanban';

interface CameraTriggerProps {
  taskId: string;
  currentUserPin: string;
  existingImageUri?: string;
}

export const CameraTrigger: React.FC<CameraTriggerProps> = ({ taskId, currentUserPin, existingImageUri }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [localUri, setLocalUri] = useState<string | null>(existingImageUri || null);

  const handleCapture = async () => {
    try {
      // Request permissions
      const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
      if (permissionResult.granted === false) {
        alert("Camera permission is required to capture evidence!");
        return;
      }

      // Launch Camera UI
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 1, // Capture at high quality, compress natively later
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setIsProcessing(true);
        const originalUri = result.assets[0].uri;
        
        // Push image through the compression and disk storage pipeline
        const compressedUri = await compressAndSaveImage(originalUri);
        
        // Link the resulting physical disk URI to the WatermelonDB Record
        await updateTaskImage(taskId, compressedUri, currentUserPin);
        
        setLocalUri(compressedUri);
      }
    } catch (error) {
      console.error('Camera capture error:', error);
      alert('Failed to capture and process image locally.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <View className="mt-4 border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50 items-center justify-center overflow-hidden">
      {localUri ? (
        <View className="relative w-full h-48">
          <Image source={{ uri: localUri }} className="w-full h-full" resizeMode="cover" />
          <TouchableOpacity 
            className="absolute bottom-3 right-3 bg-black/70 px-4 py-2 rounded-full shadow-lg flex-row items-center"
            onPress={handleCapture}
            activeOpacity={0.7}
          >
             <Text className="text-white text-xs font-bold tracking-wide">RETAKE PHOTO</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity 
          className="flex-row items-center justify-center py-8 w-full px-6"
          onPress={handleCapture}
          disabled={isProcessing}
          activeOpacity={0.6}
        >
          {isProcessing ? (
            <ActivityIndicator size="small" color="#4B5563" />
          ) : (
            <>
              <View className="w-10 h-10 bg-gray-200 rounded-full items-center justify-center mr-3">
                 <Text className="text-xl">📷</Text>
              </View>
              <Text className="text-gray-700 font-bold text-base tracking-tight">Capture Evidence</Text>
            </>
          )}
        </TouchableOpacity>
      )}
    </View>
  );
};
