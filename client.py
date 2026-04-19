import flwr as fl
import torch
import pandas as pd
from torch.utils.data import DataLoader, TensorDataset
from opacus import PrivacyEngine
from model_utils import FinancialBrain
SERVER_IP = "127.0.0.1"
DATA_FILE = "cleaned_AAPL.csv" 

class BankClient(fl.client.NumPyClient):
    def __init__(self):
        self.model = FinancialBrain()
        self.optimizer = torch.optim.Adam(self.model.parameters(), lr=0.001)
        
        # Load the cleaned data
        df = pd.read_csv(DATA_FILE, index_col='Date')
        X = torch.tensor(df.values, dtype=torch.float32)
        y = torch.tensor(df['Close'].values, dtype=torch.float32).view(-1, 1)
        
        dataset = TensorDataset(X, y)
        self.train_loader = DataLoader(dataset, batch_size=32)
        self.privacy_engine = PrivacyEngine()
        self.model, self.optimizer, self.train_loader = self.privacy_engine.make_private(
            module=self.model,
            optimizer=self.optimizer,
            data_loader=self.train_loader,
            noise_multiplier=1.1,
            max_grad_norm=1.0,
        )

    def get_parameters(self, config):
        return [val.cpu().numpy() for _, val in self.model.state_dict().items()]

    def fit(self, parameters, config):
        print("Local training started...") 
        params_dict = zip(self.model.state_dict().keys(), parameters)
        state_dict = {k: torch.tensor(v) for k, v in params_dict}
        self.model.load_state_dict(state_dict, strict=False)
        self.model.train()
        
        for epoch in range(3): 
            running_loss = 0.0
            for texts, labels in self.train_loader:
                self.optimizer.zero_grad()
                loss = torch.nn.MSELoss()(self.model(texts), labels)
                loss.backward()
                self.optimizer.step()
                running_loss += loss.item()
            print(f"Epoch {epoch+1} complete. Loss: {running_loss/len(self.train_loader):.4f}") # ADD THIS
        
        return self.get_parameters(config={}), len(self.train_loader.dataset), {}

if __name__ == "__main__":
    fl.client.start_numpy_client(server_address=f"{SERVER_IP}:8888", client=BankClient())