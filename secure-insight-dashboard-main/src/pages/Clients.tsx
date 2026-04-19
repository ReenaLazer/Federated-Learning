import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Server, 
  RefreshCw, 
  Download, 
  Activity,
  Wifi,
  WifiOff,
  Clock,
  Database,
  Cpu
} from 'lucide-react';
import { toast } from 'sonner';

const clientNodes = [
  {
    id: 'AAPL',
    name: 'AAPL Bank',
    ip: '172.16.100.110',
    port: 8081,
    status: 'connected',
    cpu: 45,
    memory: 62,
    dataFile: 'cleaned_AAPL.csv',
    samples: 2450,
    lastSync: '2 min ago',
    localLoss: 0.24,
    localAccuracy: 91.2,
  },
  {
    id: 'PFE',
    name: 'PFE Bank',
    ip: '172.16.100.111',
    port: 8082,
    status: 'connected',
    cpu: 38,
    memory: 55,
    dataFile: 'cleaned_PFE.csv',
    samples: 3120,
    lastSync: '1 min ago',
    localLoss: 0.21,
    localAccuracy: 93.1,
  },
  {
    id: 'KO',
    name: 'KO Bank',
    ip: '172.16.100.112',
    port: 8083,
    status: 'connected',
    cpu: 52,
    memory: 48,
    dataFile: 'cleaned_KO.csv',
    samples: 2890,
    lastSync: '3 min ago',
    localLoss: 0.16,
    localAccuracy: 94.5,
  },
];

export default function Clients() {
  const [refreshing, setRefreshing] = useState<string | null>(null);

  const handleForceUpdate = (clientId: string) => {
    setRefreshing(clientId);
    toast.info(`Forcing global model update to ${clientId}...`);
    
    setTimeout(() => {
      setRefreshing(null);
      toast.success(`${clientId} Bank: Global model weights updated successfully`);
    }, 2000);
  };

  const handleDownloadWeights = (clientId: string) => {
    toast.info(`Preparing weight download for ${clientId}...`);
    setTimeout(() => {
      toast.success(`Global model weights downloaded: model_v4_${clientId.toLowerCase()}.pt`);
    }, 1500);
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
                <Server className="w-6 h-6 text-primary" />
              </div>
              Client Nodes
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage and monitor connected bank nodes
            </p>
          </div>
          <Button 
            variant="outline" 
            className="gap-2"
            onClick={() => {
              toast.info('Broadcasting global model to all nodes...');
              setTimeout(() => toast.success('All nodes updated successfully'), 2000);
            }}
          >
            <RefreshCw className="w-4 h-4" />
            Sync All Nodes
          </Button>
        </div>

        {/* Server Status */}
        <Card className="glass-card border-primary/30">
          <CardContent className="py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-primary/20">
                  <Server className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Global Server</p>
                  <p className="text-sm text-muted-foreground font-mono">172.16.100.100:8080</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Connected Clients</p>
                  <p className="text-2xl font-bold text-primary">3/3</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Model Version</p>
                  <p className="text-2xl font-bold">v4.0</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Client Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {clientNodes.map((client) => (
            <Card key={client.id} className="glass-card">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${
                      client.id === 'AAPL' ? 'bg-blue-500/20' :
                      client.id === 'PFE' ? 'bg-purple-500/20' : 'bg-red-500/20'
                    }`}>
                      <Database className={`w-5 h-5 ${
                        client.id === 'AAPL' ? 'text-blue-400' :
                        client.id === 'PFE' ? 'text-purple-400' : 'text-red-400'
                      }`} />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{client.name}</CardTitle>
                      <CardDescription className="font-mono text-xs">
                        {client.ip}:{client.port}
                      </CardDescription>
                    </div>
                  </div>
                  <div className={`flex items-center gap-2 px-2 py-1 rounded-full ${
                    client.status === 'connected' 
                      ? 'bg-primary/10 text-primary' 
                      : 'bg-destructive/10 text-destructive'
                  }`}>
                    {client.status === 'connected' ? (
                      <Wifi className="w-3 h-3" />
                    ) : (
                      <WifiOff className="w-3 h-3" />
                    )}
                    <span className="text-xs font-medium capitalize">{client.status}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Metrics */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 rounded-lg bg-secondary/50">
                    <div className="flex items-center gap-2 text-muted-foreground mb-1">
                      <Cpu className="w-4 h-4" />
                      <span className="text-xs">CPU</span>
                    </div>
                    <p className="text-lg font-mono">{client.cpu}%</p>
                  </div>
                  <div className="p-3 rounded-lg bg-secondary/50">
                    <div className="flex items-center gap-2 text-muted-foreground mb-1">
                      <Activity className="w-4 h-4" />
                      <span className="text-xs">Memory</span>
                    </div>
                    <p className="text-lg font-mono">{client.memory}%</p>
                  </div>
                </div>

                {/* Data Info */}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Data File</span>
                    <span className="font-mono">{client.dataFile}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Samples</span>
                    <span className="font-mono">{client.samples.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Local Loss</span>
                    <span className="font-mono text-primary">{client.localLoss}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Local Accuracy</span>
                    <span className="font-mono text-primary">{client.localAccuracy}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" /> Last Sync
                    </span>
                    <span>{client.lastSync}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 gap-2"
                    onClick={() => handleForceUpdate(client.id)}
                    disabled={refreshing === client.id}
                  >
                    <RefreshCw className={`w-4 h-4 ${refreshing === client.id ? 'animate-spin' : ''}`} />
                    Force Update
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 gap-2"
                    onClick={() => handleDownloadWeights(client.id)}
                  >
                    <Download className="w-4 h-4" />
                    Weights
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
