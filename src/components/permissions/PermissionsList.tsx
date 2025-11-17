import { useState } from "react";
import { Check, Pencil, Trash2 } from "lucide-react";
import { useResourcePermissions, usePermissions } from "../../hooks";
import { PERMISSION_LABELS } from "../../config/constants";
import { formatDate } from "../../utils/helpers";
import { Button } from "../ui/button";
import { ConfirmDialog } from "../ui/ConfirmDialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

type PermissionsListProps = {
  resourceId: string;
  resourceType: "file" | "folder";
};

type PermissionLevel = "view" | "edit" | "delete" | "share" | "manage";

export function PermissionsList({
  resourceId,
  resourceType,
}: PermissionsListProps) {
  const { permissions, isLoading, refetch } = useResourcePermissions(
    resourceId,
    resourceType
  );
  const { changePermission, removePermission } = usePermissions();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [revokeDialogOpen, setRevokeDialogOpen] = useState(false);
  const [permissionToRevoke, setPermissionToRevoke] = useState<string | null>(
    null
  );

  const handleUpdatePermission = async (
    permissionId: string,
    newPermission: PermissionLevel
  ) => {
    const success = await changePermission(permissionId, newPermission);
    if (success) {
      setEditingId(null);
      refetch();
    }
  };

  const handleRevokePermission = (permissionId: string) => {
    setPermissionToRevoke(permissionId);
    setRevokeDialogOpen(true);
  };

  const confirmRevoke = async () => {
    if (permissionToRevoke) {
      const success = await removePermission(permissionToRevoke);
      if (success) {
        refetch();
      }
      setPermissionToRevoke(null);
    }
  };

  if (isLoading) {
    return <div className="text-center py-4">Loading permissions...</div>;
  }

  if (!permissions || permissions.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No one has access to this resource yet.
      </div>
    );
  }

  return (
    <>
      <div className="space-y-3">
        {permissions.map((perm: any) => (
          <div
            key={perm.id}
            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200"
          >
            <div className="flex-1">
              <div className="font-medium">
                {perm.user?.email || perm.email || "Unknown User"}
              </div>
              <div className="text-sm text-gray-500">
                Granted on {formatDate(perm.createdAt)}
              </div>
            </div>

            <div className="flex items-center gap-2">
              {editingId === perm.id ? (
                <Select
                  value={perm.permission}
                  onValueChange={(value) =>
                    handleUpdatePermission(perm.id, value as PermissionLevel)
                  }
                >
                  <SelectTrigger className="w-[140px]">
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
              ) : (
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded font-medium text-sm">
                  {PERMISSION_LABELS[perm.permission] || perm.permission}
                </span>
              )}

              <div className="flex gap-1">
                {editingId === perm.id ? (
                  <Button
                    onClick={() => setEditingId(null)}
                    variant="ghost"
                    size="sm"
                    title="Done"
                  >
                    <Check className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button
                    onClick={() => setEditingId(perm.id)}
                    variant="ghost"
                    size="sm"
                    title="Edit permission"
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                )}

                <Button
                  onClick={() => handleRevokePermission(perm.id)}
                  variant="ghost"
                  size="sm"
                  title="Revoke access"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ConfirmDialog
        open={revokeDialogOpen}
        onOpenChange={setRevokeDialogOpen}
        onConfirm={confirmRevoke}
        title="Revoke Permission"
        description="Are you sure you want to revoke this permission? The user will lose access to this resource."
        confirmText="Revoke"
        variant="destructive"
      />
    </>
  );
}
