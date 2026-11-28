"use client";

import { Package, ShoppingCart, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslation } from "@/i18n";

export function StatCards() {
  const t = useTranslation();

  // TODO: replace "--" with real numbers from the Fake Store API
  const stats = [
    { label: t.dashboard.totalUsers, value: "--", icon: Users },
    { label: t.dashboard.totalProducts, value: "--", icon: Package },
    { label: t.dashboard.totalCarts, value: "--", icon: ShoppingCart },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.label}
            </CardTitle>
            <stat.icon className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">
              {t.dashboard.comingSoon}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
