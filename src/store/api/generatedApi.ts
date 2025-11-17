import { emptySplitApi as api } from "./emptyApi";
export const addTagTypes = [
  "auth",
  "users",
  "files",
  "folders",
  "permissions",
] as const;
const injectedRtkApi = api
  .enhanceEndpoints({
    addTagTypes,
  })
  .injectEndpoints({
    endpoints: (build) => ({
      authControllerRegister: build.mutation<
        AuthControllerRegisterApiResponse,
        AuthControllerRegisterApiArg
      >({
        query: (queryArg) => ({
          url: `/auth/register`,
          method: "POST",
          body: queryArg.registerDto,
        }),
        invalidatesTags: ["auth"],
      }),
      authControllerLogin: build.mutation<
        AuthControllerLoginApiResponse,
        AuthControllerLoginApiArg
      >({
        query: (queryArg) => ({
          url: `/auth/login`,
          method: "POST",
          body: queryArg.loginDto,
        }),
        invalidatesTags: ["auth"],
      }),
      authControllerRefreshTokens: build.mutation<
        AuthControllerRefreshTokensApiResponse,
        AuthControllerRefreshTokensApiArg
      >({
        query: () => ({ url: `/auth/refresh`, method: "POST" }),
        invalidatesTags: ["auth"],
      }),
      authControllerLogout: build.mutation<
        AuthControllerLogoutApiResponse,
        AuthControllerLogoutApiArg
      >({
        query: () => ({ url: `/auth/logout`, method: "POST" }),
        invalidatesTags: ["auth"],
      }),
      usersControllerGetProfile: build.query<
        UsersControllerGetProfileApiResponse,
        UsersControllerGetProfileApiArg
      >({
        query: () => ({ url: `/users/me` }),
        providesTags: ["users"],
      }),
      usersControllerFindAll: build.query<
        UsersControllerFindAllApiResponse,
        UsersControllerFindAllApiArg
      >({
        query: () => ({ url: `/users` }),
        providesTags: ["users"],
      }),
      filesControllerUploadFile: build.mutation<
        FilesControllerUploadFileApiResponse,
        FilesControllerUploadFileApiArg
      >({
        query: (queryArg) => ({
          url: `/files/upload`,
          method: "POST",
          body: queryArg.body,
        }),
        invalidatesTags: ["files"],
      }),
      filesControllerFindAll: build.query<
        FilesControllerFindAllApiResponse,
        FilesControllerFindAllApiArg
      >({
        query: (queryArg) => ({
          url: `/files`,
          params: {
            folderId: queryArg.folderId,
          },
        }),
        providesTags: ["files"],
      }),
      filesControllerSearch: build.query<
        FilesControllerSearchApiResponse,
        FilesControllerSearchApiArg
      >({
        query: (queryArg) => ({
          url: `/files/search`,
          params: {
            q: queryArg.q,
          },
        }),
        providesTags: ["files"],
      }),
      filesControllerFindOne: build.query<
        FilesControllerFindOneApiResponse,
        FilesControllerFindOneApiArg
      >({
        query: (queryArg) => ({ url: `/files/${queryArg.id}` }),
        providesTags: ["files"],
      }),
      filesControllerUpdate: build.mutation<
        FilesControllerUpdateApiResponse,
        FilesControllerUpdateApiArg
      >({
        query: (queryArg) => ({
          url: `/files/${queryArg.id}`,
          method: "PATCH",
          body: queryArg.updateFileDto,
        }),
        invalidatesTags: ["files"],
      }),
      filesControllerRemove: build.mutation<
        FilesControllerRemoveApiResponse,
        FilesControllerRemoveApiArg
      >({
        query: (queryArg) => ({
          url: `/files/${queryArg.id}`,
          method: "DELETE",
        }),
        invalidatesTags: ["files"],
      }),
      filesControllerDownloadFile: build.query<
        FilesControllerDownloadFileApiResponse,
        FilesControllerDownloadFileApiArg
      >({
        query: (queryArg) => ({ url: `/files/${queryArg.id}/download` }),
        providesTags: ["files"],
      }),
      filesControllerClone: build.mutation<
        FilesControllerCloneApiResponse,
        FilesControllerCloneApiArg
      >({
        query: (queryArg) => ({
          url: `/files/${queryArg.id}/clone`,
          method: "POST",
        }),
        invalidatesTags: ["files"],
      }),
      foldersControllerCreate: build.mutation<
        FoldersControllerCreateApiResponse,
        FoldersControllerCreateApiArg
      >({
        query: (queryArg) => ({
          url: `/folders`,
          method: "POST",
          body: queryArg.createFolderDto,
        }),
        invalidatesTags: ["folders"],
      }),
      foldersControllerFindAll: build.query<
        FoldersControllerFindAllApiResponse,
        FoldersControllerFindAllApiArg
      >({
        query: (queryArg) => ({
          url: `/folders`,
          params: {
            parentId: queryArg.parentId,
          },
        }),
        providesTags: ["folders"],
      }),
      foldersControllerSearch: build.query<
        FoldersControllerSearchApiResponse,
        FoldersControllerSearchApiArg
      >({
        query: (queryArg) => ({
          url: `/folders/search`,
          params: {
            q: queryArg.q,
          },
        }),
        providesTags: ["folders"],
      }),
      foldersControllerFindOne: build.query<
        FoldersControllerFindOneApiResponse,
        FoldersControllerFindOneApiArg
      >({
        query: (queryArg) => ({ url: `/folders/${queryArg.id}` }),
        providesTags: ["folders"],
      }),
      foldersControllerUpdate: build.mutation<
        FoldersControllerUpdateApiResponse,
        FoldersControllerUpdateApiArg
      >({
        query: (queryArg) => ({
          url: `/folders/${queryArg.id}`,
          method: "PATCH",
          body: queryArg.updateFolderDto,
        }),
        invalidatesTags: ["folders"],
      }),
      foldersControllerRemove: build.mutation<
        FoldersControllerRemoveApiResponse,
        FoldersControllerRemoveApiArg
      >({
        query: (queryArg) => ({
          url: `/folders/${queryArg.id}`,
          method: "DELETE",
        }),
        invalidatesTags: ["folders"],
      }),
      foldersControllerClone: build.mutation<
        FoldersControllerCloneApiResponse,
        FoldersControllerCloneApiArg
      >({
        query: (queryArg) => ({
          url: `/folders/${queryArg.id}/clone`,
          method: "POST",
        }),
        invalidatesTags: ["folders"],
      }),
      permissionsControllerShareResource: build.mutation<
        PermissionsControllerShareResourceApiResponse,
        PermissionsControllerShareResourceApiArg
      >({
        query: (queryArg) => ({
          url: `/permissions/share`,
          method: "POST",
          body: queryArg.shareResourceDto,
        }),
        invalidatesTags: ["permissions"],
      }),
      permissionsControllerGetMyPermissions: build.query<
        PermissionsControllerGetMyPermissionsApiResponse,
        PermissionsControllerGetMyPermissionsApiArg
      >({
        query: () => ({ url: `/permissions/my-permissions` }),
        providesTags: ["permissions"],
      }),
      permissionsControllerGetResourcePermissions: build.query<
        PermissionsControllerGetResourcePermissionsApiResponse,
        PermissionsControllerGetResourcePermissionsApiArg
      >({
        query: (queryArg) => ({
          url: `/permissions/resource/${queryArg.resourceId}`,
          params: {
            type: queryArg["type"],
          },
        }),
        providesTags: ["permissions"],
      }),
      permissionsControllerGeneratePublicLink: build.mutation<
        PermissionsControllerGeneratePublicLinkApiResponse,
        PermissionsControllerGeneratePublicLinkApiArg
      >({
        query: (queryArg) => ({
          url: `/permissions/public-link/${queryArg.resourceId}`,
          method: "POST",
          params: {
            type: queryArg["type"],
          },
        }),
        invalidatesTags: ["permissions"],
      }),
      permissionsControllerGetByPublicLink: build.query<
        PermissionsControllerGetByPublicLinkApiResponse,
        PermissionsControllerGetByPublicLinkApiArg
      >({
        query: (queryArg) => ({
          url: `/permissions/public/${queryArg.publicLink}`,
          params: {
            type: queryArg["type"],
          },
        }),
        providesTags: ["permissions"],
      }),
      permissionsControllerUpdatePermission: build.mutation<
        PermissionsControllerUpdatePermissionApiResponse,
        PermissionsControllerUpdatePermissionApiArg
      >({
        query: (queryArg) => ({
          url: `/permissions/${queryArg.id}`,
          method: "PATCH",
          body: queryArg.updatePermissionDto,
        }),
        invalidatesTags: ["permissions"],
      }),
      permissionsControllerRevokePermission: build.mutation<
        PermissionsControllerRevokePermissionApiResponse,
        PermissionsControllerRevokePermissionApiArg
      >({
        query: (queryArg) => ({
          url: `/permissions/${queryArg.id}`,
          method: "DELETE",
        }),
        invalidatesTags: ["permissions"],
      }),
    }),
    overrideExisting: false,
  });
export { injectedRtkApi as api };
export type AuthControllerRegisterApiResponse =
  /** status 201 User successfully registered */ any;
export type AuthControllerRegisterApiArg = {
  registerDto: RegisterDto;
};
export type AuthControllerLoginApiResponse =
  /** status 200 User successfully logged in */ any;
export type AuthControllerLoginApiArg = {
  loginDto: LoginDto;
};
export type AuthControllerRefreshTokensApiResponse =
  /** status 200 Tokens refreshed successfully */ any;
export type AuthControllerRefreshTokensApiArg = void;
export type AuthControllerLogoutApiResponse = unknown;
export type AuthControllerLogoutApiArg = void;
export type UsersControllerGetProfileApiResponse =
  /** status 200 User profile retrieved successfully */ any;
export type UsersControllerGetProfileApiArg = void;
export type UsersControllerFindAllApiResponse =
  /** status 200 List of all users */ any;
export type UsersControllerFindAllApiArg = void;
export type FilesControllerUploadFileApiResponse =
  /** status 201 File uploaded successfully */ any;
export type FilesControllerUploadFileApiArg = {
  body: {
    /** File to upload */
    file: Blob;
    /** Optional parent folder ID */
    folderId?: string;
    /** Whether the file should be public */
    isPublic?: boolean;
  };
};
export type FilesControllerFindAllApiResponse =
  /** status 200 List of files */ any;
export type FilesControllerFindAllApiArg = {
  /** Filter files by folder ID */
  folderId?: string;
};
export type FilesControllerSearchApiResponse =
  /** status 200 Search results */ any;
export type FilesControllerSearchApiArg = {
  /** Search query */
  q: string;
};
export type FilesControllerFindOneApiResponse =
  /** status 200 File details */ any;
export type FilesControllerFindOneApiArg = {
  /** File ID */
  id: string;
};
export type FilesControllerUpdateApiResponse =
  /** status 200 File updated successfully */ any;
export type FilesControllerUpdateApiArg = {
  /** File ID */
  id: string;
  updateFileDto: UpdateFileDto;
};
export type FilesControllerRemoveApiResponse = unknown;
export type FilesControllerRemoveApiArg = {
  /** File ID */
  id: string;
};
export type FilesControllerDownloadFileApiResponse = unknown;
export type FilesControllerDownloadFileApiArg = {
  /** File ID */
  id: string;
};
export type FilesControllerCloneApiResponse =
  /** status 201 File cloned successfully */ any;
export type FilesControllerCloneApiArg = {
  /** File ID to clone */
  id: string;
};
export type FoldersControllerCreateApiResponse =
  /** status 201 Folder created successfully */ any;
export type FoldersControllerCreateApiArg = {
  createFolderDto: CreateFolderDto;
};
export type FoldersControllerFindAllApiResponse =
  /** status 200 List of folders */ any;
export type FoldersControllerFindAllApiArg = {
  /** Filter folders by parent folder ID */
  parentId?: string;
};
export type FoldersControllerSearchApiResponse =
  /** status 200 Search results */ any;
export type FoldersControllerSearchApiArg = {
  /** Search query */
  q: string;
};
export type FoldersControllerFindOneApiResponse =
  /** status 200 Folder details with children and files */ any;
export type FoldersControllerFindOneApiArg = {
  /** Folder ID */
  id: string;
};
export type FoldersControllerUpdateApiResponse =
  /** status 200 Folder updated successfully */ any;
export type FoldersControllerUpdateApiArg = {
  /** Folder ID */
  id: string;
  updateFolderDto: UpdateFolderDto;
};
export type FoldersControllerRemoveApiResponse = unknown;
export type FoldersControllerRemoveApiArg = {
  /** Folder ID */
  id: string;
};
export type FoldersControllerCloneApiResponse =
  /** status 201 Folder cloned successfully */ any;
export type FoldersControllerCloneApiArg = {
  /** Folder ID to clone */
  id: string;
};
export type PermissionsControllerShareResourceApiResponse =
  /** status 201 Resource shared successfully */ any;
export type PermissionsControllerShareResourceApiArg = {
  shareResourceDto: ShareResourceDto;
};
export type PermissionsControllerGetMyPermissionsApiResponse =
  /** status 200 List of permissions */ any;
export type PermissionsControllerGetMyPermissionsApiArg = void;
export type PermissionsControllerGetResourcePermissionsApiResponse =
  /** status 200 List of permissions for the resource */ any;
export type PermissionsControllerGetResourcePermissionsApiArg = {
  /** File or folder ID */
  resourceId: string;
  /** Resource type */
  type: "file" | "folder";
};
export type PermissionsControllerGeneratePublicLinkApiResponse =
  /** status 201 Public link generated successfully */ any;
export type PermissionsControllerGeneratePublicLinkApiArg = {
  /** File or folder ID */
  resourceId: string;
  /** Resource type */
  type: "file" | "folder";
};
export type PermissionsControllerGetByPublicLinkApiResponse =
  /** status 200 Resource data */ any;
export type PermissionsControllerGetByPublicLinkApiArg = {
  /** Public link token */
  publicLink: string;
  /** Resource type */
  type: "file" | "folder";
};
export type PermissionsControllerUpdatePermissionApiResponse =
  /** status 200 Permission updated successfully */ any;
export type PermissionsControllerUpdatePermissionApiArg = {
  /** Permission ID */
  id: string;
  updatePermissionDto: UpdatePermissionDto;
};
export type PermissionsControllerRevokePermissionApiResponse = unknown;
export type PermissionsControllerRevokePermissionApiArg = {
  /** Permission ID */
  id: string;
};
export type RegisterDto = {
  /** User email address */
  email: string;
  /** User password (minimum 6 characters) */
  password: string;
};
export type LoginDto = {
  /** User email address */
  email: string;
  /** User password */
  password: string;
};
export type UpdateFileDto = {
  /** New file name */
  name?: string;
  /** New parent folder ID */
  folderId?: string;
  /** Update public accessibility */
  isPublic?: boolean;
};
export type CreateFolderDto = {
  /** Folder name */
  name: string;
  /** ID of the parent folder (optional) */
  parentId?: string;
  /** Whether the folder should be publicly accessible */
  isPublic?: boolean;
};
export type UpdateFolderDto = {
  /** New folder name */
  name?: string;
  /** New parent folder ID */
  parentId?: string;
  /** Update public accessibility */
  isPublic?: boolean;
};
export type ShareResourceDto = {
  /** ID of the file to share (either fileId or folderId required) */
  fileId?: string;
  /** ID of the folder to share (either fileId or folderId required) */
  folderId?: string;
  /** Email address of the user to share with */
  email: string;
  /** Permission level to grant */
  permission: "view" | "edit" | "delete" | "share" | "manage";
};
export type UpdatePermissionDto = {
  /** New permission level */
  permission: "view" | "edit" | "delete" | "share" | "manage";
};
export const {
  useAuthControllerRegisterMutation,
  useAuthControllerLoginMutation,
  useAuthControllerRefreshTokensMutation,
  useAuthControllerLogoutMutation,
  useUsersControllerGetProfileQuery,
  useUsersControllerFindAllQuery,
  useFilesControllerUploadFileMutation,
  useFilesControllerFindAllQuery,
  useFilesControllerSearchQuery,
  useFilesControllerFindOneQuery,
  useFilesControllerUpdateMutation,
  useFilesControllerRemoveMutation,
  useFilesControllerDownloadFileQuery,
  useFilesControllerCloneMutation,
  useFoldersControllerCreateMutation,
  useFoldersControllerFindAllQuery,
  useFoldersControllerSearchQuery,
  useFoldersControllerFindOneQuery,
  useFoldersControllerUpdateMutation,
  useFoldersControllerRemoveMutation,
  useFoldersControllerCloneMutation,
  usePermissionsControllerShareResourceMutation,
  usePermissionsControllerGetMyPermissionsQuery,
  usePermissionsControllerGetResourcePermissionsQuery,
  usePermissionsControllerGeneratePublicLinkMutation,
  usePermissionsControllerGetByPublicLinkQuery,
  usePermissionsControllerUpdatePermissionMutation,
  usePermissionsControllerRevokePermissionMutation,
} = injectedRtkApi;
