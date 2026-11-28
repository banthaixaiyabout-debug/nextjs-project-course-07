"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useTranslation } from "@/i18n";
import { Logo } from "./logo";
import { NavLinks } from "./nav-links";

// Mobile sidebar: a drawer that slides in from the left.
export function MobileSidebar() {
  const [open, setOpen] = useState(false);
  const t = useTranslation();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button variant="ghost" size="icon" className="lg:hidden">
            <Menu />
            <span className="sr-only">{t.header.toggleMenu}</span>
          </Button>
        }
      />
      <SheetContent side="left" className="w-64 bg-sidebar p-0">
        <SheetHeader className="h-14 justify-center border-b px-4">
          <SheetTitle>
            <Logo />
          </SheetTitle>
        </SheetHeader>
        <div className="p-3">
          <NavLinks onNavigate={() => setOpen(false)} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
