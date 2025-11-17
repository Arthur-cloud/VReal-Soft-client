import { ReactNode } from "react";
import { Card } from "../ui/card";

type AuthLayoutProps = {
  children: ReactNode;
};

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-50 to-gray-100 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">VReal</h1>
          <p className="text-gray-600">Secure file storage and sharing</p>
        </div>
        <Card className="shadow-xl">{children}</Card>
      </div>
    </div>
  );
}
