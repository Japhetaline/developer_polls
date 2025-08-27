"use client";

import Link from "next/link";
import { useState } from "react";
import { BarChart3, ListChecks, PlusCircle, LogIn, Menu, X } from "lucide-react";

export function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-background/40 border-b/20">
      <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between text-background">
        <Link href="/" className="text-sm font-semibold flex items-center gap-2">
          <BarChart3 className="h-5 w-5" />
          <span className="hidden sm:inline">Developer poll</span>
          <span className="sm:hidden">Dev poll</span>
        </Link>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="sm:hidden inline-flex h-9 w-9 items-center justify-center rounded-md bg-background/20 hover:bg-background/30 transition"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <nav className="hidden sm:flex items-center gap-5 text-sm">
          <Link className="hover:opacity-80 flex items-center gap-1.5" href="/polls">
            <ListChecks className="h-4 w-4" />
            <span>Polls</span>
          </Link>
          <Link className="hover:opacity-80 flex items-center gap-1.5" href="/create-poll">
            <PlusCircle className="h-4 w-4" />
            <span>Create</span>
          </Link>
          <Link className="hover:opacity-80 flex items-center gap-1.5" href="/auth">
            <LogIn className="h-4 w-4" />
            <span>Sign in</span>
          </Link>
        </nav>
      </div>

      {open && (
        <div className="sm:hidden border-t/20 bg-background/60 backdrop-blur">
          <div className="mx-auto max-w-5xl px-4 py-3 grid gap-3 text-sm text-foreground">
            <Link onClick={() => setOpen(false)} className="flex items-center gap-2" href="/polls">
              <ListChecks className="h-4 w-4" />
              <span>Polls</span>
            </Link>
            <Link onClick={() => setOpen(false)} className="flex items-center gap-2" href="/create-poll">
              <PlusCircle className="h-4 w-4" />
              <span>Create</span>
            </Link>
            <Link onClick={() => setOpen(false)} className="flex items-center gap-2" href="/auth">
              <LogIn className="h-4 w-4" />
              <span>Sign in</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
