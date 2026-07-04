import { database } from '../database';
import Task from '../database/models/Task';

/**
 * Modifies the state of a Task (Kanban Column) and flags it for sync.
 */
export const moveTask = async (
  taskId: string, 
  newStatus: 'todo' | 'in_progress' | 'done', 
  modifiedBy: string
): Promise<Task> => {
  return await database.write(async () => {
    const task = await database.collections.get<Task>('tasks').find(taskId);
    return await task.update(record => {
      record.status = newStatus;
      record.isSynced = false;
      record.lastModifiedBy = modifiedBy;
    });
  });
};

/**
 * Links a compressed local image URI to the Kanban Card.
 */
export const updateTaskImage = async (
  taskId: string, 
  localImagePath: string, 
  modifiedBy: string
): Promise<Task> => {
  return await database.write(async () => {
    const task = await database.collections.get<Task>('tasks').find(taskId);
    return await task.update(record => {
      record.localImagePath = localImagePath;
      record.isSynced = false;
      record.lastModifiedBy = modifiedBy;
    });
  });
};
