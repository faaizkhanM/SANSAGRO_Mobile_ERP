import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { database } from '../../database';
import Task from '../../database/models/Task';
import Checklist from '../../database/models/Checklist';
import { moveTask } from '../../services/kanban';
import withObservables from '@nozbe/with-observables';
import { Q } from '@nozbe/watermelondb';

// --- Individual Task Card Component (Observed) ---
const TaskCardBase: React.FC<{
  task: Task;
  checklists: Checklist[];
  onMoveTask: (taskId: string, newStatus: 'todo' | 'in_progress' | 'done') => void;
}> = ({ task, checklists, onMoveTask }) => {
  return (
    <View className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-4">
      <Text className="font-bold text-gray-900 text-base mb-3 leading-tight">{task.title}</Text>
      
      {/* Nested Checklists fetched dynamically via relationship */}
      {checklists.length > 0 && (
        <View className="mb-4 space-y-2 bg-gray-50 p-3 rounded-xl border border-gray-100">
          {checklists.map(checklist => (
            <View key={checklist.id} className="flex-row items-start">
              <View className={`w-4 h-4 rounded-full mt-0.5 mr-2 items-center justify-center ${checklist.isDone ? 'bg-green-500' : 'bg-gray-300'}`}>
                 {checklist.isDone && <View className="w-1.5 h-1.5 rounded-full bg-white" />}
              </View>
              <Text className={`flex-1 text-sm font-medium ${checklist.isDone ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
                {checklist.itemText}
              </Text>
            </View>
          ))}
        </View>
      )}

      {/* Camera Thumbnail Preview */}
      {task.localImagePath && (
         <Image 
           source={{ uri: task.localImagePath }} 
           className="w-full h-32 rounded-xl mb-4 bg-gray-100" 
           resizeMode="cover" 
         />
      )}
      
      {/* Action Triggers */}
      <View className="flex-row justify-between pt-3 border-t border-gray-100">
        {task.status !== 'todo' ? (
          <TouchableOpacity onPress={() => onMoveTask(task.id, task.status === 'done' ? 'in_progress' : 'todo')} className="bg-gray-100 px-3 py-1.5 rounded-lg">
            <Text className="text-gray-600 text-xs font-bold tracking-wide">← BACK</Text>
          </TouchableOpacity>
        ) : <View />}

        {task.status !== 'done' && (
          <TouchableOpacity onPress={() => onMoveTask(task.id, task.status === 'todo' ? 'in_progress' : 'done')} className="bg-blue-50 px-3 py-1.5 rounded-lg">
            <Text className="text-blue-600 text-xs font-bold tracking-wide">NEXT →</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

// HOC binding the Task object and fetching its Children (Checklists) dynamically
const enhanceTask = withObservables(['task'], ({ task }: { task: Task }) => ({
  task,
  checklists: task.checklists.observe(),
}));

const EnhancedTaskCard = enhanceTask(TaskCardBase);


// --- Kanban Column Component ---
const KanbanColumn: React.FC<{ 
  title: string; 
  status: 'todo' | 'in_progress' | 'done'; 
  tasks: Task[];
  onMoveTask: (taskId: string, newStatus: 'todo' | 'in_progress' | 'done') => void;
}> = ({ title, status, tasks, onMoveTask }) => {
  return (
    <View className="flex-1 bg-gray-50/80 rounded-3xl p-4 mx-2 min-w-[300px] border border-gray-200/60">
      <View className="flex-row justify-between items-center mb-5 px-1">
        <Text className="text-lg font-black text-gray-800 tracking-tight">{title}</Text>
        <View className="bg-white px-3 py-1 rounded-full shadow-sm border border-gray-100">
          <Text className="text-xs font-bold text-gray-500">{tasks.length}</Text>
        </View>
      </View>
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
        {tasks.map(task => (
          <EnhancedTaskCard key={task.id} task={task} onMoveTask={onMoveTask} />
        ))}
      </ScrollView>
    </View>
  );
};


// --- Main Kanban Board Component (Observed) ---
const KanbanBoardBase: React.FC<{
  currentUserPin: string;
  todoTasks: Task[];
  inProgressTasks: Task[];
  doneTasks: Task[];
}> = ({ currentUserPin, todoTasks, inProgressTasks, doneTasks }) => {
  
  const handleMoveTask = async (taskId: string, newStatus: 'todo' | 'in_progress' | 'done') => {
    try {
      await moveTask(taskId, newStatus, currentUserPin);
    } catch (error) {
      console.error('Failed to transition task status:', error);
    }
  };

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-1 py-6 px-2 bg-white">
      <KanbanColumn title="To Do" status="todo" tasks={todoTasks} onMoveTask={handleMoveTask} />
      <KanbanColumn title="In Progress" status="in_progress" tasks={inProgressTasks} onMoveTask={handleMoveTask} />
      <KanbanColumn title="Done" status="done" tasks={doneTasks} onMoveTask={handleMoveTask} />
    </ScrollView>
  );
};

// HOC binding all main columns dynamically reacting to Status updates
const enhanceBoard = withObservables([], () => ({
  todoTasks: database.collections.get<Task>('tasks').query(
    Q.where('status', 'todo')
  ),
  inProgressTasks: database.collections.get<Task>('tasks').query(
    Q.where('status', 'in_progress')
  ),
  doneTasks: database.collections.get<Task>('tasks').query(
    Q.where('status', 'done')
  ),
}));

export const KanbanBoard = enhanceBoard(KanbanBoardBase);
