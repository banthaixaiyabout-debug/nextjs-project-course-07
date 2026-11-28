import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { Dictionary } from "@/i18n";

export type NavItem = {
  href: string;
  icon: LucideIcon;
  // A key from the "nav" section of the dictionaries, e.g. "users"
  labelKey: keyof Dictionary["nav"];
};

// Add a new sidebar link here.
export const navItems: NavItem[] = [
  { href: "/dashboard", icon: LayoutDashboard, labelKey: "dashboard" },
  { href: "/users", icon: Users, labelKey: "users" },
  { href: "/products", icon: Package, labelKey: "products" },
  { href: "/carts", icon: ShoppingCart, labelKey: "carts" },
];
