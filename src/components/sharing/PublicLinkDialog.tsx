import { useState } from 'react';
import { Link, Copy, ExternalLink } from 'lucide-react';
import { usePermissions } from '../../hooks';
import { copyToClipboard } from '../../utils/helpers';
import { useToast } from '../../hooks';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { Button } from '../ui/button';

type PublicLinkDialogProps = {
  resourceId: string;
  resourceType: 'file' | 'folder';
  resourceName: string;
  isOpen: boolean;
  onClose: () => void;
}

export function PublicLinkDialog({
  resourceId,
  resourceType,
  resourceName,
  isOpen,
  onClose,
}: PublicLinkDialogProps) {
  const { createPublicLink } = usePermissions();
  const { showToast } = useToast();
  const [publicLink, setPublicLink] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateLink = async () => {
    setIsGenerating(true);
    try {
      const result = await createPublicLink(resourceId, resourceType);
      if (result) {
        setPublicLink(result.url);
        showToast('Public link generated successfully', 'success');
      }
    } catch (error) {
      showToast('Failed to generate public link', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyLink = async () => {
    if (publicLink) {
      await copyToClipboard(publicLink);
      showToast('Link copied to clipboard', 'success');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Share "{resourceName}"</DialogTitle>
          <DialogDescription>
            Create a public link that anyone can use to access this {resourceType}.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {!publicLink ? (
            <Button
              onClick={handleGenerateLink}
              disabled={isGenerating}
              className="w-full"
            >
              <Link className="h-4 w-4" />
              {isGenerating ? 'Generating...' : 'Generate Public Link'}
            </Button>
          ) : (
            <div className="space-y-3">
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div className="text-xs text-gray-500 mb-1">Public Link:</div>
                <div className="text-sm font-mono break-all">{publicLink}</div>
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={handleCopyLink}
                  className="flex-1"
                >
                  <Copy className="h-4 w-4" />
                  Copy Link
                </Button>
                <Button
                  onClick={() => window.open(publicLink, '_blank')}
                  variant="outline"
                  className="flex-1"
                >
                  <ExternalLink className="h-4 w-4" />
                  Open Link
                </Button>
              </div>

              <div className="text-xs text-gray-500 bg-yellow-50 border border-yellow-200 rounded p-3">
                <strong>Warning:</strong> Anyone with this link can access this {resourceType}. Be
                careful who you share it with.
              </div>
            </div>
          )}

          <Button
            onClick={onClose}
            variant="outline"
            className="w-full"
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
