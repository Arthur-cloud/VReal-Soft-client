import { FileText, Pencil, Download } from 'lucide-react';
import { usePermissions } from '../../hooks';
import { downloadFile, formatFileSize } from '../../utils/helpers';
import { useAppSelector } from '../../store/hooks';
import { PERMISSION_LABELS } from '../../config/constants';
import { Button } from '../ui/button';

type SharedFileListProps = {
  onFileClick?: (fileId: string) => void;
}

export function SharedFileList({ onFileClick }: SharedFileListProps) {
  const { myPermissions, isLoadingMyPermissions } = usePermissions();
  const accessToken = useAppSelector((state) => state.auth.accessToken);

  const sharedFiles = myPermissions.filter((p: any) => p.file);

  const handleDownload = async (
    e: React.MouseEvent,
    fileId: string,
    fileName: string
  ) => {
    e.stopPropagation();
    await downloadFile(
      `${import.meta.env.VITE_API_URL}/files/${fileId}/download`,
      fileName,
      accessToken || undefined
    );
  };

  if (isLoadingMyPermissions) {
    return <div className="text-center py-4">Loading shared files...</div>;
  }

  if (sharedFiles.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No files shared with you yet
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {sharedFiles.map((permission: any) => {
        const file = permission.file;
        const canEdit = ['edit', 'delete', 'share', 'manage'].includes(
          permission.permission
        );

        return (
          <div
            key={permission.id}
            onClick={() => onFileClick?.(file.id)}
            className="flex items-center justify-between p-4 bg-white rounded-lg border hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <FileText className="h-8 w-8 text-gray-400" />
              <div className="flex-1 min-w-0">
                <div className="font-medium truncate">{file.name}</div>
                <div className="text-sm text-gray-500 flex items-center gap-2">
                  <span>{formatFileSize(file.size)}</span>
                  <span>•</span>
                  <span className="truncate">
                    by {file.owner?.email || 'Unknown'}
                  </span>
                  <span>•</span>
                  <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded text-xs">
                    {PERMISSION_LABELS[permission.permission]}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {canEdit && (
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    // TODO: Open edit dialog
                  }}
                  variant="ghost"
                  size="sm"
                  title="Edit"
                >
                  <Pencil className="h-4 w-4" />
                </Button>
              )}
              <Button
                onClick={(e) => handleDownload(e, file.id, file.name)}
                size="sm"
              >
                <Download className="h-4 w-4" />
                Download
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
