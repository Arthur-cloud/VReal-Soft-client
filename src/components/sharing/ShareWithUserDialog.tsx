import { useState } from "react";
import { usePermissions, useToast } from "../../hooks";
import { isValidEmail } from "../../utils/helpers";
import { PERMISSION_LABELS } from "../../config/constants";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

type ShareWithUserDialogProps = {
  resourceId: string;
  resourceType: "file" | "folder";
  resourceName: string;
  isOpen: boolean;
  onClose: () => void;
};

type PermissionLevel = "view" | "edit" | "delete" | "share" | "manage";

export function ShareWithUserDialog({
  resourceId,
  resourceType,
  resourceName,
  isOpen,
  onClose,
}: ShareWithUserDialogProps) {
  const { shareWithUser } = usePermissions();
  const { showToast } = useToast();
  const [email, setEmail] = useState("");
  const [permission, setPermission] = useState<PermissionLevel>("view");
  const [isSharing, setIsSharing] = useState(false);

  const handleShare = async () => {
    if (!email.trim()) {
      showToast("Please enter an email address", "error");
      return;
    }

    if (!isValidEmail(email)) {
      showToast("Please enter a valid email address", "error");
      return;
    }

    setIsSharing(true);
    try {
      await shareWithUser(resourceId, resourceType, email, permission);
      showToast(`Successfully shared with ${email}`, "success");
      setEmail("");
      setPermission("view");
      onClose();
    } catch (error) {
      showToast("Failed to share resource", "error");
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Share "{resourceName}"</DialogTitle>
          <DialogDescription>
            Grant access to another user by entering their email address
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@example.com"
            />
          </div>

          <div>
            <Label htmlFor="permission">Permission Level</Label>
            <Select
              value={permission}
              onValueChange={(value) => setPermission(value as PermissionLevel)}
            >
              <SelectTrigger id="permission">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(PERMISSION_LABELS).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm">
            <div className="font-medium mb-1">
              {PERMISSION_LABELS[permission]}
            </div>
            <div className="text-gray-600">
              {permission === "view" && "Can view and download"}
              {permission === "edit" && "Can view, download, and edit"}
              {permission === "delete" &&
                "Can view, download, edit, and delete"}
              {permission === "share" &&
                "Can view, download, edit, delete, and share with others"}
              {permission === "manage" &&
                "Full access including permission management"}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button onClick={onClose} variant="outline">
            Cancel
          </Button>
          <Button onClick={handleShare} disabled={isSharing}>
            {isSharing ? "Sharing..." : "Share"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
