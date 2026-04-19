import flwr as fl
from model_utils import FinancialBrain

strategy = fl.server.strategy.FedProx(
    proximal_mu=0.1,        
    fraction_fit=1.0,         
    min_fit_clients=1,        
    min_available_clients=1, 
)

if __name__ == "__main__":
    print(" GLOBAL FINANCIAL SERVER STARTING...")
    fl.server.start_server(
        server_address="0.0.0.0:8888", 
        config=fl.server.ServerConfig(num_rounds=5),
        strategy=strategy,
    )