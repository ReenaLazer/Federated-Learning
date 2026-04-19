import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Building2, Server } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth, BankNode } from '@/contexts/AuthContext';

const bankNodes: { id: BankNode; name: string; color: string }[] = [
  { id: 'AAPL', name: 'AAPL Bank', color: 'from-blue-500 to-blue-600' },
  { id: 'PFE', name: 'PFE Bank', color: 'from-purple-500 to-purple-600' },
  { id: 'KO', name: 'KO Bank', color: 'from-red-500 to-red-600' },
];

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<'admin' | 'client' | null>(null);

  const handleAdminLogin = () => {
    login('admin');
    navigate('/');
  };

  const handleClientLogin = (bankNode: BankNode) => {
    login('client', bankNode);
    navigate('/client-dashboard');
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-8">
      {/* Background Grid */}
      <div 
        className="fixed inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(hsl(var(--primary)) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
              <Shield className="w-10 h-10 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl font-bold mb-2">
            <span className="gradient-text">FedFraud</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Secure Federated Financial Intelligence Platform
          </p>
        </div>

        {!selectedRole ? (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Admin Login */}
            <Card className="glass-card-hover cursor-pointer group" onClick={() => setSelectedRole('admin')}>
              <CardHeader className="text-center pb-4">
                <div className="mx-auto p-4 rounded-xl bg-primary/10 border border-primary/20 mb-4 group-hover:bg-primary/20 transition-colors">
                  <Server className="w-12 h-12 text-primary" />
                </div>
                <CardTitle className="text-2xl">Global Server</CardTitle>
                <CardDescription className="text-base">
                  Access the central aggregation server and global model management
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    View all connected bank nodes
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Monitor global model training
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Manage FedProx aggregation
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Client Login */}
            <Card className="glass-card-hover cursor-pointer group" onClick={() => setSelectedRole('client')}>
              <CardHeader className="text-center pb-4">
                <div className="mx-auto p-4 rounded-xl bg-accent/10 border border-accent/20 mb-4 group-hover:bg-accent/20 transition-colors">
                  <Building2 className="w-12 h-12 text-accent" />
                </div>
                <CardTitle className="text-2xl">Bank Node</CardTitle>
                <CardDescription className="text-base">
                  Access individual bank node training and local metrics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    View local training progress
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    Monitor local data status
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    Download global model weights
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        ) : selectedRole === 'admin' ? (
          <Card className="glass-card max-w-md mx-auto">
            <CardHeader className="text-center">
              <div className="mx-auto p-4 rounded-xl bg-primary/10 border border-primary/20 mb-4">
                <Server className="w-10 h-10 text-primary" />
              </div>
              <CardTitle>Global Server Access</CardTitle>
              <CardDescription>
                Authenticate as the central aggregation server administrator
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                <p className="text-sm text-muted-foreground mb-1">Server Address</p>
                <p className="font-mono text-sm">172.16.100.100:8080</p>
              </div>
              <Button 
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" 
                onClick={handleAdminLogin}
              >
                Connect to Server
              </Button>
              <Button 
                variant="ghost" 
                className="w-full"
                onClick={() => setSelectedRole(null)}
              >
                ← Back
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card className="glass-card max-w-md mx-auto">
            <CardHeader className="text-center">
              <div className="mx-auto p-4 rounded-xl bg-accent/10 border border-accent/20 mb-4">
                <Building2 className="w-10 h-10 text-accent" />
              </div>
              <CardTitle>Select Bank Node</CardTitle>
              <CardDescription>
                Choose your bank node to access local training metrics
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {bankNodes.map((bank) => (
                <Button
                  key={bank.id}
                  variant="outline"
                  className="w-full justify-start h-auto p-4 hover:border-primary/50"
                  onClick={() => handleClientLogin(bank.id)}
                >
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${bank.color} flex items-center justify-center mr-4`}>
                    <Building2 className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="font-medium">{bank.name}</p>
                    <p className="text-xs text-muted-foreground">cleaned_{bank.id}.csv</p>
                  </div>
                </Button>
              ))}
              <Button 
                variant="ghost" 
                className="w-full mt-4"
                onClick={() => setSelectedRole(null)}
              >
                ← Back
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground mt-12">
          Secure Federated Learning with Differential Privacy (Opacus) • FedProx Aggregation
        </p>
      </div>
    </div>
  );
}
