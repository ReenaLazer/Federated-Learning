import { Database, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface Node {
  id: string;
  name: string;
  dataSource: string;
  status: "connected" | "syncing" | "offline";
  lastUpdate: string;
}

const nodes: Node[] = [
  { id: "1", name: "AAPL Bank", dataSource: "cleaned_AAPL.csv", status: "connected", lastUpdate: "2s ago" },
  { id: "2", name: "PFE Bank", dataSource: "cleaned_PFE.csv", status: "connected", lastUpdate: "3s ago" },
  { id: "3", name: "KO Bank", dataSource: "cleaned_KO.csv", status: "connected", lastUpdate: "1s ago" },
];

const statusColors = {
  connected: "bg-success",
  syncing: "bg-warning",
  offline: "bg-destructive",
};

export function NodeStatus() {
  return (
    <div className="glass-card glow-border p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
          <Database className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold">Connected Nodes</h2>
          <p className="text-sm text-muted-foreground">3 banks participating</p>
        </div>
      </div>
      
      <div className="space-y-3">
        {nodes.map((node, index) => (
          <div 
            key={node.id}
            className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 border border-border/50 hover:border-primary/30 transition-all duration-300"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className={cn(
                  "w-3 h-3 rounded-full",
                  statusColors[node.status]
                )} />
                {node.status === "connected" && (
                  <div className={cn(
                    "absolute inset-0 w-3 h-3 rounded-full animate-ping",
                    statusColors[node.status],
                    "opacity-75"
                  )} />
                )}
              </div>
              <div>
                <p className="font-medium">{node.name}</p>
                <p className="text-xs text-muted-foreground font-mono">{node.dataSource}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-success" />
              <span className="text-xs text-muted-foreground">{node.lastUpdate}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
