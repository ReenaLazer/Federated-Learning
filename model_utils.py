import torch
import torch.nn as nn

class FinancialBrain(nn.Module):
    def __init__(self):
        super(FinancialBrain, self).__init__()
        # Input: 5 features (Open, High, Low, Close, Volume)
        self.fc = nn.Sequential(
            nn.Linear(5, 64),
            nn.ReLU(),
            nn.Linear(64, 32),
            nn.ReLU(),
            nn.Linear(32, 1) # Predicting the 'Close' price
        )

    def forward(self, x):
        return self.fc(x)