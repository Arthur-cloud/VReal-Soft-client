import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Download,
  Pencil,
  Trash2,
  Share2,
  Copy,
  FolderOpen,
  FileText,
} from "lucide-react";
import { usePermissions, useFiles, useFolders } from "../../hooks";
import { downloadFile, formatFileSize, formatDate } from "../../utils/helpers";
import { useAppSelector } from "../../store/hooks";
import { PERMISSION_LABELS } from "../../config/constants";
import { Button } from "../../components/ui/button";
import { ShareDialog } from "../../components/sharing/ShareDialog";
import { ConfirmDialog } from "../../components/ui/ConfirmDialog";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";

export function SharedWithMePage() {
  const navigate = useNavigate();
  const { myPermissions, isLoadingMyPermissions } = usePermissions();
  const { removeFile, duplicateFile } = useFiles();
  const { removeFolder, duplicateFolder } = useFolders();
  const accessToken = useAppSelector((state) => state.auth.accessToken);

  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [selectedResource, setSelectedResource] = useState<{
    id: string;
    type: "file" | "folder";
  } | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [resourceToDelete, setResourceToDelete] = useState<{
    id: string;
    type: "file" | "folder";
    name: string;
  } | null>(null);

  if (isLoadingMyPermissions) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">Loading shared items...</div>
      </div>
    );
  }

  const sharedFiles = myPermissions.filter((p: any) => p.file);
  const sharedFolders = myPermissions.filter((p: any) => p.folder);

  // Permission helpers
  const canEdit = (permission: string) =>
    ["edit", "delete", "share", "manage"].includes(permission);
  const canDelete = (permission: string) =>
    ["delete", "share", "manage"].includes(permission);
  const canShare = (permission: string) =>
    ["share", "manage"].includes(permission);

  const handleDownload = async (fileId: string, fileName: string) => {
    await downloadFile(
      `${import.meta.env.VITE_API_URL}/files/${fileId}/download`,
      fileName,
      accessToken || undefined
    );
  };

  const handleCloneFile = async (fileId: string) => {
    await duplicateFile(fileId);
  };

  const handleCloneFolder = async (folderId: string) => {
    await duplicateFolder(folderId);
  };

  const handleShare = (resourceId: string, resourceType: "file" | "folder") => {
    setSelectedResource({ id: resourceId, type: resourceType });
    setShareDialogOpen(true);
  };

  const handleDeleteClick = (
    id: string,
    type: "file" | "folder",
    name: string
  ) => {
    setResourceToDelete({ id, type, name });
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!resourceToDelete) return;

    if (resourceToDelete.type === "file") {
      await removeFile(resourceToDelete.id);
    } else {
      await removeFolder(resourceToDelete.id);
    }
    setResourceToDelete(null);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Shared with Me</h1>
        <p className="text-gray-600">
          Files and folders that others have shared with you
        </p>
      </div>

      {/* Shared Folders */}
      {sharedFolders.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <FolderOpen className="h-6 w-6" />
            Folders ({sharedFolders.length})
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {sharedFolders.map((permission: any) => {
              const folder = permission.folder;
              return (
                <Card
                  key={permission.id}
                  className="hover:shadow-lg transition-shadow"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <FolderOpen className="h-12 w-12 text-blue-500" />
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium">
                        {PERMISSION_LABELS[permission.permission]}
                      </span>
                    </div>
                    <CardTitle className="truncate">{folder.name}</CardTitle>
                    <CardDescription>
                      <div className="space-y-1 text-sm">
                        <div>Shared by {folder.owner?.email || "Unknown"}</div>
                        <div>{formatDate(permission.createdAt)}</div>
                      </div>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        onClick={() =>
                          navigate(`/dashboard/my-files/folder/${folder.id}`)
                        }
                        className="flex-1"
                        size="sm"
                      >
                        <FolderOpen className="h-4 w-4" />
                        Open
                      </Button>

                      <Button
                        onClick={() => handleCloneFolder(folder.id)}
                        variant="outline"
                        size="sm"
                        title="Clone to My Files"
                      >
                        <Copy className="h-4 w-4" />
                      </Button>

                      {canShare(permission.permission) && (
                        <Button
                          onClick={() => handleShare(folder.id, "folder")}
                          variant="outline"
                          size="sm"
                          title="Share"
                        >
                          <Share2 className="h-4 w-4" />
                        </Button>
                      )}

                      {canDelete(permission.permission) && (
                        <Button
                          onClick={() =>
                            handleDeleteClick(folder.id, "folder", folder.name)
                          }
                          variant="outline"
                          size="sm"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Shared Files */}
      {sharedFiles.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <FileText className="h-6 w-6" />
            Files ({sharedFiles.length})
          </h2>
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="divide-y">
              {sharedFiles.map((permission: any) => {
                const file = permission.file;
                return (
                  <div
                    key={permission.id}
                    className="p-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-4">
                      {/* File Info */}
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <FileText className="h-10 w-10 text-gray-400 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="font-medium truncate">
                            {file.name}
                          </div>
                          <div className="text-sm text-gray-500 flex items-center gap-2 flex-wrap">
                            <span>{formatFileSize(file.size)}</span>
                            <span>•</span>
                            <span className="truncate">
                              by {file.owner?.email || "Unknown"}
                            </span>
                            <span>•</span>
                            <span>{formatDate(permission.createdAt)}</span>
                          </div>
                        </div>
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium whitespace-nowrap">
                          {PERMISSION_LABELS[permission.permission]}
                        </span>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2 shrink-0">
                        <Button
                          onClick={() => handleDownload(file.id, file.name)}
                          size="sm"
                          title="Download"
                        >
                          <Download className="h-4 w-4" />
                        </Button>

                        <Button
                          onClick={() => handleCloneFile(file.id)}
                          variant="outline"
                          size="sm"
                          title="Clone to My Files"
                        >
                          <Copy className="h-4 w-4" />
                        </Button>

                        {canEdit(permission.permission) && (
                          <Button
                            onClick={() => {
                              /* TODO: Edit file */
                            }}
                            variant="outline"
                            size="sm"
                            title="Edit"
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                        )}

                        {canShare(permission.permission) && (
                          <Button
                            onClick={() => handleShare(file.id, "file")}
                            variant="outline"
                            size="sm"
                            title="Share"
                          >
                            <Share2 className="h-4 w-4" />
                          </Button>
                        )}

                        {canDelete(permission.permission) && (
                          <Button
                            onClick={() =>
                              handleDeleteClick(file.id, "file", file.name)
                            }
                            variant="outline"
                            size="sm"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4 text-red-600" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {sharedFiles.length === 0 && sharedFolders.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="text-6xl mb-4">📭</div>
            <h3 className="text-xl font-semibold mb-2">No shared items yet</h3>
            <p className="text-gray-600">
              When someone shares a file or folder with you, it will appear
              here.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Share Dialog */}
      {shareDialogOpen && selectedResource && (
        <ShareDialog
          resourceId={selectedResource.id}
          resourceType={selectedResource.type}
          onClose={() => {
            setShareDialogOpen(false);
            setSelectedResource(null);
          }}
        />
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={confirmDelete}
        title={`Delete ${resourceToDelete?.type === "file" ? "File" : "Folder"}`}
        description={
          <>
            Are you sure you want to delete{" "}
            <strong>{resourceToDelete?.name}</strong>?
            {resourceToDelete?.type === "folder" &&
              " This will delete all contents inside the folder."}{" "}
            This action cannot be undone.
          </>
        }
        confirmText="Delete"
        variant="destructive"
      />
    </div>
  );
}
