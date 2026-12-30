```mermaid
graph TD
    %% Phase 1
    subgraph Phase 1: Problem Definition & Baseline
        A[Step 1: European Option Pricing<br>Black-Scholes with Quanto Drift] -->|Fails in illiquid markets| B[Step 2: Transition to Asian Option<br>Averaging smooths manipulation risk]
    end

    %% Phase 2
    subgraph Phase 2: Static Parameter Simulations
        B --> C[Monte Carlo Simulation: GBM<br>Assumes constant vol & smooth paths]
        B --> D[Monte Carlo Simulation: MJD<br>Injects random jumps to capture tail risk]
    end

    %% Phase 3
    subgraph Phase 3: Dynamic Modeling
        C -->|Assumption Flaw:<br>Parameters aren't constant| E{Step 3: Stochastic Modeling}
        D -->|Assumption Flaw:<br>Parameters aren't constant| E
        
        E --> F[Interest Rate Model<br>Vasicek Mean-Reversion]
        
        E --> G[Volatility Model Selection]
        G --> H[Time Series: GARCH 1,1]
        G --> I[Deep Learning: LSTM]
        H --> J((Compare &<br>Select Best))
        I --> J
    end

    %% Phase 4
    subgraph Phase 4: The Master Engine & Risk Analysis
        J -->|Best Volatility Model| K[Step 4: Master Monte Carlo Engine<br>Dynamic Asian-Quanto Simulation]
        F -->|Stochastic Rates| K
        
        K --> L[Step 5: Sensitivity & Risk Analysis]
        L -.-> M[Scenario 1: Market Crash]
        L -.-> N[Scenario 2: Volatility Shock]
        L -.-> O[Scenario 3: Correlation Spike]
        L -.-> P[Scenario 4: The Perfect Storm]
    end

    %% Styling
    classDef primary fill:#00796B,stroke:#004D40,stroke-width:2px,color:white;
    classDef secondary fill:#0288D1,stroke:#01579B,stroke-width:2px,color:white;
    classDef dynamic fill:#F57C00,stroke:#E65100,stroke-width:2px,color:white;
    classDef master fill:#6A1B9A,stroke:#4A148C,stroke-width:3px,color:white;
    classDef risk fill:#D32F2F,stroke:#B71C1C,stroke-width:2px,color:white;

    class A,B primary;
    class C,D secondary;
    class E,F,G,H,I,J dynamic;
    class K master;
    class L,M,N,O,P risk;
```
