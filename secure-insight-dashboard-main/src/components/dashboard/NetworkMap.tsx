import { useEffect, useState } from 'react';
import { Server, Building2, Lock, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const nodes = [
  { id: 'AAPL', name: 'AAPL Bank', ip: '172.16.100.110', samples: '2,450', color: 'from-blue-500 to-blue-600' },
  { id: 'PFE', name: 'PFE Bank', ip: '172.16.100.111', samples: '3,120', color: 'from-purple-500 to-purple-600' },
  { id: 'KO', name: 'KO Bank', ip: '172.16.100.112', samples: '2,890', color: 'from-red-500 to-red-600' },
];

export function NetworkMap() {
  const [activeNode, setActiveNode] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveNode((prev) => (prev + 1) % nodes.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Card className="glass-card">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-primary/10">
            <Server className="w-4 h-4 text-primary" />
          </div>
          Live Network Map
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative">
          {/* Central Server */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative">
              <div className="absolute -inset-4 rounded-full bg-primary/20 animate-pulse-glow" />
              <div className="relative p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30">
                <Server className="w-10 h-10 text-primary" />
              </div>
            </div>
            <p className="mt-3 font-semibold">Global Server</p>
            <p className="text-xs text-muted-foreground font-mono">172.16.100.100</p>
          </div>

          {/* Connection Lines & Nodes */}
          <div className="grid grid-cols-3 gap-4">
            {nodes.map((node, index) => (
              <div 
                key={node.id}
                className={`relative flex flex-col items-center transition-all duration-500 ${
                  activeNode === index ? 'scale-105' : 'opacity-70'
                }`}
              >
                {/* Connection indicator */}
                <div className={`mb-4 flex items-center gap-2 text-xs font-mono ${
                  activeNode === index ? 'text-primary' : 'text-muted-foreground'
                }`}>
                  <Lock className="w-3 h-3" />
                  <span>Encrypted</span>
                  <ArrowRight className={`w-3 h-3 ${activeNode === index ? 'animate-pulse' : ''}`} />
                </div>

                {/* Node */}
                <div className={`relative p-4 rounded-xl bg-gradient-to-br ${node.color} shadow-lg`}>
                  <Building2 className="w-8 h-8 text-white" />
                  {activeNode === index && (
                    <div className="absolute -inset-1 rounded-xl border-2 border-primary animate-pulse" />
                  )}
                </div>
                <p className="mt-3 font-semibold text-sm">{node.name}</p>
                <p className="text-xs text-muted-foreground font-mono">{node.ip}</p>
                <p className="text-xs text-muted-foreground mt-1">{node.samples} samples</p>
              </div>
            ))}
          </div>

          {/* Status Message */}
          <div className="mt-6 p-3 rounded-lg bg-secondary/50 border border-border">
            <p className="text-sm font-mono text-center animate-pulse">
              <span className="text-primary">●</span> Node {nodes[activeNode].id}: Sending encrypted gradients...
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
