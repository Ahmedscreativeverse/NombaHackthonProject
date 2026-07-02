import { createFileRoute } from "@tanstack/react-router";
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
import { Search, Filter, Download, Calendar } from "lucide-react";
import { transactions, naira } from "@/lib/mock-data";

export const Route = createFileRoute("/_app/transactions")({
  component: TransactionsPage,
});

function TransactionsPage() {
  return (
    <div>
      <PageHeader
        title="Transactions"
        subtitle="Every payment in and out of your cooperative accounts."
        action={
          <Button variant="outline" className="rounded-xl">
            <Download className="mr-1 h-4 w-4" /> Export
          </Button>
        }
      />

      <div className="card-soft overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search by member, ID…" className="h-10 rounded-xl bg-muted pl-10" />
          </div>
          <Button variant="outline" className="rounded-xl">
            <Calendar className="mr-1 h-4 w-4" /> Jun 1 – Jun 30
          </Button>
          <Button variant="outline" className="rounded-xl">
            <Filter className="mr-1 h-4 w-4" /> All channels
          </Button>
          <Button variant="outline" className="rounded-xl">All status</Button>
        </div>

        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead>Member</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>Transaction ID</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Channel</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((t) => (
              <TableRow key={t.id} className="hover:bg-muted/40">
                <TableCell className="font-medium">{t.member}</TableCell>
                <TableCell className="text-right font-semibold">{naira(t.amount)}</TableCell>
                <TableCell className="font-mono text-xs text-muted-foreground">{t.txId}</TableCell>
                <TableCell className="text-muted-foreground">{t.date}</TableCell>
                <TableCell className="text-muted-foreground">{t.channel}</TableCell>
                <TableCell><StatusBadge status={t.status} /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
