import { createBrowserRouter, Navigate } from "react-router-dom";
import { DashboardLayout } from "../components/layouts/DashboardLayout";
import { LoginPage } from "../pages/auth/LoginPage";
import { RegisterPage } from "../pages/auth/RegisterPage";
import { DashboardPage } from "../pages/dashboard/DashboardPage";
import { SharedWithMePage } from "../pages/dashboard/SharedWithMePage";
import { PublicFilePage } from "../pages/public/PublicFilePage";
import { ProtectedRoute } from "../components/auth/ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/dashboard/my-files" replace />,
  },
  {
    path: "/auth/login",
    element: <LoginPage />,
  },
  {
    path: "/auth/register",
    element: <RegisterPage />,
  },
  {
    path: "/auth",
    element: <Navigate to="/auth/login" replace />,
  },
  {
    path: "/dashboard/my-files",
    element: (
      <ProtectedRoute>
        <DashboardLayout>
          <DashboardPage />
        </DashboardLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/dashboard/my-files/folder/:folderId",
    element: (
      <ProtectedRoute>
        <DashboardLayout>
          <DashboardPage />
        </DashboardLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/dashboard/shared",
    element: (
      <ProtectedRoute>
        <DashboardLayout>
          <SharedWithMePage />
        </DashboardLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/dashboard",
    element: <Navigate to="/dashboard/my-files" replace />,
  },
  {
    path: "/public/:publicLink",
    element: <PublicFilePage />,
  },
  {
    path: "*",
    element: <Navigate to="/dashboard/my-files" replace />,
  },
]);
