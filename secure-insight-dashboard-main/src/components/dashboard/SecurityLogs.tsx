import { Terminal, CheckCircle, Info, AlertTriangle } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface LogEntry {
  id: number;
  type: "info" | "success" | "warning";
  message: string;
  timestamp: string;
}

const initialLogs: LogEntry[] = [
  { id: 1, type: "info", message: "Round 1: Aggregating 3 Local Updates...", timestamp: "00:01:23" },
  { id: 2, type: "info", message: "Privacy Engine: Gradients Clipped (Max Norm: 1.0)", timestamp: "00:01:24" },
  { id: 3, type: "info", message: "FedProx: Proximal term applied to handle data skew.", timestamp: "00:01:25" },
  { id: 4, type: "success", message: "Global Model v1.0 distributed to all nodes.", timestamp: "00:01:26" },
  { id: 5, type: "info", message: "Round 2: Aggregating 3 Local Updates...", timestamp: "00:02:45" },
  { id: 6, type: "info", message: "Differential Privacy: ε=1.1 maintained.", timestamp: "00:02:46" },
  { id: 7, type: "success", message: "Global Model v2.0 distributed to all nodes.", timestamp: "00:02:48" },
  { id: 8, type: "info", message: "Round 3: Aggregating 3 Local Updates...", timestamp: "00:04:12" },
  { id: 9, type: "success", message: "Loss converging: 0.45 → 0.31", timestamp: "00:04:15" },
];

const iconMap = {
  info: Info,
  success: CheckCircle,
  warning: AlertTriangle,
};

const colorMap = {
  info: "text-primary",
  success: "text-success",
  warning: "text-warning",
};

export function SecurityLogs() {
  const [logs, setLogs] = useState(initialLogs);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 530);
    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <div className="glass-card glow-border p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
          <Terminal className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold">Security Logs</h2>
          <p className="text-sm text-muted-foreground">Live system activity</p>
        </div>
      </div>
      
      <div className="bg-background/50 rounded-lg p-4 h-64 overflow-y-auto font-mono text-sm border border-border/50">
        {logs.map((log, index) => {
          const Icon = iconMap[log.type];
          return (
            <div 
              key={log.id} 
              className="flex items-start gap-2 mb-2 animate-in fade-in slide-in-from-bottom-2"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <span className="text-muted-foreground text-xs shrink-0">[{log.timestamp}]</span>
              <Icon className={cn("w-4 h-4 shrink-0 mt-0.5", colorMap[log.type])} />
              <span className={cn(
                log.type === "success" ? "text-success" : "text-foreground/80"
              )}>
                {log.message}
              </span>
            </div>
          );
        })}
        <div className="flex items-center gap-1 text-muted-foreground mt-2">
          <span>$</span>
          <span className={cn(
            "w-2 h-4 bg-primary",
            showCursor ? "opacity-100" : "opacity-0"
          )} />
        </div>
      </div>
    </div>
  );
}
