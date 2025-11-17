import { AuthLayout } from "@/components/layouts/AuthLayout";
import { Button } from "@/components/ui/button";
import {
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks";
import { useAuthControllerLoginMutation } from "@/store/api/generatedApi";
import { useAppDispatch } from "@/store/hooks";
import { setCredentials } from "@/store/slices/authSlice";
import { Label } from "@radix-ui/react-dropdown-menu";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";

export function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { showToast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [login, { isLoading, isSuccess, isError, error, data }] =
    useAuthControllerLoginMutation();

  useEffect(() => {
    if (isSuccess && data) {
      dispatch(
        setCredentials({
          user: data.user,
          accessToken: data.accessToken,
          refreshToken: data.refreshToken,
        })
      );
      showToast("Welcome back!", "success");
      navigate("/dashboard/my-files");
    }
  }, [isSuccess, data, dispatch, navigate, showToast]);

  useEffect(() => {
    if (isError) {
      showToast(
        error && "data" in error
          ? (error.data as any)?.message || "Login failed"
          : "Login failed",
        "error"
      );
    }
  }, [isError, error, showToast]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      showToast("Please fill in all fields", "error");
      return;
    }

    await login({ loginDto: { email, password } });
  };

  return (
    <AuthLayout>
      <form onSubmit={handleSubmit}>
        <CardHeader>
          <CardTitle>Sign In</CardTitle>
          <CardDescription>
            Enter your credentials to access your account
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
              required
            />
          </div>
          <div className="space-y-2">
            <Label>Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
              required
            />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Signing in..." : "Sign In"}
          </Button>
          <p className="text-sm text-center text-gray-600">
            Don't have an account?{" "}
            <Button
              type="button"
              variant="link"
              className="p-0 h-auto"
              onClick={() => navigate("/auth/register")}
            >
              Sign up
            </Button>
          </p>
        </CardFooter>
      </form>
    </AuthLayout>
  );
}
