import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowRight } from "lucide-react";
import { AuthShell } from "./login";

export const Route = createFileRoute("/register")({
  component: RegisterPage,
});

function RegisterPage() {
  return (
    <AuthShell
      title="Create your MyKolo account"
      subtitle="Start your cooperative in less than 3 minutes."
    >
      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="first">First name</Label>
            <Input id="first" placeholder="Adaeze" className="h-11 rounded-xl" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="last">Last name</Label>
            <Input id="last" placeholder="Okafor" className="h-11 rounded-xl" />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="org">Cooperative name</Label>
          <Input id="org" placeholder="Balogun Market Traders" className="h-11 rounded-xl" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="you@mykolo.ng" className="h-11 rounded-xl" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone number</Label>
          <Input id="phone" placeholder="+234 801 234 5678" className="h-11 rounded-xl" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" placeholder="Create a strong password" className="h-11 rounded-xl" />
        </div>
        <p className="text-xs text-muted-foreground">
          By creating an account you agree to MyKolo's Terms and Privacy Policy.
        </p>
        <Link to="/dashboard" className="block">
          <Button className="h-11 w-full rounded-xl bg-brand text-ink hover:bg-brand/90 shadow-brand">
            Create account <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </Link>
        <p className="text-center text-sm text-muted-foreground">
          Already a member?{" "}
          <Link to="/login" className="font-semibold text-ink hover:text-brand">
            Sign in
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
