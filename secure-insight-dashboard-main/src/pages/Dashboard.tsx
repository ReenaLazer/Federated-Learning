import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { MainLayout } from '@/components/layout/MainLayout';
import { GlobalMetrics } from '@/components/dashboard/GlobalMetrics';
import { NetworkMap } from '@/components/dashboard/NetworkMap';
import { AggregationProgress } from '@/components/dashboard/AggregationProgress';
import { LossChart } from '@/components/dashboard/LossChart';
import { SecurityLogs } from '@/components/dashboard/SecurityLogs';

const notifications = [
  { message: 'Node AAPL: Local training complete. Sending gradients...', type: 'info' as const },
  { message: 'Node PFE: Gradient clipping applied (max norm: 1.0)', type: 'info' as const },
  { message: 'Server: Aggregating Round 4 using FedProx (μ=0.01)', type: 'success' as const },
  { message: 'Privacy Engine: Noise injected (σ=0.5)', type: 'info' as const },
  { message: 'Node KO: Local training complete. Sending gradients...', type: 'info' as const },
  { message: 'Fraud Alert: 3 suspicious transactions flagged', type: 'warning' as const },
];

export default function Dashboard() {
  const [notificationIndex, setNotificationIndex] = useState(0);

  useEffect(() => {
    const showNotification = () => {
      const notification = notifications[notificationIndex];
      if (notification.type === 'success') {
        toast.success(notification.message);
      } else if (notification.type === 'warning') {
        toast.warning(notification.message);
      } else {
        toast.info(notification.message);
      }
      setNotificationIndex((prev) => (prev + 1) % notifications.length);
    };

    const timer = setTimeout(showNotification, 4000);
    const interval = setInterval(showNotification, 8000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [notificationIndex]);

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Global Dashboard</h1>
            <p className="text-muted-foreground">Real-time federated learning monitoring</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 border border-primary/20">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium text-primary">System Online</span>
          </div>
        </div>

        {/* Global Metrics */}
        <GlobalMetrics />

        {/* Network Map & Aggregation */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <NetworkMap />
          <AggregationProgress />
        </div>

        {/* Loss Chart */}
        <LossChart />

        {/* Security Logs */}
        <SecurityLogs />
      </div>
    </MainLayout>
  );
}
