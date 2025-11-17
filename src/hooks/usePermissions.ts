/**
 * Custom hook for permission operations
 */

import { useCallback } from "react";
import {
  usePermissionsControllerGetMyPermissionsQuery,
  usePermissionsControllerGetResourcePermissionsQuery,
  usePermissionsControllerShareResourceMutation,
  usePermissionsControllerUpdatePermissionMutation,
  usePermissionsControllerRevokePermissionMutation,
  usePermissionsControllerGeneratePublicLinkMutation,
  usePermissionsControllerGetByPublicLinkQuery,
} from "../store/api/generatedApi";
import { useToast } from "./useToast";

type PermissionLevel = "view" | "edit" | "delete" | "share" | "manage";
type ResourceType = "file" | "folder";

export function usePermissions() {
  const { showToast } = useToast();

  // Query for user's permissions
  const {
    data: myPermissions,
    isLoading: isLoadingMyPermissions,
    refetch: refetchMyPermissions,
  } = usePermissionsControllerGetMyPermissionsQuery();

  // Mutations
  const [shareResource] = usePermissionsControllerShareResourceMutation();
  const [updatePermission] = usePermissionsControllerUpdatePermissionMutation();
  const [revokePermission] = usePermissionsControllerRevokePermissionMutation();
  const [generatePublicLink] =
    usePermissionsControllerGeneratePublicLinkMutation();

  // Share resource with user
  const shareWithUser = useCallback(
    async (
      resourceId: string,
      resourceType: "file" | "folder",
      email: string,
      permission: PermissionLevel
    ) => {
      try {
        const result = await shareResource({
          shareResourceDto: {
            [resourceType === "file" ? "fileId" : "folderId"]: resourceId,
            email,
            permission,
          },
        }).unwrap();
        showToast(`Shared with ${email}`, "success");
        return result;
      } catch (error) {
        showToast("Failed to share resource", "error");
        return null;
      }
    },
    [shareResource, showToast]
  );

  // Update existing permission
  const changePermission = useCallback(
    async (permissionId: string, newPermission: PermissionLevel) => {
      try {
        await updatePermission({
          id: permissionId,
          updatePermissionDto: { permission: newPermission },
        }).unwrap();
        showToast("Permission updated", "success");
        return true;
      } catch (error) {
        showToast("Failed to update permission", "error");
        return false;
      }
    },
    [updatePermission, showToast]
  );

  // Revoke permission
  const removePermission = useCallback(
    async (permissionId: string) => {
      try {
        await revokePermission({ id: permissionId }).unwrap();
        showToast("Permission revoked", "success");
        return true;
      } catch (error) {
        showToast("Failed to revoke permission", "error");
        return false;
      }
    },
    [revokePermission, showToast]
  );

  // Generate public link
  const createPublicLink = useCallback(
    async (resourceId: string, resourceType: ResourceType) => {
      try {
        const result = await generatePublicLink({
          resourceId,
          type: resourceType,
        }).unwrap();
        showToast("Public link generated", "success");
        return result;
      } catch (error) {
        showToast("Failed to generate public link", "error");
        return null;
      }
    },
    [generatePublicLink, showToast]
  );

  return {
    myPermissions: myPermissions || [],
    isLoadingMyPermissions,
    shareWithUser,
    changePermission,
    removePermission,
    createPublicLink,
    refetchMyPermissions,
  };
}

/**
 * Hook for managing permissions of a specific resource
 */
export function useResourcePermissions(
  resourceId: string,
  resourceType: ResourceType
) {
  const {
    data: permissions,
    isLoading,
    error,
    refetch,
  } = usePermissionsControllerGetResourcePermissionsQuery({
    resourceId,
    type: resourceType,
  });

  return {
    permissions: permissions || [],
    isLoading,
    error,
    refetch,
  };
}

/**
 * Hook for accessing resource via public link
 */
export function usePublicResource(
  publicLink: string,
  resourceType: ResourceType
) {
  const {
    data: resource,
    isLoading,
    error,
  } = usePermissionsControllerGetByPublicLinkQuery({
    publicLink,
    type: resourceType,
  });

  return {
    resource,
    isLoading,
    error,
  };
}
