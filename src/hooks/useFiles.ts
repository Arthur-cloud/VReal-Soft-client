/**
 * Custom hook for file operations
 */

import { useState, useCallback } from "react";
import {
  useFilesControllerFindAllQuery,
  useFilesControllerUpdateMutation,
  useFilesControllerRemoveMutation,
  useFilesControllerCloneMutation,
} from "../store/api/generatedApi";
import { uploadFileWithProgress, validateFile } from "../utils/api";
import { useAppSelector } from "../store/hooks";
import { useToast } from "./useToast";

export function useFiles(folderId?: string) {
  const [uploadProgress, setUploadProgress] = useState<Record<string, number>>(
    {}
  );
  const accessToken = useAppSelector((state) => state.auth.accessToken);
  const { showToast } = useToast();

  // Query for fetching files
  const {
    data: files,
    isLoading,
    error,
    refetch,
  } = useFilesControllerFindAllQuery({ folderId });

  // Mutations
  const [updateFile] = useFilesControllerUpdateMutation();
  const [deleteFile] = useFilesControllerRemoveMutation();
  const [cloneFile] = useFilesControllerCloneMutation();

  // Upload file with progress tracking
  const uploadFile = useCallback(
    async (file: File, options?: { folderId?: string; isPublic?: boolean }) => {
      // Validate file
      const validation = validateFile(file);
      if (!validation.valid) {
        showToast(validation.error || "Invalid file", "error");
        return null;
      }

      const fileId = `${file.name}-${Date.now()}`;
      setUploadProgress((prev) => ({ ...prev, [fileId]: 0 }));

      try {
        const result = await uploadFileWithProgress(file, {
          ...options,
          folderId: options?.folderId || folderId,
          accessToken: accessToken || undefined,
          onProgress: (progress) => {
            setUploadProgress((prev) => ({ ...prev, [fileId]: progress }));
          },
        });

        showToast("File uploaded successfully", "success");
        refetch();

        // Clean up progress
        setUploadProgress((prev) => {
          const newProgress = { ...prev };
          delete newProgress[fileId];
          return newProgress;
        });

        return result;
      } catch (error) {
        showToast("Failed to upload file", "error");
        setUploadProgress((prev) => {
          const newProgress = { ...prev };
          delete newProgress[fileId];
          return newProgress;
        });
        throw error;
      }
    },
    [folderId, accessToken, showToast, refetch]
  );

  // Rename file
  const renameFile = useCallback(
    async (fileId: string, newName: string) => {
      try {
        await updateFile({
          id: fileId,
          updateFileDto: { name: newName },
        }).unwrap();
        showToast("File renamed successfully", "success");
        return true;
      } catch (error) {
        showToast("Failed to rename file", "error");
        return false;
      }
    },
    [updateFile, showToast]
  );

  // Move file to different folder
  const moveFile = useCallback(
    async (fileId: string, targetFolderId?: string) => {
      try {
        await updateFile({
          id: fileId,
          updateFileDto: { folderId: targetFolderId },
        }).unwrap();
        showToast("File moved successfully", "success");
        return true;
      } catch (error) {
        showToast("Failed to move file", "error");
        return false;
      }
    },
    [updateFile, showToast]
  );

  // Delete file
  const removeFile = useCallback(
    async (fileId: string) => {
      try {
        await deleteFile({ id: fileId }).unwrap();
        showToast("File deleted successfully", "success");
        return true;
      } catch (error) {
        showToast("Failed to delete file", "error");
        return false;
      }
    },
    [deleteFile, showToast]
  );

  // Clone file
  const duplicateFile = useCallback(
    async (fileId: string) => {
      try {
        const result = await cloneFile({ id: fileId }).unwrap();
        showToast("File cloned successfully", "success");
        return result;
      } catch (error) {
        showToast("Failed to clone file", "error");
        return null;
      }
    },
    [cloneFile, showToast]
  );

  return {
    files: files || [],
    isLoading,
    error,
    uploadProgress,
    uploadFile,
    renameFile,
    moveFile,
    removeFile,
    duplicateFile,
    refetch,
  };
}
