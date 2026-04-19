import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Crosshair, 
  AlertTriangle, 
  CheckCircle2,
  Loader2,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Activity
} from 'lucide-react';
import { toast } from 'sonner';

interface PredictionResult {
  probability: number;
  isFraud: boolean;
  confidence: string;
  riskFactors: string[];
}

export default function FraudSimulator() {
  const [formData, setFormData] = useState({
    amount: '',
    volume: '',
    openPrice: '',
    closePrice: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setResult(null);

    // Simulate API call to the global model
    setTimeout(() => {
      const amount = parseFloat(formData.amount) || 0;
      const volume = parseFloat(formData.volume) || 0;
      const openPrice = parseFloat(formData.openPrice) || 0;
      const closePrice = parseFloat(formData.closePrice) || 0;
      
      // Mock fraud detection logic based on patterns
      const priceChange = Math.abs(closePrice - openPrice) / openPrice;
      const amountRisk = amount > 50000 ? 0.3 : amount > 10000 ? 0.15 : 0.05;
      const volumeRisk = volume > 10000 ? 0.25 : volume > 5000 ? 0.1 : 0.03;
      const priceRisk = priceChange > 0.1 ? 0.35 : priceChange > 0.05 ? 0.15 : 0.02;
      
      const baseProbability = amountRisk + volumeRisk + priceRisk;
      const probability = Math.min(0.95, Math.max(0.05, baseProbability + (Math.random() * 0.1)));
      
      const riskFactors: string[] = [];
      if (amount > 50000) riskFactors.push('High transaction amount');
      if (volume > 10000) riskFactors.push('Unusual trading volume');
      if (priceChange > 0.1) riskFactors.push('Significant price volatility');
      if (probability > 0.5 && riskFactors.length === 0) riskFactors.push('Pattern matches known fraud signature');

      setResult({
        probability: Math.round(probability * 100),
        isFraud: probability > 0.5,
        confidence: probability > 0.8 ? 'High' : probability > 0.5 ? 'Medium' : 'Low',
        riskFactors,
      });
      
      setIsLoading(false);
      
      if (probability > 0.5) {
        toast.warning('⚠️ Suspicious transaction detected!');
      } else {
        toast.success('✓ Transaction appears legitimate');
      }
    }, 2000);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <div className="p-2 rounded-lg bg-warning/10 border border-warning/20">
              <Crosshair className="w-6 h-6 text-warning" />
            </div>
            Fraud Prediction Simulator
          </h1>
          <p className="text-muted-foreground mt-1">
            Test transactions against the Global Federated Model
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Form */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Transaction Details</CardTitle>
              <CardDescription>
                Enter transaction parameters to evaluate fraud probability
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="amount" className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-muted-foreground" />
                      Amount ($)
                    </Label>
                    <Input
                      id="amount"
                      type="number"
                      placeholder="50000"
                      value={formData.amount}
                      onChange={(e) => handleInputChange('amount', e.target.value)}
                      className="bg-secondary/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="volume" className="flex items-center gap-2">
                      <Activity className="w-4 h-4 text-muted-foreground" />
                      Volume
                    </Label>
                    <Input
                      id="volume"
                      type="number"
                      placeholder="15000"
                      value={formData.volume}
                      onChange={(e) => handleInputChange('volume', e.target.value)}
                      className="bg-secondary/50"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="openPrice" className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-muted-foreground" />
                      Open Price ($)
                    </Label>
                    <Input
                      id="openPrice"
                      type="number"
                      placeholder="145.50"
                      value={formData.openPrice}
                      onChange={(e) => handleInputChange('openPrice', e.target.value)}
                      className="bg-secondary/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="closePrice" className="flex items-center gap-2">
                      <TrendingDown className="w-4 h-4 text-muted-foreground" />
                      Close Price ($)
                    </Label>
                    <Input
                      id="closePrice"
                      type="number"
                      placeholder="142.30"
                      value={formData.closePrice}
                      onChange={(e) => handleInputChange('closePrice', e.target.value)}
                      className="bg-secondary/50"
                    />
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full gap-2 bg-warning hover:bg-warning/90 text-warning-foreground"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Analyzing with Global Model...
                    </>
                  ) : (
                    <>
                      <Crosshair className="w-4 h-4" />
                      Predict Fraud Probability
                    </>
                  )}
                </Button>
              </form>

              {/* Sample Transactions */}
              <div className="mt-6 pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground mb-3">Try sample transactions:</p>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setFormData({
                      amount: '75000',
                      volume: '12500',
                      openPrice: '150.00',
                      closePrice: '128.50',
                    })}
                  >
                    High Risk
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setFormData({
                      amount: '5000',
                      volume: '2000',
                      openPrice: '145.00',
                      closePrice: '146.20',
                    })}
                  >
                    Low Risk
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setFormData({
                      amount: '25000',
                      volume: '8000',
                      openPrice: '142.00',
                      closePrice: '135.00',
                    })}
                  >
                    Medium Risk
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          <Card className={`glass-card transition-all duration-500 ${
            result 
              ? result.isFraud 
                ? 'border-destructive/50' 
                : 'border-primary/50'
              : ''
          }`}>
            <CardHeader>
              <CardTitle>Prediction Result</CardTitle>
              <CardDescription>
                Fraud probability based on the federated global model
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex flex-col items-center justify-center py-16">
                  <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
                  <p className="text-muted-foreground">Querying Global Model...</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Aggregated from 3 bank nodes using FedProx
                  </p>
                </div>
              ) : result ? (
                <div className="space-y-6">
                  {/* Main Result */}
                  <div className={`p-6 rounded-xl text-center ${
                    result.isFraud 
                      ? 'bg-destructive/10 border border-destructive/30' 
                      : 'bg-primary/10 border border-primary/30'
                  }`}>
                    {result.isFraud ? (
                      <AlertTriangle className="w-16 h-16 text-destructive mx-auto mb-4" />
                    ) : (
                      <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-4" />
                    )}
                    <p className={`text-4xl font-bold mb-2 ${
                      result.isFraud ? 'text-destructive' : 'text-primary'
                    }`}>
                      {result.probability}%
                    </p>
                    <p className="text-lg font-medium">
                      {result.isFraud ? 'FRAUD DETECTED' : 'LEGITIMATE'}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Confidence: {result.confidence}
                    </p>
                  </div>

                  {/* Risk Factors */}
                  {result.riskFactors.length > 0 && (
                    <div>
                      <p className="text-sm font-medium mb-3">Risk Factors Identified:</p>
                      <ul className="space-y-2">
                        {result.riskFactors.map((factor, index) => (
                          <li key={index} className="flex items-center gap-2 text-sm">
                            <AlertTriangle className="w-4 h-4 text-warning flex-shrink-0" />
                            <span>{factor}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Model Info */}
                  <div className="p-4 rounded-lg bg-secondary/30 text-sm">
                    <p className="text-muted-foreground mb-2">Model Information:</p>
                    <div className="space-y-1 font-mono text-xs">
                      <p>Version: Global Model v4.0</p>
                      <p>Training Rounds: 5/5 Complete</p>
                      <p>Privacy: ε=1.1, δ=1e-5</p>
                      <p>Aggregation: FedProx (μ=0.01)</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                  <Crosshair className="w-12 h-12 mb-4 opacity-50" />
                  <p>Enter transaction details to analyze</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
