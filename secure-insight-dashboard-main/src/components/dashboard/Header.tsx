import { Shield, Activity } from "lucide-react";

export function Header() {
  return (
    <header className="flex items-center justify-between py-6 px-8 border-b border-border/50">
      <div className="flex items-center gap-4">
        <div className="relative">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-success flex items-center justify-center animate-pulse-glow">
            <Shield className="w-6 h-6 text-background" />
          </div>
        </div>
        <div>
          <h1 className="text-2xl font-bold">
            <span className="gradient-text">FedFraud</span> Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">
            Secure Cross-Bank Collaboration • Phase 1
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-success/10 border border-success/30">
          <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-sm font-medium text-success">System Online</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Activity className="w-4 h-4" />
          <span className="text-sm font-mono">Round 5/5</span>
        </div>
      </div>
    </header>
  );
}
