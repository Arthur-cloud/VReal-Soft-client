import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useFiles, useFolders, useDebounce } from '../../hooks';
import { FileList } from './FileList';
import { FolderList } from './FolderList';
import { UploadFileButton } from './UploadFileButton';
import { CreateFolderButton } from './CreateFolderButton';
import { Breadcrumbs } from './Breadcrumbs';
import { Input } from '../ui/input';

export function FilesView() {
  const { folderId } = useParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  const { files, isLoading: filesLoading } = useFiles(folderId);
  const { folders, isLoading: foldersLoading } = useFolders(folderId);

  const handleFolderClick = (id: string) => {
    navigate(`/dashboard/my-files/folder/${id}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Breadcrumbs folderId={folderId} />
        <div className="flex space-x-3">
          <CreateFolderButton currentFolderId={folderId} />
          <UploadFileButton currentFolderId={folderId} />
        </div>
      </div>

      <div className="mb-4">
        <Input
          type="text"
          placeholder="Search files and folders..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {(filesLoading || foldersLoading) && (
        <div className="text-center py-8 text-gray-500">Loading...</div>
      )}

      {!filesLoading && !foldersLoading && (
        <div className="space-y-6">
          <FolderList
            folders={folders}
            onFolderClick={handleFolderClick}
            searchQuery={debouncedSearchQuery}
          />
          <FileList files={files} searchQuery={debouncedSearchQuery} />
        </div>
      )}
    </div>
  );
}
