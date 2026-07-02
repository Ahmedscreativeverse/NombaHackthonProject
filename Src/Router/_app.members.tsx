import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, StatusBadge } from "@/components/app-ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Plus, Search, Filter, Download } from "lucide-react";
import { members, naira } from "@/lib/mock-data";

export const Route = createFileRoute("/_app/members")({
  component: MembersPage,
});

function MembersPage() {
  return (
    <div>
      <PageHeader
        title="Members"
        subtitle={`${members.length} members across all cooperatives`}
        action={
          <div className="flex gap-2">
            <Button variant="outline" className="rounded-xl"><Download className="mr-1 h-4 w-4" /> Export</Button>
            <Button className="rounded-xl bg-brand text-ink hover:bg-brand/90"><Plus className="mr-1 h-4 w-4" /> Add member</Button>
          </div>
        }
      />

      <div className="card-soft overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search members…" className="h-10 rounded-xl bg-muted pl-10" />
          </div>
          <Button variant="outline" className="rounded-xl"><Filter className="mr-1 h-4 w-4" /> Filter</Button>
          <div className="flex gap-1 text-xs">
            {["All", "Paid", "Pending", "Overdue"].map((s, i) => (
              <button
                key={s}
                className={`rounded-lg px-3 py-1.5 font-medium ${i === 0 ? "bg-ink text-white" : "text-muted-foreground hover:bg-muted"}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead>Member</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Amount paid</TableHead>
              <TableHead className="text-right">Outstanding</TableHead>
              <TableHead className="w-16" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {members.map((m) => (
              <TableRow key={m.id} className="hover:bg-muted/40">
                <TableCell>
                  <Link to="/members/$id" params={{ id: m.id }} className="flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={m.avatar} />
                      <AvatarFallback>{m.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{m.name}</p>
                      <p className="text-xs text-muted-foreground">{m.group}</p>
                    </div>
                  </Link>
                </TableCell>
                <TableCell className="text-muted-foreground">{m.phone}</TableCell>
                <TableCell className="text-muted-foreground">{m.email}</TableCell>
                <TableCell><StatusBadge status={m.status} /></TableCell>
                <TableCell className="text-right font-semibold">{naira(m.paid)}</TableCell>
                <TableCell className="text-right font-semibold text-destructive">
                  {m.outstanding ? naira(m.outstanding) : "—"}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger className="rounded-lg p-1.5 hover:bg-muted">
                      <MoreHorizontal className="h-4 w-4" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link to="/members/$id" params={{ id: m.id }}>View</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem>Edit</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">Remove</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <div className="flex items-center justify-between border-t border-border p-4 text-xs text-muted-foreground">
          <span>Showing 1–{members.length} of 38,921 members</span>
          <div className="flex gap-1">
            <button className="rounded-lg border border-border px-3 py-1.5">Previous</button>
            <button className="rounded-lg bg-ink px-3 py-1.5 text-white">1</button>
            <button className="rounded-lg border border-border px-3 py-1.5">2</button>
            <button className="rounded-lg border border-border px-3 py-1.5">3</button>
            <button className="rounded-lg border border-border px-3 py-1.5">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
