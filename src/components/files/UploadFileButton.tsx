import { useRef, useState } from 'react';
import { Upload } from 'lucide-react';
import { useFiles } from '../../hooks';
import { Button } from '../ui/button';

type UploadFileButtonProps = {
  currentFolderId?: string;
}

export function UploadFileButton({ currentFolderId }: UploadFileButtonProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { uploadFile } = useFiles(currentFolderId);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsLoading(true);
    await uploadFile(file, { folderId: currentFolderId });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setIsLoading(false);
  };

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        onChange={handleFileSelect}
        className="hidden"
      />
      <Button
        onClick={() => fileInputRef.current?.click()}
        disabled={isLoading}
      >
        <Upload className="h-4 w-4" />
        {isLoading ? 'Uploading...' : 'Upload File'}
      </Button>
    </>
  );
}
