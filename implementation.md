# Fix Spec: Asian-Quanto Option Notebook (Quanto-Option.ipynb)

## Goal
Fix methodological and code errors found in a thesis review. Re-run the notebook end to end. Update every markdown claim so it matches the new outputs.

## Rules
1. Never edit text to fit a desired conclusion. If a result is negative or insignificant (e.g. LSTM beats GARCH, jumps change nothing), say so.
2. Every number quoted in markdown must come from a cell output. After the re-run, grep the markdown for numbers (10.82%, 0.1443, 1,074, 60%, etc.) and replace stale ones.
3. Use one random seed policy: a single `draw_shocks()` function whose arrays are reused across all models and scenarios (common random numbers).
4. Keep cached artifacts (`.pkl`, `.keras`, `.json`) but delete the old ones, because they were fit on wrong data. Re-calibrate.
5. Do not remove sections. Replace broken code in place and add new cells where listed.

## Issue list (work in this order)

### P0: data and conventions
**D1. Calendar days instead of trading days** (Sections 1.3, 2, 2.1–2.3, 3.1)
- Problem: the data is reindexed with `freq='D'` and forward-filled. The "1,074 observations" are calendar days (28 Jun 2023 to 5 Jun 2026). Weekends and holidays become fake 0% returns. This inflates "zero-return %", and `√252` understates σ by ~17%.
- Fix: keep only weekday sessions that exist in the stock files, then ffill only across genuine non-trading gaps. Never create weekend rows. Compute `ANN = n_sessions / years` and use `√ANN` everywhere instead of the hard-coded 252.
- Accept: no weekend index values; printed session count (~750); the zero-return % table is recomputed; every stat table now shows both overall σ and σ on non-zero days.

**D2. FX quote convention and sign of ρ** (Sections 3.2, 4, 5, all engines)
- Problem: ρ is computed against the official rate quoted KHR per USD. The quanto drift needs the FX rate as payoff currency per asset currency, i.e. USD per KHR. The sign is flipped.
- Fix: define `FXU = -log_return(KHR per USD)` (equivalently log of USD per KHR). Compute ρ and σ_X from `FXU`. Add a markdown cell deriving: `mu* = r_KHR − ρ σ_S σ_X`, discount at r_USD, with a one-line convention statement. Remove the phrase "foreign risk-free rate" from the drift description and fix the "Q^f" label.
- Accept: conventions stated once in markdown; code comment at every use of ρ.

**D3. Asynchronous trading bias in ρ** (Section 3.2)
- Fix: add a table comparing daily vs weekly-return correlation per stock. Add a note on the Epps effect and which ρ is used downstream (state it).

### P1: model correctness
**M1. GARCH volatility is decoupled from the price shock** (`simulate_garch_paths`, `master_monte_carlo_engine`)
- Problem: `garch_fit.model.simulate()` draws its own innovations, while price uses a separate `Z_S`. σ_t never reacts to the shock that moved the stock. It also runs a 10,000-iteration Python loop (~69 s).
- Fix: implement the recursion inline, vectorized over paths, inside the time loop:
  `h_{t+1} = omega + alpha * h_t * Z_t^2 + beta * h_t` (with `ε_t = σ_t Z_t`), using the same `Z_t` that updates the price. Start from the current conditional variance `h_now` (last fitted value), not from a burn-in draw. Delete `simulate_garch_paths` and the monkey patch.
- Accept: a unit test showing Corr(σ_{t+1}², Z_t²) > 0 across paths; the run takes seconds.

**M2. Merton jump-diffusion is claimed but not implemented**
- Fix: add Poisson jumps to the engine. Calibrate by flagging returns beyond 3 robust sigmas (MAD-based, on non-zero days) → `lam` (per year), `muJ`, `sgJ`. Fit GARCH on the winsorized (diffusive) returns only, to avoid double-counting. Add the compensator `lam*kappa` with `kappa = exp(muJ + 0.5 sgJ²) − 1` to the drift so the discounted stock stays a martingale under Q (adjusted for quanto).
- Add a sensitivity table for the jump threshold (2.5, 3, 4 sigmas).
- Add a markdown note: the CSX ±10% daily price limit truncates returns. Normal innovations and Merton jumps do not respect it; list this as a model limitation.

**M3. Devaluation scenario is missing; quanto effect is numerically ~0**
- Problem: σ_X ≈ 0.9% and ρ ≈ −0.06 make the quanto adjustment about 0.006%. The thesis premise (FX risk) lives in regime-break risk, which a diffusion cannot represent.
- Fix: add an FX event as a joint jump (stock and FX jump together): params `lam`, `jX` (log USD/KHR move, e.g. 4000→5000), `jS` (stock jump). The Q-drift gets the extra term `−lam*(exp(jS)−1)*(exp(jX)−1)` and the compensator for the stock jump. Mark all event parameters as assumptions in markdown, and run a grid over `lam`.
- Add a markdown paragraph that explicitly states: under pure diffusion the quanto adjustment is negligible; the product's value is protection against a devaluation event.

**M4. Stress test cannot detect effects** (Section 8)
- Problems: 5,000 paths give ~2% SE, while the ρ shock moves the price by <0.1%. The seed is set after the Vasicek/GARCH draws, so each scenario uses different randomness. The "2x vol shock" patch also hits FX vol. ρ=0.9 with 0.9% FX vol is not a currency crisis.
- Fix: all scenarios use identical shocks (common random numbers). Report % change and the paired standard error of the difference. Flag any change smaller than 2× its paired SE as "not significant". Replace the "correlation shock" with the devaluation event from M3, and keep ρ=0.9 as a separate row. Scenario list: base, spot −30%, stock vol ×2 (stock only), ρ=0.9, devaluation, combined.

**M5. Vasicek calibration is unreliable** (Section 6.1)
- Problem: the long-run mean α̂ = 7.81% is far above the 2016–2026 sample mean, and β̂ = 0.06 means a half-life of ~11 years, so α is barely identified. P-measure parameters are used for discounting.
- Fix: parametric bootstrap (500 reps) of (α, β, σ) and report 95% CIs. Compute the 6-month zero-coupon bond price under α̂, the sample mean, and the CI ends, and compare to the flat `exp(-r0*T)`. Use the sample mean as α in the main run, and keep α̂ as a robustness case. Add a markdown note that this is P-measure calibration and that no market price of risk or curve fit was done. If the bond prices agree to 4 decimals, write that stochastic rates are immaterial at a 6-month horizon.
- Also remove the duplicated calibration code in the Vasicek cell (it runs twice) and the hard-coded `rf = 0.0376`. Use the fetched `rf_spot` everywhere.

### P2: validation
**V1. Monte Carlo is never validated against closed forms** (Sections 4–5)
- Fix: add a validation cell:
  (a) MC European call vs closed-form quanto BSM;
  (b) MC discrete geometric Asian call vs the exact formula (M = ln S0 + (μ − σ²/2)·T·(n+1)/(2n), V = σ²·T·(n+1)(2n+1)/(6n²));
  (c) arithmetic Asian with the geometric Asian as a control variate. Report the SE before and after.
- Accept: (a) and (b) within 2 SE of the closed form. Use the control-variate estimator as the headline Asian price.

**V2. The "backtest" tests nothing** (Section 5 backtest cells)
- Problem: the realized average equals S0 for 8 of 11 stocks (flat prices), and the ~0.75% "MAPE" is only the Q-drift. It compares a Q mean to a P realization and tests the mean only.
- Fix: replace with a rolling-origin test per stock: for each origin (every 21 sessions with ≥126 sessions of history), calibrate on history only, simulate under P (real-world drift = historical mean, or zero), and compute the PIT percentile of the realized 6-month arithmetic average. Report the PIT histogram and a KS test against uniform, plus coverage of the 50% and 90% intervals. State plainly that the sample is short and PITs overlap (autocorrelated). Keep the old table only if renamed "mean sanity check (not a validation)".
- Add a markdown note that flat price paths contradict GBM.

**V3. No attribution of what each model layer adds** (Section 7)
- Problem: GBM $0.0379 vs master $0.0413 is +9%, but constant σ is 10.82% vs GARCH long-run σ of 12.06% (+11%). The difference is probably a vol-level effect.
- Fix: ablation table with a paired difference and paired SE per step:
  1 GBM constant σ (historical) → 2 GBM constant σ (GARCH long-run) → 3 + coupled GARCH → 4 + jumps → 5 + Vasicek.
  Only describe a layer as "adding value" if its step is significant. Report GARCH persistence (α+β) and state that low persistence (~0.6) means weak clustering.

### P3: model comparison and business case
**C1. GARCH vs LSTM comparison is invalid** (Sections 6.3, 6.4, FX showdown)
- Problems:
  - GARCH is scored with in-sample conditional vol (fit on the full sample); LSTM is out-of-sample.
  - Test set doubles as validation and tuning set.
  - The "champion" is retrained with raw variance and MSE, not the log-variance and asymmetric loss used in the grid search.
  - The winner is picked by `if garch_corr > lstm_corr`.
  - The markdown table (LSTM RMSE 0.1483) contradicts the printed output (0.1383), and LSTM wins RMSE and QLIKE in the printed output.
- Fix: time-ordered train/val/test (60/20/20). GARCH parameters fit on train only, then frozen and applied to the test set for true one-step-ahead variance. LSTM hyperparameters are chosen on validation only, and the final test is used once. Compare on QLIKE and MSE of variance against squared returns. Do not use correlation or RMSE of |r|·√252. Add a Diebold–Mariano test with HAC variance. Do this for both ABC and FX.
- Writing rule: if DM p > 0.05, state "no significant difference" and justify GARCH on parsimony and interpretability, not on forecast accuracy.

**B1. Business case bugs** (Section 9)
- Problems: `sigma_S`, `rho_SX` are stale ABC globals used to price CGSM. Premium uses T=1 while other parts use 0.5. The payout treats the whole portfolio as converted at 4,000, which is a currency forward, not a call.
- Fix: calibrate CGSM's own σ, ρ. Compare three real strategies across a grid of stock moves (−20/0/+20%) and KHR/USD (4000, 4200, 4500, 5000): unhedged; KHR/USD forward hedge on principal; stock + quanto put (premium paid, payoff `X̄·max(S0 − S_T, 0)·N`). Report P&L for each. State the trade-off: the quanto put protects the stock leg at a fixed rate, but FX exposure on gains remains; the forward hedges the principal but not the gains.
- Remove "currency trap" and "net saved" wording.

**B2. Writer's view / hedgeability** (new section)
- Add: simulate under P and report the unhedged short position's payoff distribution: mean, 99% VaR, 99% ES, and ES as a multiple of the premium. Add a markdown paragraph: CSX has no shorting and no derivatives market, so the Q price is a model-implied reference value and not an arbitrage price; the writer needs a risk charge.

### P4: cleanup
- Hard-coded `rd = 0.03` (no KHR risk-free curve exists): keep it, mark it as an assumption, add a price table at rd = 0%, 3%, 6%.
- Fix the typo "3.76%%", unify "Model 1/Model 4" labels, delete the dead code (`prepare_lstm_data` if unused, the duplicated Vasicek block, unused imports).
- Add `requirements.txt`, and set seeds for numpy, tensorflow/torch.
- Add a final "Limitations" markdown cell listing: 3-year sample with no devaluation episode; jump/devaluation parameters assumed; Normal innovations vs ±10% limit; P-measure calibration; no transaction costs or bid-ask spread; one stock demonstrated in detail (run ABC, CGSM, and one high-vol name such as JSL).

## Definition of done
- [ ] Notebook runs top to bottom with a fresh kernel and no cached model files.
- [ ] No weekend dates in the index; ANN is computed, not hard-coded.
- [ ] MC vs closed-form checks (V1) pass within 2 SE.
- [ ] Ablation (V3) and stress (M4) tables show paired SEs and significance flags.
- [ ] Every number in markdown matches an output cell.
- [ ] A short `CHANGELOG.md` lists each fixed ID (D1…P4), the cell changed, and the old vs new key results (σ, ρ, call price, put price, premium).
- [ ] Anything that could not be fixed is listed under "Open items" with a reason.