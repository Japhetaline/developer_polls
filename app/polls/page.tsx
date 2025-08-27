import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ListChecks, Eye } from "lucide-react";

const samplePolls = [
  { id: "1", title: "Best frontend framework in 2025?", description: "Vote your favorite" },
  { id: "2", title: "Preferred database for side projects?", description: "Tell us why" },
  { id: "3", title: "Tabs vs Spaces?", description: "Classic dev debate" },
  { id: "4", title: "Rust or Go for backend services?", description: "Pick your tool" },
];

export default function PollsPage() {
  return (
    <div className="mx-auto max-w-3xl p-6 space-y-6 bg-white/70 backdrop-blur rounded-xl shadow">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-foreground bg-clip-text text-transparent flex items-center gap-2">
          <ListChecks className="h-7 w-7" />
          <span>Your Polls</span>
        </h1>
        <Link href="/create-poll"><Button className="shadow-md hover:shadow-lg">Create Poll</Button></Link>
      </div>
      <div className="grid gap-5">
        {samplePolls.map((poll) => (
          <Card key={poll.id} className="transition-colors hover:border-primary/50 bg-gradient-to-br from-white to-white/70">
            <CardHeader>
              <CardTitle className="text-xl">{poll.title}</CardTitle>
              <CardDescription>{poll.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-end">
              <Link href={`/polls/${poll.id}`}><Button variant="outline" className="flex items-center gap-2"><Eye className="h-4 w-4" /> View</Button></Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
