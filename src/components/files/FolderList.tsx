import { useState } from "react";
import { Folder, Share2, Copy, Trash2 } from "lucide-react";
import { useFolders } from "../../hooks";
import { ShareDialog } from "../sharing/ShareDialog";
import { Button } from "../ui/button";
import { ConfirmDialog } from "../ui/ConfirmDialog";

interface Folder {
  id: string;
  name: string;
  isPublic: boolean;
  createdAt: string;
}

type FolderListProps = {
  folders: Folder[];
  onFolderClick: (id: string) => void;
  searchQuery?: string;
}

export function FolderList({
  folders,
  onFolderClick,
  searchQuery = "",
}: FolderListProps) {
  const { removeFolder, duplicateFolder } = useFolders();
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [folderToDelete, setFolderToDelete] = useState<string | null>(null);

  const filteredFolders = folders.filter((folder) =>
    folder.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFolderToDelete(id);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (folderToDelete) {
      await removeFolder(folderToDelete);
      setFolderToDelete(null);
    }
  };

  const handleClone = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    await duplicateFolder(id);
  };

  const handleShare = (folderId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedFolderId(folderId);
    setShareDialogOpen(true);
  };

  if (filteredFolders.length === 0) {
    return null;
  }

  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Folders</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {filteredFolders.map((folder) => (
          <div
            key={folder.id}
            onClick={() => onFolderClick(folder.id)}
            className="relative group bg-white p-4 rounded-lg border-2 border-gray-200 hover:border-blue-400 cursor-pointer transition-colors"
          >
            <div className="flex flex-col items-center">
              <Folder className="h-16 w-16 text-blue-500" />
              <p className="mt-2 text-sm font-medium text-gray-900 text-center truncate w-full">
                {folder.name}
              </p>
              {folder.isPublic && (
                <span className="text-xs text-blue-600 mt-1">Public</span>
              )}
            </div>

            <div className="absolute top-2 right-2 hidden group-hover:flex space-x-1">
              <Button
                onClick={(e) => handleShare(folder.id, e)}
                variant="ghost"
                size="sm"
                className="size-9 bg-gray-100 p-0"
                title="Share"
              >
                <Share2 className="size-full" />
              </Button>
              <Button
                onClick={(e) => handleClone(folder.id, e)}
                variant="ghost"
                size="sm"
                className="size-9 bg-gray-100 p-0"
                title="Clone"
              >
                <Copy className="size-full" />
              </Button>
              <Button
                onClick={(e) => handleDelete(folder.id, e)}
                variant="ghost"
                size="sm"
                className="size-9 bg-gray-100 p-0"
                title="Delete"
              >
                <Trash2 className="size-full" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {shareDialogOpen && selectedFolderId && (
        <ShareDialog
          resourceId={selectedFolderId}
          resourceType="folder"
          onClose={() => {
            setShareDialogOpen(false);
            setSelectedFolderId(null);
          }}
        />
      )}

      <ConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={confirmDelete}
        title="Delete Folder"
        description="Are you sure you want to delete this folder and all its contents? This action cannot be undone."
        confirmText="Delete"
        variant="destructive"
      />
    </div>
  );
}
