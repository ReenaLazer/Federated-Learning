import { useEffect, useState } from 'react';
import { Layers } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

const rounds = [
  { id: 1, status: 'complete', loss: 0.85 },
  { id: 2, status: 'complete', loss: 0.62 },
  { id: 3, status: 'complete', loss: 0.45 },
  { id: 4, status: 'active', loss: 0.31 },
  { id: 5, status: 'pending', loss: null },
];

export function AggregationProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 80) return 80;
        return prev + 1;
      });
    }, 50);
    return () => clearInterval(timer);
  }, []);

  return (
    <Card className="glass-card">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-primary/10">
            <Layers className="w-4 h-4 text-primary" />
          </div>
          FedProx Aggregation Progress
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Overall Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Training Rounds</span>
              <span className="font-mono text-primary">Round 4 of 5</span>
            </div>
            <Progress value={progress} className="h-3" />
          </div>

          {/* Round Details */}
          <div className="grid grid-cols-5 gap-2 mt-6">
            {rounds.map((round) => (
              <div
                key={round.id}
                className={`p-3 rounded-lg text-center transition-all duration-300 ${
                  round.status === 'complete'
                    ? 'bg-primary/10 border border-primary/30'
                    : round.status === 'active'
                    ? 'bg-warning/10 border border-warning/30 animate-pulse'
                    : 'bg-secondary/50 border border-border'
                }`}
              >
                <p className="text-xs text-muted-foreground mb-1">Round {round.id}</p>
                <p className={`text-sm font-mono ${
                  round.status === 'complete'
                    ? 'text-primary'
                    : round.status === 'active'
                    ? 'text-warning'
                    : 'text-muted-foreground'
                }`}>
                  {round.loss !== null ? round.loss.toFixed(2) : '—'}
                </p>
              </div>
            ))}
          </div>

          {/* Current Status */}
          <div className="mt-4 p-3 rounded-lg bg-warning/5 border border-warning/20">
            <p className="text-sm font-mono text-warning flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-warning animate-pulse" />
              Aggregating local updates with FedProx (μ=0.01)...
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
