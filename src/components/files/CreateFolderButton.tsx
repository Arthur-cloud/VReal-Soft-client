import { useState } from "react";
import { FolderPlus } from "lucide-react";
import { useFolders } from "../../hooks";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";

type CreateFolderButtonProps = {
  currentFolderId?: string;
};

export function CreateFolderButton({
  currentFolderId,
}: CreateFolderButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [folderName, setFolderName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { createNewFolder } = useFolders(currentFolderId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!folderName.trim()) return;

    setIsLoading(true);
    const result = await createNewFolder(folderName, {
      parentId: currentFolderId,
    });
    if (result) {
      setFolderName("");
      setIsOpen(false);
    }
    setIsLoading(false);
  };

  return (
    <>
      <Button onClick={() => setIsOpen(true)} variant="outline">
        <FolderPlus className="h-4 w-4" />
        New Folder
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Folder</DialogTitle>
            <DialogDescription>
              Enter a name for the new folder
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="folderName">Folder Name</Label>
                <Input
                  id="folderName"
                  value={folderName}
                  onChange={(e) => setFolderName(e.target.value)}
                  placeholder="My Folder"
                  autoFocus
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsOpen(false);
                  setFolderName("");
                }}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isLoading || !folderName.trim()}>
                {isLoading ? "Creating..." : "Create"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
