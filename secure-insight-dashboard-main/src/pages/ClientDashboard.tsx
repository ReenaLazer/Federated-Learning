import { useAuth } from '@/contexts/AuthContext';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Building2, 
  Activity, 
  Download, 
  TrendingDown,
  Database,
  Lock,
  RefreshCw
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { toast } from 'sonner';

const localTrainingData = {
  AAPL: [
    { epoch: 1, loss: 0.92, accuracy: 72 },
    { epoch: 2, loss: 0.78, accuracy: 79 },
    { epoch: 3, loss: 0.61, accuracy: 84 },
    { epoch: 4, loss: 0.45, accuracy: 88 },
    { epoch: 5, loss: 0.24, accuracy: 91 },
  ],
  PFE: [
    { epoch: 1, loss: 0.88, accuracy: 74 },
    { epoch: 2, loss: 0.72, accuracy: 81 },
    { epoch: 3, loss: 0.55, accuracy: 86 },
    { epoch: 4, loss: 0.38, accuracy: 90 },
    { epoch: 5, loss: 0.21, accuracy: 93 },
  ],
  KO: [
    { epoch: 1, loss: 0.79, accuracy: 76 },
    { epoch: 2, loss: 0.65, accuracy: 82 },
    { epoch: 3, loss: 0.48, accuracy: 87 },
    { epoch: 4, loss: 0.32, accuracy: 92 },
    { epoch: 5, loss: 0.16, accuracy: 95 },
  ],
};

const bankColors = {
  AAPL: { bg: 'from-blue-500 to-blue-600', text: 'text-blue-400', accent: 'hsl(210 100% 60%)' },
  PFE: { bg: 'from-purple-500 to-purple-600', text: 'text-purple-400', accent: 'hsl(270 70% 60%)' },
  KO: { bg: 'from-red-500 to-red-600', text: 'text-red-400', accent: 'hsl(0 70% 60%)' },
};

export default function ClientDashboard() {
  const { user } = useAuth();
  const bankNode = user?.bankNode || 'AAPL';
  const colors = bankColors[bankNode as keyof typeof bankColors];
  const trainingData = localTrainingData[bankNode as keyof typeof localTrainingData];
  const latestMetrics = trainingData[trainingData.length - 1];

  const handleSyncModel = () => {
    toast.info('Requesting latest global model weights...');
    setTimeout(() => {
      toast.success('Global model weights synchronized successfully');
    }, 2000);
  };

  const handleDownloadWeights = () => {
    toast.info('Preparing weight file...');
    setTimeout(() => {
      toast.success(`Downloaded: global_model_v4_${bankNode.toLowerCase()}.pt`);
    }, 1500);
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-xl bg-gradient-to-br ${colors.bg}`}>
              <Building2 className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">{bankNode} Bank Dashboard</h1>
              <p className="text-muted-foreground">Local node training metrics and status</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-2" onClick={handleSyncModel}>
              <RefreshCw className="w-4 h-4" />
              Sync Model
            </Button>
            <Button variant="outline" className="gap-2" onClick={handleDownloadWeights}>
              <Download className="w-4 h-4" />
              Download Weights
            </Button>
          </div>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="stat-card">
            <CardContent className="p-0">
              <div className="flex items-center justify-between">
                <div>
                  <p className="metric-label">Local Loss</p>
                  <p className="text-3xl font-bold text-primary">{latestMetrics.loss}</p>
                </div>
                <TrendingDown className="w-8 h-8 text-primary opacity-50" />
              </div>
            </CardContent>
          </Card>
          <Card className="stat-card">
            <CardContent className="p-0">
              <div className="flex items-center justify-between">
                <div>
                  <p className="metric-label">Local Accuracy</p>
                  <p className="text-3xl font-bold text-primary">{latestMetrics.accuracy}%</p>
                </div>
                <Activity className="w-8 h-8 text-primary opacity-50" />
              </div>
            </CardContent>
          </Card>
          <Card className="stat-card">
            <CardContent className="p-0">
              <div className="flex items-center justify-between">
                <div>
                  <p className="metric-label">Local Samples</p>
                  <p className="text-3xl font-bold">
                    {bankNode === 'AAPL' ? '2,450' : bankNode === 'PFE' ? '3,120' : '2,890'}
                  </p>
                </div>
                <Database className="w-8 h-8 text-muted-foreground opacity-50" />
              </div>
            </CardContent>
          </Card>
          <Card className="stat-card">
            <CardContent className="p-0">
              <div className="flex items-center justify-between">
                <div>
                  <p className="metric-label">Privacy Status</p>
                  <p className="text-xl font-bold text-primary">Protected</p>
                </div>
                <Lock className="w-8 h-8 text-primary opacity-50" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Local Training Chart */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-primary" />
              Local Training Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trainingData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="epoch" 
                    stroke="hsl(var(--muted-foreground))"
                    tickFormatter={(value) => `Epoch ${value}`}
                  />
                  <YAxis 
                    yAxisId="left"
                    stroke="hsl(var(--muted-foreground))" 
                  />
                  <YAxis 
                    yAxisId="right"
                    orientation="right"
                    stroke="hsl(var(--muted-foreground))"
                    domain={[60, 100]}
                    tickFormatter={(value) => `${value}%`}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Line 
                    yAxisId="left"
                    type="monotone" 
                    dataKey="loss" 
                    name="Loss"
                    stroke={colors.accent}
                    strokeWidth={3}
                    dot={{ fill: colors.accent }}
                  />
                  <Line 
                    yAxisId="right"
                    type="monotone" 
                    dataKey="accuracy" 
                    name="Accuracy %"
                    stroke="hsl(var(--primary))"
                    strokeWidth={3}
                    dot={{ fill: 'hsl(var(--primary))' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Data Status */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5 text-primary" />
              Local Data Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="text-muted-foreground">Data File</span>
                  <span className="font-mono">cleaned_{bankNode}.csv</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="text-muted-foreground">Total Samples</span>
                  <span className="font-mono">
                    {bankNode === 'AAPL' ? '2,450' : bankNode === 'PFE' ? '3,120' : '2,890'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="text-muted-foreground">Fraud Cases</span>
                  <span className="font-mono text-warning">
                    {bankNode === 'AAPL' ? '312' : bankNode === 'PFE' ? '428' : '389'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-muted-foreground">Data Location</span>
                  <span className="flex items-center gap-2 text-primary">
                    <Lock className="w-4 h-4" />
                    Local Only
                  </span>
                </div>
              </div>
              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                <div className="flex items-center gap-3 mb-3">
                  <Lock className="w-5 h-5 text-primary" />
                  <p className="font-medium">Privacy Guarantee</p>
                </div>
                <p className="text-sm text-muted-foreground">
                  Your raw transaction data never leaves this node. Only encrypted, 
                  differentially private gradients are shared with the global server 
                  for model aggregation.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
