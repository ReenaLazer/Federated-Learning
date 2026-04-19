import { Shield, Lock, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  type: "privacy" | "aggregation" | "secure";
  label: string;
  value: string;
  className?: string;
}

const iconMap = {
  privacy: Shield,
  aggregation: Zap,
  secure: Lock,
};

const colorMap = {
  privacy: "bg-success/20 text-success border-success/30",
  aggregation: "bg-primary/20 text-primary border-primary/30",
  secure: "bg-success/20 text-success border-success/30",
};

export function StatusBadge({ type, label, value, className }: StatusBadgeProps) {
  const Icon = iconMap[type];
  
  return (
    <div className={cn(
      "glass-card p-4 flex items-center gap-3 border",
      colorMap[type],
      className
    )}>
      <div className={cn(
        "w-10 h-10 rounded-lg flex items-center justify-center",
        type === "privacy" || type === "secure" ? "bg-success/20" : "bg-primary/20"
      )}>
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-xs text-muted-foreground uppercase tracking-wider">{label}</p>
        <p className="font-semibold">{value}</p>
      </div>
    </div>
  );
}
