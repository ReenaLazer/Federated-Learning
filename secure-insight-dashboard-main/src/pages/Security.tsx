import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  Shield, 
  Lock, 
  Unlock, 
  Eye, 
  EyeOff, 
  Database,
  Server,
  ArrowRight,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { useState } from 'react';

const privacyFeatures = [
  {
    title: 'Differential Privacy (Opacus)',
    description: 'Adds calibrated noise to gradients to prevent inference attacks',
    enabled: true,
    params: [
      { label: 'Epsilon (ε)', value: '1.1' },
      { label: 'Delta (δ)', value: '1e-5' },
      { label: 'Max Grad Norm', value: '1.0' },
    ],
  },
  {
    title: 'Secure Aggregation',
    description: 'Encrypted gradient aggregation using FedProx protocol',
    enabled: true,
    params: [
      { label: 'Proximal Term (μ)', value: '0.01' },
      { label: 'Encryption', value: 'TLS 1.3' },
    ],
  },
  {
    title: 'Data Isolation',
    description: 'Raw data never leaves client nodes',
    enabled: true,
    params: [
      { label: 'Data Location', value: 'Client Only' },
      { label: 'Network Transfer', value: 'Gradients Only' },
    ],
  },
];

const dataFlowItems = [
  { label: 'Raw Transaction Data', location: 'Client', shared: false },
  { label: 'Local Model Weights', location: 'Client', shared: false },
  { label: 'Gradient Updates', location: 'Encrypted', shared: true },
  { label: 'Differential Privacy Noise', location: 'Client', shared: false },
  { label: 'Aggregated Model', location: 'Server', shared: true },
];

export default function Security() {
  const [showDetails, setShowDetails] = useState(true);

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            Security & Privacy Vault
          </h1>
          <p className="text-muted-foreground mt-1">
            Complete overview of privacy-preserving mechanisms in FedFraud
          </p>
        </div>

        {/* Privacy Status Banner */}
        <Card className="glass-card border-primary/30 bg-primary/5">
          <CardContent className="py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-4 rounded-xl bg-primary/20 border border-primary/30">
                  <Lock className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Privacy Mode: ACTIVE</h2>
                  <p className="text-muted-foreground">
                    All privacy-preserving mechanisms are currently enabled
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Privacy Budget Used</p>
                <p className="text-3xl font-bold text-primary">1.1 / 3.0 ε</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Privacy Features */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {privacyFeatures.map((feature, index) => (
            <Card key={index} className="glass-card">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <div className={`p-2 rounded-lg ${feature.enabled ? 'bg-primary/10' : 'bg-destructive/10'}`}>
                    {feature.enabled ? (
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    ) : (
                      <XCircle className="w-5 h-5 text-destructive" />
                    )}
                  </div>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    feature.enabled 
                      ? 'bg-primary/10 text-primary' 
                      : 'bg-destructive/10 text-destructive'
                  }`}>
                    {feature.enabled ? 'ENABLED' : 'DISABLED'}
                  </span>
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {feature.params.map((param, idx) => (
                    <div key={idx} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{param.label}</span>
                      <span className="font-mono text-primary">{param.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Data Flow Visualization */}
        <Card className="glass-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Database className="w-5 h-5 text-primary" />
                  Data Flow Visualization
                </CardTitle>
                <CardDescription>
                  See exactly what data stays on client nodes vs. what is shared
                </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Show Details</span>
                <Switch checked={showDetails} onCheckedChange={setShowDetails} />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="relative">
              {/* Visual Flow */}
              <div className="flex items-center justify-between mb-8">
                <div className="text-center">
                  <div className="p-4 rounded-xl bg-secondary border border-border mx-auto w-fit">
                    <Database className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <p className="mt-2 font-medium">Client Node</p>
                  <p className="text-xs text-muted-foreground">Raw Data Stays Here</p>
                </div>
                
                <div className="flex-1 flex items-center justify-center px-8">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <div className="h-px w-16 bg-border" />
                    <Lock className="w-5 h-5 text-primary" />
                    <span className="text-xs">Encrypted Gradients</span>
                    <ArrowRight className="w-5 h-5" />
                    <div className="h-px w-16 bg-border" />
                  </div>
                </div>

                <div className="text-center">
                  <div className="p-4 rounded-xl bg-primary/10 border border-primary/30 mx-auto w-fit">
                    <Server className="w-8 h-8 text-primary" />
                  </div>
                  <p className="mt-2 font-medium">Global Server</p>
                  <p className="text-xs text-muted-foreground">Aggregation Only</p>
                </div>
              </div>

              {/* Data Items Table */}
              {showDetails && (
                <div className="border border-border rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-secondary/50">
                        <th className="text-left py-3 px-4 text-sm font-medium">Data Type</th>
                        <th className="text-left py-3 px-4 text-sm font-medium">Location</th>
                        <th className="text-left py-3 px-4 text-sm font-medium">Shared with Server</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dataFlowItems.map((item, index) => (
                        <tr key={index} className="border-t border-border">
                          <td className="py-3 px-4 font-medium">{item.label}</td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 rounded-full text-xs ${
                              item.location === 'Client' 
                                ? 'bg-secondary text-foreground'
                                : item.location === 'Encrypted'
                                ? 'bg-primary/10 text-primary'
                                : 'bg-accent/10 text-accent'
                            }`}>
                              {item.location}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            {item.shared ? (
                              <div className="flex items-center gap-2 text-primary">
                                <Eye className="w-4 h-4" />
                                <span className="text-sm">Yes (Encrypted)</span>
                              </div>
                            ) : (
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <EyeOff className="w-4 h-4" />
                                <span className="text-sm">No</span>
                              </div>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Opacus Implementation */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-primary" />
              Opacus Implementation Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-secondary/30 rounded-lg p-4 font-mono text-sm overflow-x-auto">
              <pre className="text-muted-foreground">
{`# Privacy Engine Configuration
from opacus import PrivacyEngine

privacy_engine = PrivacyEngine(
    model,
    batch_size=64,
    sample_size=len(train_dataset),
    alphas=[1 + x / 10.0 for x in range(1, 100)],
    noise_multiplier=0.5,
    max_grad_norm=1.0,
)

# Resulting Privacy Guarantee
epsilon = 1.1
delta = 1e-5
# (ε, δ)-differential privacy achieved`}
              </pre>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
