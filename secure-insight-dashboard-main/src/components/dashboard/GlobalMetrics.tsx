import { useEffect, useState } from 'react';
import { AlertTriangle, Target, Lock, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface MetricCardProps {
  icon: React.ElementType;
  label: string;
  value: string;
  subValue?: string;
  color: 'primary' | 'warning' | 'accent' | 'info';
  animate?: boolean;
}

function MetricCard({ icon: Icon, label, value, subValue, color, animate }: MetricCardProps) {
  const colorClasses = {
    primary: 'text-primary bg-primary/10 border-primary/20',
    warning: 'text-warning bg-warning/10 border-warning/20',
    accent: 'text-accent bg-accent/10 border-accent/20',
    info: 'text-info bg-info/10 border-info/20',
  };

  return (
    <Card className="stat-card">
      <CardContent className="p-0">
        <div className="flex items-start justify-between">
          <div>
            <p className="metric-label mb-2">{label}</p>
            <p className={`metric-large ${animate ? 'animate-count-up' : ''}`} style={{ color: `hsl(var(--${color}))` }}>
              {value}
            </p>
            {subValue && (
              <p className="text-sm text-muted-foreground mt-1">{subValue}</p>
            )}
          </div>
          <div className={`p-3 rounded-xl border ${colorClasses[color]}`}>
            <Icon className="w-6 h-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function GlobalMetrics() {
  const [fraudCount, setFraudCount] = useState(0);
  const targetFraud = 1247;

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = targetFraud / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= targetFraud) {
        setFraudCount(targetFraud);
        clearInterval(timer);
      } else {
        setFraudCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="data-grid">
      <MetricCard
        icon={AlertTriangle}
        label="Total Fraud Detected"
        value={fraudCount.toLocaleString()}
        subValue="+23 this session"
        color="warning"
        animate
      />
      <MetricCard
        icon={Target}
        label="Global Model Accuracy"
        value="92.4%"
        subValue="↑ 2.1% from last round"
        color="primary"
      />
      <MetricCard
        icon={Lock}
        label="Privacy Budget (ε)"
        value="1.1"
        subValue="Differential Privacy Active"
        color="accent"
      />
      <MetricCard
        icon={Users}
        label="Connected Nodes"
        value="3/3"
        subValue="All nodes healthy"
        color="info"
      />
    </div>
  );
}
