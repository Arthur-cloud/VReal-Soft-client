import { useState } from "react";
import { FileText, Download, Share2, Copy, Trash2 } from "lucide-react";
import { useFiles } from "../../hooks";
import { ShareDialog } from "../sharing/ShareDialog";
import { Button } from "../ui/button";
import { ConfirmDialog } from "../ui/ConfirmDialog";
import { formatFileSize, downloadFile } from "../../utils/helpers";
import { useAppSelector } from "../../store/hooks";

interface File {
  id: string;
  name: string;
  size: number;
  mimeType: string;
  isPublic: boolean;
  createdAt: string;
}

type FileListProps = {
  files: File[];
  searchQuery?: string;
};

export function FileList({ files, searchQuery = "" }: FileListProps) {
  const { removeFile, duplicateFile } = useFiles();
  const accessToken = useAppSelector((state) => state.auth.accessToken);
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [selectedFileId, setSelectedFileId] = useState<string | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [fileToDelete, setFileToDelete] = useState<string | null>(null);

  const filteredFiles = files.filter((file) =>
    file.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDownload = async (fileId: string, fileName: string) => {
    await downloadFile(
      `${import.meta.env.VITE_API_URL}/files/${fileId}/download`,
      fileName,
      accessToken || undefined
    );
  };

  const handleDelete = (id: string) => {
    setFileToDelete(id);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (fileToDelete) {
      await removeFile(fileToDelete);
      setFileToDelete(null);
    }
  };

  const handleClone = async (id: string) => {
    await duplicateFile(id);
  };

  const handleShare = (fileId: string) => {
    setSelectedFileId(fileId);
    setShareDialogOpen(true);
  };

  if (filteredFiles.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        {searchQuery ? "No files found" : "No files"}
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Files</h2>
      <div className="bg-white shadow overflow-hidden rounded-md">
        <ul className="divide-y divide-gray-200">
          {filteredFiles.map((file) => (
            <li key={file.id} className="px-6 py-4 hover:bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center flex-1 min-w-0">
                  <div className="shrink-0">
                    <FileText className="h-8 w-8 text-gray-400" />
                  </div>
                  <div className="ml-4 flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {file.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {formatFileSize(file.size)} • {file.mimeType}
                      {file.isPublic && (
                        <span className="ml-2 text-blue-600">Public</span>
                      )}
                    </p>
                  </div>
                </div>
                <div className="ml-4 flex items-center space-x-2">
                  <Button
                    onClick={() => handleDownload(file.id, file.name)}
                    variant="ghost"
                    size="sm"
                  >
                    <Download className="h-4 w-4" />
                    Download
                  </Button>
                  <Button
                    onClick={() => handleShare(file.id)}
                    variant="ghost"
                    size="sm"
                  >
                    <Share2 className="h-4 w-4" />
                    Share
                  </Button>
                  <Button
                    onClick={() => handleClone(file.id)}
                    variant="ghost"
                    size="sm"
                  >
                    <Copy className="h-4 w-4" />
                    Clone
                  </Button>
                  <Button
                    onClick={() => handleDelete(file.id)}
                    variant="ghost"
                    size="sm"
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </Button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {shareDialogOpen && selectedFileId && (
        <ShareDialog
          resourceId={selectedFileId}
          resourceType="file"
          onClose={() => {
            setShareDialogOpen(false);
            setSelectedFileId(null);
          }}
        />
      )}

      <ConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={confirmDelete}
        title="Delete File"
        description="Are you sure you want to delete this file? This action cannot be undone."
        confirmText="Delete"
        variant="destructive"
      />
    </div>
  );
}
