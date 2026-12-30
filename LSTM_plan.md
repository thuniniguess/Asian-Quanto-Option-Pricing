# LSTM Hyperparameter Tuning Plan

Because Deep Learning models like LSTMs are highly sensitive to their architecture, we cannot simply guess the hyperparameters (like 50 neurons and 20% dropout). For an academic thesis, we must prove *why* we chose the architecture by systematically searching for the best configuration.

## User Review Required

> [!IMPORTANT]
> Neural network training can be computationally expensive. A full Grid Search tests every single combination of parameters. If we have 3 options for `lookback`, 3 for `units`, 3 for `dropout`, and 3 for `batch_size`, that equals **81 separate models** to train.
> 
> To keep the notebook fast but academically rigorous, I propose a targeted "Mini-Grid Search" focusing on the most impactful parameters.

## Proposed Search Space

We will tune the following hyperparameters:
1. **`lookback` (Time Steps):** [10 days, 21 days] -> Does the model need 2 weeks or 1 month of memory?
2. **`units` (Neurons per layer):** [32, 64] -> How complex should the network's "brain" be?
3. **`dropout_rate`:** [0.1, 0.2] -> How much regularization is needed to prevent overfitting on noisy frontier market data?
4. **`batch_size`:** [16, 32] -> How frequently should the network update its weights?

*Total combinations: 2 × 2 × 2 × 2 = 16 models.*

## Proposed Implementation Steps

### 1. Data Preparation Function
Since the `lookback` parameter changes the shape of the input data ($X$) and target data ($Y$), we will create a dynamic data preparation function: `prepare_lstm_data(lookback)`.

### 2. Custom Grid Search Loop
Instead of using complex external wrappers, we will write a transparent Python `for` loop that:
- Iterates through all 16 combinations.
- Builds and compiles the LSTM dynamically.
- Trains the model on the Training Set (with Early Stopping to speed things up).
- Evaluates the Root Mean Squared Error (RMSE) on the Validation Set.
- Logs the results into a Pandas DataFrame so you can literally print the "Leaderboard" in your notebook.

### 3. Final Model Training
Once the loop identifies the single best combination (the one with the lowest Validation RMSE), we will rebuild that specific model, train it fully, and use it for the final volatility forecasting and visualization.

## Open Questions

> [!WARNING]
> Do you approve of this custom "Mini-Grid Search" approach (16 models)? It will likely take around 1 to 2 minutes to run in your Jupyter Notebook. If you want a deeper search, we can add more parameters, but it will take longer to compute.
