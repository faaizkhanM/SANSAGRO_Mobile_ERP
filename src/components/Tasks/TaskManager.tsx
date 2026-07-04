import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { database } from '../../database';
import Task from '../../database/models/Task';
import { Q } from '@nozbe/watermelondb';

export const TaskManager: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState('');

  const loadTasks = async () => {
    const list = await database.collections.get<Task>('tasks').query(
      Q.sortBy('created_at', Q.desc)
    ).fetch();
    setTasks(list);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleAddTask = async () => {
    if (!newTask) return;
    
    await database.write(async () => {
      await database.collections.get<Task>('tasks').create(task => {
        task.title = newTask;
        task.status = 'pending';
        task.isSynced = false;
        task.lastModifiedBy = 'user'; 
      });
    });
    
    setNewTask('');
    loadTasks();
  };

  const toggleTask = async (task: Task) => {
    await database.write(async () => {
      await task.update(t => {
        t.status = t.status === 'done' ? 'pending' : 'done';
        t.isSynced = false;
      });
    });
    loadTasks();
  };

  return (
    <View className="flex-1 bg-white p-6">
      <Text className="text-2xl font-bold mb-6 text-gray-900">Task Assignments</Text>
      
      {/* Add New */}
      <View className="flex-row gap-2 mb-8">
        <TextInput 
          className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 h-14"
          placeholder="New Task (e.g., Check North Silo)"
          value={newTask}
          onChangeText={setNewTask}
        />
        <TouchableOpacity 
          className="bg-blue-600 px-6 rounded-xl justify-center items-center h-14"
          onPress={handleAddTask}
        >
          <Text className="text-white font-bold text-lg">+</Text>
        </TouchableOpacity>
      </View>

      {/* List */}
      <FlatList
        data={tasks}
        keyExtractor={a => a.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            onPress={() => toggleTask(item)}
            className={`flex-row items-center p-5 mb-3 rounded-2xl border ${item.status === 'done' ? 'bg-gray-50 border-gray-100' : 'bg-white border-blue-100 shadow-sm shadow-blue-50'}`}
          >
            <View className={`w-6 h-6 rounded-full border-2 mr-4 items-center justify-center ${item.status === 'done' ? 'bg-emerald-500 border-emerald-500' : 'border-gray-300 bg-white'}`}>
              {item.status === 'done' && <Text className="text-white text-xs font-bold">✓</Text>}
            </View>
            <Text className={`flex-1 font-medium text-lg ${item.status === 'done' ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
              {item.title}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};
