import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { PlusCircle, Type, Text, List } from "lucide-react";

export default function CreatePollPage() {
  return (
    <div className="mx-auto max-w-2xl p-6 bg-white/70 backdrop-blur rounded-xl shadow">
      <h1 className="mb-6 text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-foreground bg-clip-text text-transparent flex items-center gap-2">
        <PlusCircle className="h-7 w-7" />
        <span>Create a new poll</span>
      </h1>
      <Card className="transition-colors hover:border-primary/50 bg-gradient-to-br from-white to-white/70">
        <CardHeader>
          <CardTitle>Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="title">Title</Label>
            <div className="relative">
              <Type className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="title" placeholder="e.g. Your favorite programming language?" className="pl-9" />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="description">Description</Label>
            <div className="relative">
              <Text className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Textarea id="description" placeholder="Provide optional context for voters" className="pl-9" />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="options">Options</Label>
            <div className="relative">
              <List className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Textarea id="options" placeholder={"Enter one option per line\nPython\nJavaScript\nGo"} className="pl-9" />
            </div>
          </div>
        </CardContent>
        <CardFooter className="justify-end">
          <Button className="flex items-center gap-2">
            <PlusCircle className="h-4 w-4" />
            <span>Create Poll</span>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
