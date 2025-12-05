import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const SignIn = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center px-4 pt-28 pb-6">
        <Card className="w-full max-w-md shadow-lg border-border/70">
          <CardHeader>
            <CardTitle className="text-2xl font-semibold tracking-tight">
              Welcome back
            </CardTitle>
            <CardDescription>
              Sign in to continue using Cropwise. If you don&apos;t have an
              account yet, you can create one below.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  autoComplete="current-password"
                  required
                />
              </div>
              <div className="flex items-center justify-between text-sm">
                <button
                  type="button"
                  className="text-muted-foreground hover:text-foreground underline-offset-4 hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <Button type="submit" className="w-full">
                Sign in
              </Button>
            </form>
            <div className="mt-6 text-center text-sm text-muted-foreground">
              <span>Don&apos;t have an account?</span>{" "}
              <button
                type="button"
                className="font-medium text-primary hover:underline underline-offset-4"
              >
                Create account
              </button>
            </div>
          </CardContent>
        </Card>
        <p className="mt-6 text-xs text-muted-foreground text-center max-w-md">
          By continuing, you agree to our Terms of Service and acknowledge our
          Privacy Policy. Keep your account secure by not sharing your
          credentials.
        </p>
      </main>
      <div className="mt-24 signin-footer-wrapper">
        <Footer />
      </div>
    </div>
  );
};

export default SignIn;
