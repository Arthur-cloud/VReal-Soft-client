/**
 * Custom hook for folder operations
 */

import { useCallback } from "react";
import {
  useFoldersControllerFindAllQuery,
  useFoldersControllerFindOneQuery,
  useFoldersControllerCreateMutation,
  useFoldersControllerUpdateMutation,
  useFoldersControllerRemoveMutation,
  useFoldersControllerCloneMutation,
} from "../store/api/generatedApi";
import { useToast } from "./useToast";

export function useFolders(parentId?: string) {
  const { showToast } = useToast();

  // Query for fetching folders
  const {
    data: folders,
    isLoading,
    error,
    refetch,
  } = useFoldersControllerFindAllQuery({ parentId });

  // Mutations
  const [createFolder] = useFoldersControllerCreateMutation();
  const [updateFolder] = useFoldersControllerUpdateMutation();
  const [deleteFolder] = useFoldersControllerRemoveMutation();
  const [cloneFolder] = useFoldersControllerCloneMutation();

  // Create new folder
  const createNewFolder = useCallback(
    async (
      name: string,
      options?: { parentId?: string; isPublic?: boolean }
    ) => {
      try {
        const result = await createFolder({
          createFolderDto: {
            name,
            parentId: options?.parentId || parentId,
            isPublic: options?.isPublic,
          },
        }).unwrap();
        showToast("Folder created successfully", "success");
        return result;
      } catch (error) {
        showToast("Failed to create folder", "error");
        return null;
      }
    },
    [createFolder, parentId, showToast]
  );

  // Rename folder
  const renameFolder = useCallback(
    async (folderId: string, newName: string) => {
      try {
        await updateFolder({
          id: folderId,
          updateFolderDto: { name: newName },
        }).unwrap();
        showToast("Folder renamed successfully", "success");
        return true;
      } catch (error) {
        showToast("Failed to rename folder", "error");
        return false;
      }
    },
    [updateFolder, showToast]
  );

  // Move folder to different parent
  const moveFolder = useCallback(
    async (folderId: string, targetParentId?: string) => {
      try {
        await updateFolder({
          id: folderId,
          updateFolderDto: { parentId: targetParentId },
        }).unwrap();
        showToast("Folder moved successfully", "success");
        return true;
      } catch (error) {
        showToast("Failed to move folder", "error");
        return false;
      }
    },
    [updateFolder, showToast]
  );

  // Delete folder
  const removeFolder = useCallback(
    async (folderId: string) => {
      try {
        await deleteFolder({ id: folderId }).unwrap();
        showToast("Folder deleted successfully", "success");
        return true;
      } catch (error) {
        showToast("Failed to delete folder", "error");
        return false;
      }
    },
    [deleteFolder, showToast]
  );

  // Clone folder
  const duplicateFolder = useCallback(
    async (folderId: string) => {
      try {
        const result = await cloneFolder({ id: folderId }).unwrap();
        showToast("Folder cloned successfully", "success");
        return result;
      } catch (error) {
        showToast("Failed to clone folder", "error");
        return null;
      }
    },
    [cloneFolder, showToast]
  );

  return {
    folders: folders || [],
    isLoading,
    error,
    createNewFolder,
    renameFolder,
    moveFolder,
    removeFolder,
    duplicateFolder,
    refetch,
  };
}

/**
 * Hook for fetching a single folder with its contents
 */
export function useFolder(folderId?: string) {
  const {
    data: folder,
    isLoading,
    error,
    refetch,
  } = useFoldersControllerFindOneQuery({ id: folderId! }, { skip: !folderId });

  return {
    folder,
    isLoading,
    error,
    refetch,
  };
}
