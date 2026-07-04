import { database } from '../database';
import Task from '../database/models/Task';
import { deleteLocalImage } from '../utils/fileSystem';
import NetInfo from '@react-native-community/netinfo';
import { Q } from '@nozbe/watermelondb';

// Remote API Configuration mock
const CLOUD_ENDPOINT = 'https://api.sansagro.com/v1/sync';

/**
 * Mock function to represent the background multipart upload of raw image data to S3.
 */
const uploadMediaToObjectStorage = async (localPath: string): Promise<string> => {
  return new Promise(resolve => setTimeout(() => resolve(`https://cdn.sansagro.com/media_${Date.now()}.jpg`), 1000));
};

/**
 * Mock function for REST bulk data push.
 */
const pushBatchToRemote = async (payload: Record<string, any[]>): Promise<boolean> => {
  return new Promise(resolve => setTimeout(() => resolve(true), 500));
};

/**
 * Architected Sync Engine Loop
 * Safely processes offline queues via background task loops without blocking the UI Thread.
 */
export const startSyncEngine = () => {
  // Listen to network status cycle changes automatically
  NetInfo.addEventListener(state => {
    if (state.isConnected && state.isInternetReachable) {
      executeSyncCycle().catch(err => console.error('Sync Cycle Exception:', err));
    }
  });
};

const executeSyncCycle = async () => {
  console.log('[SYNC ENGINE] Initiating Offline-to-Online Batch Synchronization.');

  // Step 1: Drain local media cache & link remote URIs
  await syncMediaFiles();

  // Step 2 & 3: Extract mutated raw data, push, and resolve conflicts via ACK
  await syncMutatedData();
};

const syncMediaFiles = async () => {
  // Identify tasks possessing heavy local cache files awaiting cloud transfer
  const pendingTasks = await database.collections.get<Task>('tasks').query(
    Q.where('local_image_path', Q.notEq(null)),
    Q.where('remote_image_url', null)
  ).fetch();

  for (const task of pendingTasks) {
    if (!task.localImagePath) continue;
    try {
      // Stream raw file to cloud object storage
      const remoteUrl = await uploadMediaToObjectStorage(task.localImagePath);
      
      // Persist the remote URL and wipe local pointer
      await database.write(async () => {
        await task.update(record => {
          record.remoteImageUrl = remoteUrl;
          record.localImagePath = ''; 
          record.isSynced = false; // Flag for data sync engine to pick up new remote URL
        });
      });

      // Securely wipe the physical cached file to reclaim disk space
      await deleteLocalImage(task.localImagePath);

    } catch (error) {
      console.error(`[SYNC ENGINE] Media upload failed for Task ID: ${task.id}`, error);
    }
  }
};

const syncMutatedData = async () => {
  const collectionNames = [
    'users', 'financial_ledger', 'livestock', 'weight_logs', 
    'production_logs', 'tasks', 'checklists', 'audit_sheets'
  ];

  const syncPayload: Record<string, any[]> = {};

  // Extract all mutated local documents efficiently
  for (const name of collectionNames) {
    const unsyncedRecords = await database.collections.get(name).query(
      Q.where('is_synced', false)
    ).fetch();
    
    if (unsyncedRecords.length > 0) {
      syncPayload[name] = unsyncedRecords.map(r => r._raw); 
    }
  }

  if (Object.keys(syncPayload).length === 0) {
    console.log('[SYNC ENGINE] No local mutations detected. System is fully synced.');
    return;
  }

  try {
    const serverAck = await pushBatchToRemote(syncPayload);
    
    // Step 3: Conflict Resolution
    // Cloud uses "Last Write Wins" resolving against 'updated_at'.
    // If the server acknowledges our payload push, safely update flags locally.
    
    if (serverAck) {
      await database.write(async () => {
        const updateBatch = [];

        for (const name of Object.keys(syncPayload)) {
          const records = await database.collections.get(name).query(
            Q.where('is_synced', false)
          ).fetch();

          // Prepare updates for safe batch insertion avoiding UI thread deadlocks
          records.forEach(record => {
            updateBatch.push(record.prepareUpdate(r => {
              (r as any).isSynced = true; 
            }));
          });
        }
        
        // Execute robust batch processing
        await database.batch(...updateBatch);
      });
      console.log('[SYNC ENGINE] Full batch ACK received. Sync Complete.');
    }
  } catch (error) {
    console.error('[SYNC ENGINE] Payload push encountered an error.', error);
  }
};
