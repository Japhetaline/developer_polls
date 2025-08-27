import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { LogIn, Mail, Lock } from "lucide-react";

export default function AuthPage() {
  return (
    <div className="mx-auto max-w-md p-6 bg-white/70 backdrop-blur rounded-xl shadow">
      <h1 className="mb-6 text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-foreground bg-clip-text text-transparent flex items-center gap-2">
        <LogIn className="h-7 w-7" />
        <span>Welcome back</span>
      </h1>
      <Card className="transition-colors hover:border-primary/50 bg-gradient-to-br from-white to-white/70">
        <CardHeader>
          <CardTitle>Sign in</CardTitle>
          <CardDescription>Access your polls dashboard</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="email" type="email" placeholder="you@example.com" className="pl-9" />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="password" type="password" placeholder="••••••••" className="pl-9" />
            </div>
          </div>
        </CardContent>
        <CardFooter className="justify-end">
          <Button className="w-full flex items-center gap-2">
            <LogIn className="h-4 w-4" />
            <span>Continue</span>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
