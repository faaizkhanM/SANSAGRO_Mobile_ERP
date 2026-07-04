import RNFS from 'react-native-fs';
import ImageResizer from 'react-native-image-resizer';
import { Platform } from 'react-native';

const APP_FOLDER_NAME = 'FarmERP_Media';

/**
 * Gets the base path for storing application files locally.
 */
export const getAppMediaDirectory = (): string => {
  // DocumentDirectoryPath is universally safe and fully sandboxed on both iOS and Android.
  // This prevents any undefined directory crashes (like ExternalDirectoryPath on certain Android variants).
  const basePath = RNFS.DocumentDirectoryPath;
  return `${basePath}/${APP_FOLDER_NAME}`;
};

/**
 * Ensures the designated application folder exists.
 */
export const ensureMediaDirectoryExists = async (): Promise<void> => {
  const dirPath = getAppMediaDirectory();
  const exists = await RNFS.exists(dirPath);
  if (!exists) {
    await RNFS.mkdir(dirPath);
  }
};

/**
 * Compresses an image and saves it to the local app folder.
 * Ensures the final image is generally under 500KB by controlling quality and dimensions.
 * 
 * @param originalUri The URI of the original image to compress
 * @returns The unique local file URI of the saved compressed image
 */
export const compressAndSaveImage = async (originalUri: string): Promise<string> => {
  await ensureMediaDirectoryExists();

  const fileName = `media_${Date.now()}_${Math.random().toString(36).substring(7)}.jpg`;
  const destinationPath = `${getAppMediaDirectory()}/${fileName}`;

  try {
    // Compress the image. 
    // Max width/height of 1080 and 80% quality typically keep JPEGs well under 500KB.
    const response = await ImageResizer.createResizedImage(
      originalUri,
      1080, // maxWidth
      1080, // maxHeight
      'JPEG', // compressFormat
      80, // quality
      0, // rotation
      undefined, // outputPath (let resizer use its cache dir first)
      false, // keepMeta
      { mode: 'contain', onlyScaleDown: true }
    );

    // Move the compressed file from the resizer's cache to our designated app folder
    await RNFS.moveFile(response.uri, destinationPath);

    return `file://${destinationPath}`;
  } catch (error) {
    console.error('Error compressing and saving image:', error);
    throw new Error('Failed to compress and save image to local file system.');
  }
};

/**
 * Retrieves the local image file URI.
 * 
 * @param fileName The name of the file
 * @returns The absolute local URI
 */
export const getLocalImageUri = (fileName: string): string => {
  return `file://${getAppMediaDirectory()}/${fileName}`;
};

/**
 * Deletes a file from the local app folder.
 * 
 * @param fileUri The URI of the file to delete
 */
export const deleteLocalImage = async (fileUri: string): Promise<void> => {
  try {
    const exists = await RNFS.exists(fileUri);
    if (exists) {
      await RNFS.unlink(fileUri);
    }
  } catch (error) {
    console.error('Error deleting local image:', error);
    throw new Error('Failed to delete image from local file system.');
  }
};
