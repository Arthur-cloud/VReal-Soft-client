import { useNavigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { useFolder } from "../../hooks";
import { Button } from "../ui/button";

type BreadcrumbsProps = {
  folderId?: string;
};

export function Breadcrumbs({ folderId }: BreadcrumbsProps) {
  const navigate = useNavigate();
  const { folder } = useFolder(folderId!);

  const breadcrumbs: Array<{ id: string | null; name: string }> = [
    { id: null, name: "Home" },
  ];

  if (folder && folderId) {
    breadcrumbs.push({ id: folder.id, name: folder.name });
  }

  return (
    <nav className="flex" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2">
        {breadcrumbs.map((crumb, index) => (
          <li key={crumb.id || "home"} className="flex items-center">
            {index > 0 && (
              <ChevronRight className="h-5 w-5 text-gray-400 mx-2" />
            )}
            <Button
              onClick={() =>
                navigate(
                  crumb.id
                    ? `/dashboard/my-files/folder/${crumb.id}`
                    : "/dashboard/my-files"
                )
              }
              variant="link"
              size="sm"
              className={`text-sm font-medium ${
                index === breadcrumbs.length - 1
                  ? "text-gray-900"
                  : "text-blue-600 hover:text-blue-800"
              }`}
            >
              {crumb.name}
            </Button>
          </li>
        ))}
      </ol>
    </nav>
  );
}
