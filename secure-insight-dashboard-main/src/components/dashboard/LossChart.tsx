import { TrendingDown } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";

const data = [
  { round: 1, loss: 0.85 },
  { round: 2, loss: 0.62 },
  { round: 3, loss: 0.45 },
  { round: 4, loss: 0.31 },
  { round: 5, loss: 0.18 },
];

export function LossChart() {
  return (
    <div className="glass-card glow-border p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
            <TrendingDown className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Global Model Loss</h2>
            <p className="text-sm text-muted-foreground">Real-time training progress</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold gradient-text">0.18</p>
          <p className="text-xs text-success">↓ 78.8% reduction</p>
        </div>
      </div>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="lossGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(168, 84%, 50%)" stopOpacity={0.4} />
                <stop offset="95%" stopColor="hsl(168, 84%, 50%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(217, 33%, 18%)" />
            <XAxis 
              dataKey="round" 
              stroke="hsl(215, 20%, 55%)" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `R${value}`}
            />
            <YAxis 
              stroke="hsl(215, 20%, 55%)" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
              domain={[0, 1]}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: "hsl(222, 47%, 8%)",
                border: "1px solid hsl(217, 33%, 18%)",
                borderRadius: "0.5rem",
                color: "hsl(210, 40%, 96%)",
              }}
              labelFormatter={(value) => `Round ${value}`}
              formatter={(value: number) => [value.toFixed(3), "Loss"]}
            />
            <Area
              type="monotone"
              dataKey="loss"
              stroke="hsl(168, 84%, 50%)"
              strokeWidth={3}
              fill="url(#lossGradient)"
              dot={{ fill: "hsl(168, 84%, 50%)", strokeWidth: 0, r: 4 }}
              activeDot={{ r: 6, stroke: "hsl(168, 84%, 50%)", strokeWidth: 2, fill: "hsl(222, 47%, 8%)" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
