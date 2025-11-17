import { useParams, useSearchParams } from "react-router-dom";
import { usePublicResource } from "../../hooks";
import { downloadFile, formatFileSize, formatDate } from "../../utils/helpers";
import { useAppSelector } from "../../store/hooks";

export function PublicFilePage() {
  const { publicLink } = useParams<{ publicLink: string }>();
  const [searchParams] = useSearchParams();
  const type = (searchParams.get("type") as "file" | "folder") || "file";
  const accessToken = useAppSelector((state) => state.auth.accessToken);

  const { resource, isLoading, error } = usePublicResource(publicLink!, type);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (error || !resource) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-2">
            Resource not found
          </h1>
          <p className="text-gray-600">
            This link is invalid or the resource is no longer public.
          </p>
        </div>
      </div>
    );
  }

  const handleDownload = async () => {
    if (type === "file" && "path" in resource) {
      await downloadFile(
        `${import.meta.env.VITE_API_URL}/files/${resource.id}/download`,
        resource.name,
        accessToken || undefined
      );
    }
  };

  if (type === "file" && "path" in resource) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">📄</div>
            <h1 className="text-3xl font-bold mb-2">{resource.name}</h1>
            <p className="text-gray-500">Shared via public link</p>
          </div>

          <div className="space-y-4 mb-8">
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Size:</span>
              <span className="font-medium">
                {formatFileSize(resource.size)}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Type:</span>
              <span className="font-medium">{resource.mimeType}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Uploaded:</span>
              <span className="font-medium">
                {formatDate(resource.createdAt)}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Owner:</span>
              <span className="font-medium">
                {resource.owner?.email || "Unknown"}
              </span>
            </div>
          </div>

          <button
            onClick={handleDownload}
            className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Download File
          </button>
        </div>
      </div>
    );
  }

  // Folder view
  if (type === "folder" && "children" in resource) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
          <div className="mb-8">
            <div className="text-6xl mb-4">📂</div>
            <h1 className="text-3xl font-bold mb-2">{resource.name}</h1>
            <p className="text-gray-500">Shared folder via public link</p>
          </div>

          {/* Subfolders */}
          {resource.children && resource.children.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4">Folders</h2>
              <div className="space-y-2">
                {resource.children.map((folder: any) => (
                  <div
                    key={folder.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">📁</span>
                      <div>
                        <div className="font-medium">{folder.name}</div>
                        <div className="text-sm text-gray-500">
                          {formatDate(folder.createdAt)}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Files */}
          {resource.files && resource.files.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-4">Files</h2>
              <div className="space-y-2">
                {resource.files.map((file: any) => (
                  <div
                    key={file.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">📄</span>
                      <div>
                        <div className="font-medium">{file.name}</div>
                        <div className="text-sm text-gray-500">
                          {formatFileSize(file.size)} •{" "}
                          {formatDate(file.createdAt)}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() =>
                        downloadFile(
                          `${import.meta.env.VITE_API_URL}/files/${file.id}/download`,
                          file.name,
                          accessToken || undefined
                        )
                      }
                      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                    >
                      Download
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(!resource.children || resource.children.length === 0) &&
            (!resource.files || resource.files.length === 0) && (
              <div className="text-center py-12 text-gray-500">
                This folder is empty
              </div>
            )}
        </div>
      </div>
    );
  }

  return null;
}
