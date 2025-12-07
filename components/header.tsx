"use client";

import { Search } from "lucide-react";
import React from "react";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { UserButton } from "@clerk/nextjs";

export function Header() {
  return (
    <>
      <header className="sticky top-0 z-10 flex h-14 items-center gap-2 sm:gap-4 border-b bg-background px-2 sm:px-4 lg:px-6">
        <SidebarTrigger />
        <div className="hidden sm:flex flex-1">
          <form className="w-full max-w-md">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search..."
                className="w-full bg-muted/50 pl-8"
              />
            </div>
          </form>
        </div>
        <div className="flex-1 sm:hidden" />

        {/* <UserButton /> */}

        <UserButton
          appearance={{
            elements: {
              userButtonPopoverCard: "bg-slate-900 border border-slate-800",
              userButtonPopoverActionButton:
                "text-slate-100 hover:bg-slate-800",
              userButtonPopoverActionButtonIcon: "text-slate-300",
              userButtonPopoverFooter: "border-t border-slate-800",
            },
          }}
        />
      </header>
    </>
  );
}
