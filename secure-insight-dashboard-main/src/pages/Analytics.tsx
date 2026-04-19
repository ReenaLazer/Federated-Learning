import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  BarChart3, 
  TrendingDown, 
  Clock, 
  Database
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';

const lossComparisonData = [
  { round: 1, global: 0.85, aapl: 0.92, pfe: 0.88, ko: 0.79 },
  { round: 2, global: 0.62, aapl: 0.71, pfe: 0.65, ko: 0.58 },
  { round: 3, global: 0.45, aapl: 0.52, pfe: 0.48, ko: 0.42 },
  { round: 4, global: 0.31, aapl: 0.38, pfe: 0.34, ko: 0.29 },
  { round: 5, global: 0.18, aapl: 0.24, pfe: 0.21, ko: 0.16 },
];

const clientParticipationData = [
  { 
    client: 'AAPL Bank', 
    ip: '172.16.100.110',
    latency: '45ms',
    samples: 2450,
    rounds: 5,
    lastUpdate: '2 min ago',
    contribution: 28
  },
  { 
    client: 'PFE Bank', 
    ip: '172.16.100.111',
    latency: '52ms',
    samples: 3120,
    rounds: 5,
    lastUpdate: '1 min ago',
    contribution: 35
  },
  { 
    client: 'KO Bank', 
    ip: '172.16.100.112',
    latency: '38ms',
    samples: 2890,
    rounds: 5,
    lastUpdate: '3 min ago',
    contribution: 32
  },
];

const accuracyData = [
  { round: 1, accuracy: 78.2 },
  { round: 2, accuracy: 83.5 },
  { round: 3, accuracy: 87.8 },
  { round: 4, accuracy: 90.1 },
  { round: 5, accuracy: 92.4 },
];

export default function Analytics() {
  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
              <BarChart3 className="w-6 h-6 text-primary" />
            </div>
            Analytics
          </h1>
          <p className="text-muted-foreground mt-1">Detailed training metrics and client participation</p>
        </div>

        {/* Loss Comparison Chart */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-primary" />
              Global vs Local Loss Comparison
            </CardTitle>
            <CardDescription>
              Compare the global model loss against individual client losses over training rounds
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lossComparisonData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="round" 
                    stroke="hsl(var(--muted-foreground))"
                    tickFormatter={(value) => `R${value}`}
                  />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="global" 
                    name="Global"
                    stroke="hsl(var(--primary))" 
                    strokeWidth={3}
                    dot={{ fill: 'hsl(var(--primary))' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="aapl" 
                    name="AAPL"
                    stroke="hsl(210 100% 60%)" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="pfe" 
                    name="PFE"
                    stroke="hsl(270 70% 60%)" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="ko" 
                    name="KO"
                    stroke="hsl(0 70% 60%)" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Accuracy Chart */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary" />
              Model Accuracy Over Rounds
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={accuracyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="round" 
                    stroke="hsl(var(--muted-foreground))"
                    tickFormatter={(value) => `Round ${value}`}
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))" 
                    domain={[70, 100]}
                    tickFormatter={(value) => `${value}%`}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                    formatter={(value: number) => [`${value}%`, 'Accuracy']}
                  />
                  <Bar 
                    dataKey="accuracy" 
                    fill="hsl(var(--primary))"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Client Participation Table */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5 text-primary" />
              Client Participation
            </CardTitle>
            <CardDescription>
              Detailed breakdown of each client's contribution to the federated learning process
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Client</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">IP Address</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Latency</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Samples</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Rounds</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Last Update</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Contribution</th>
                  </tr>
                </thead>
                <tbody>
                  {clientParticipationData.map((client, index) => (
                    <tr key={index} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                      <td className="py-4 px-4 font-medium">{client.client}</td>
                      <td className="py-4 px-4 font-mono text-sm text-muted-foreground">{client.ip}</td>
                      <td className="py-4 px-4">
                        <span className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          {client.latency}
                        </span>
                      </td>
                      <td className="py-4 px-4">{client.samples.toLocaleString()}</td>
                      <td className="py-4 px-4">{client.rounds}/5</td>
                      <td className="py-4 px-4 text-muted-foreground">{client.lastUpdate}</td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-primary rounded-full"
                              style={{ width: `${client.contribution}%` }}
                            />
                          </div>
                          <span className="text-sm font-mono">{client.contribution}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
