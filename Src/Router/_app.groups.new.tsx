import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { PageHeader } from "@/components/app-ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft, Sparkles } from "lucide-react";

export const Route = createFileRoute("/_app/groups/new")({
  component: NewGroup,
});

function NewGroup() {
  const nav = useNavigate();
  return (
    <div>
      <button
        onClick={() => nav({ to: "/groups" })}
        className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" /> Back to groups
      </button>

      <PageHeader
        title="Create a savings group"
        subtitle="Set up a cooperative in under 3 minutes. Members will each get a Nomba virtual account."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            nav({ to: "/groups" });
          }}
          className="card-soft space-y-6 p-6 lg:col-span-2"
        >
          <div className="space-y-2">
            <Label htmlFor="name">Group name</Label>
            <Input id="name" placeholder="e.g. Balogun Market Traders" className="h-11 rounded-xl" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="desc">Description</Label>
            <Textarea id="desc" placeholder="A short description of your cooperative" rows={3} className="rounded-xl" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="amount">Contribution amount (₦)</Label>
              <Input id="amount" type="number" placeholder="5000" className="h-11 rounded-xl" />
            </div>
            <div className="space-y-2">
              <Label>Contribution frequency</Label>
              <Select>
                <SelectTrigger className="h-11 rounded-xl">
                  <SelectValue placeholder="Choose frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="start">Start date</Label>
              <Input id="start" type="date" className="h-11 rounded-xl" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cycles">Number of cycles</Label>
              <Input id="cycles" type="number" placeholder="12" className="h-11 rounded-xl" />
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-border pt-6">
            <Button type="button" variant="outline" className="rounded-xl" onClick={() => nav({ to: "/groups" })}>
              Cancel
            </Button>
            <Button type="submit" className="rounded-xl bg-brand text-ink hover:bg-brand/90 shadow-brand">
              Create group
            </Button>
          </div>
        </form>

        <div className="card-soft p-6">
          <div className="flex items-center gap-2 text-brand">
            <Sparkles className="h-4 w-4" />
            <p className="text-xs font-semibold uppercase tracking-wider">What happens next</p>
          </div>
          <ol className="mt-5 space-y-5 text-sm">
            {[
              "Your group is created instantly.",
              "Each added member is assigned a Nomba virtual account.",
              "Contributions reconcile automatically as members pay.",
              "You'll see real-time reports on your dashboard.",
            ].map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-xs font-bold text-brand">
                  {i + 1}
                </span>
                <span className="text-muted-foreground">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
