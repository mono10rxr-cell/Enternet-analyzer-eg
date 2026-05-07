"use client";

import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface StatBoxProps {
  label: string;
  value: string | number;
  icon?: LucideIcon;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  className?: string;
}

export function StatBox({
  label,
  value,
  icon: Icon,
  trend,
  trendValue,
  className,
}: StatBoxProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between rounded-lg border border-border/50 bg-secondary/30 p-4",
        className
      )}
    >
      <div className="flex flex-col gap-1">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className="text-lg font-semibold text-foreground">{value}</span>
        {trend && trendValue && (
          <span
            className={cn(
              "text-xs",
              trend === "up" && "text-success",
              trend === "down" && "text-destructive",
              trend === "neutral" && "text-muted-foreground"
            )}
          >
            {trendValue}
          </span>
        )}
      </div>
      {Icon && (
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted/50">
          <Icon className="h-5 w-5 text-primary" />
        </div>
      )}
    </div>
  );
}
