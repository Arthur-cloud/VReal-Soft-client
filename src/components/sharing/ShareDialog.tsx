import { useState } from "react";
import { Trash2 } from "lucide-react";
import { usePermissions, useResourcePermissions } from "../../hooks";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

type PermissionType = "view" | "edit" | "delete" | "share" | "manage";

type ShareDialogProps = {
  resourceId: string;
  resourceType: "file" | "folder";
  onClose: () => void;
};

export function ShareDialog({
  resourceId,
  resourceType,
  onClose,
}: ShareDialogProps) {
  const [email, setEmail] = useState("");
  const [permission, setPermission] = useState<PermissionType>("view");
  const [isSharing, setIsSharing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const { shareWithUser, createPublicLink, removePermission } =
    usePermissions();
  const { permissions, refetch } = useResourcePermissions(
    resourceId,
    resourceType
  );

  const handleShare = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsSharing(true);
    const result = await shareWithUser(
      resourceId,
      resourceType,
      email,
      permission
    );
    if (result) {
      setEmail("");
      refetch();
    }
    setIsSharing(false);
  };

  const handleGenerateLink = async () => {
    setIsGenerating(true);
    const result = await createPublicLink(resourceId, resourceType);
    if (result) {
      alert(`Public link: ${result.url}`);
    }
    setIsGenerating(false);
  };

  const handleRevoke = async (permissionId: string) => {
    const success = await removePermission(permissionId);
    if (success) {
      refetch();
    }
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Share {resourceType}</DialogTitle>
          <DialogDescription>
            Manage access and permissions for this {resourceType}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleShare} className="flex gap-2">
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email address"
            className="flex-1 w-full"
          />
          <div className="flex space-x-2">
            <Select
              value={permission}
              onValueChange={(value) => setPermission(value as PermissionType)}
            >
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="view">View</SelectItem>
                <SelectItem value="edit">Edit</SelectItem>
                <SelectItem value="delete">Delete</SelectItem>
                <SelectItem value="share">Share</SelectItem>
                <SelectItem value="manage">Manage</SelectItem>
              </SelectContent>
            </Select>
            <Button type="submit" disabled={isSharing || !email.trim()}>
              {isSharing ? "Sharing..." : "Share"}
            </Button>
          </div>
        </form>

        <div className="mb-4">
          <Button
            onClick={handleGenerateLink}
            disabled={isGenerating}
            variant="outline"
            className="w-full"
          >
            {isGenerating ? "Generating..." : "Generate Public Link"}
          </Button>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-3">
            People with access
          </h4>
          {permissions.length === 0 ? (
            <p className="text-sm text-gray-500">No one has access yet</p>
          ) : (
            <ul className="space-y-2">
              {permissions.map(
                (perm: {
                  id: string;
                  email?: string;
                  user?: { email: string };
                  permission: string;
                }) => (
                  <li
                    key={perm.id}
                    className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-md"
                  >
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {perm.email || perm.user?.email}
                      </p>
                      <p className="text-xs text-gray-500 capitalize">
                        {perm.permission}
                      </p>
                    </div>
                    <Button
                      onClick={() => handleRevoke(perm.id)}
                      variant="ghost"
                      size="sm"
                    >
                      <Trash2 className="h-4 w-4" />
                      Remove
                    </Button>
                  </li>
                )
              )}
            </ul>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
