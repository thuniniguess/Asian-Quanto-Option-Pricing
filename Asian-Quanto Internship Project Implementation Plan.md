# Asian-Quanto Internship Project: Implementation Plan

Oct 9, 2026 · @Phalthunin

## Data cleaning is fine as is

The missing FX values are in the 2000s and your sample starts in 2023, so they do not affect your results. Add three prints so you can say so with numbers:

- Sessions kept after the FX join
- Sessions dropped by the FX join (expect zero or very few)
- Sessions per year (about 245)

The plan has two parts. **Part A** proves the engine on the PDF's generic case. **Part B** applies it to CSX.

## Fix these first

Three problems in the current notebook will undermine everything after them.

1. **The ABC GARCH fit is broken.** The parameter table shows α+β = 1.0000 and a long-run volatility of 17,976,431%. Your own ARCH-LM table also says ABC has no ARCH effect (p > 0.05), so ABC is the wrong stock to showcase GARCH. Use CGSM, GTI, JSL, PEPC or PPAP, which all show clustering. CGSM also fits the business case.
2. **Cells 41–45 are old duplicates** of the diagnostics, engine, ablation and calibration. Run top to bottom, they overwrite your new results. Delete them, then use Restart & Run All.
3. **Text does not match code.** Cell 0 starts with a leftover AI preamble ("Here is the completely revised…"). Cell 12 describes an FX calendar reindex and forward-fill that cell 13 never runs. Rewrite both to describe what you actually did.

## Step 1: Data and EDA (mostly done)

The work exists; the wording needs tightening.

- Say in the text that "zero return" means an unchanged close, not necessarily no trade.
- Report ρ with its uncertainty. With about 740 daily returns the 95% band is roughly ±0.07, and with about 150 weekly returns roughly ±0.16. So ρ ≈ +0.06 is barely distinguishable from zero.
- Do not write "proves" or "strictly covariance-stationary". Say ADF rejects and KPSS fails to reject. KPSS p = 0.100 is the table's upper limit, not an exact value.

## Step 2: Part A, validate the engine on the PDF base case

Use the PDF's base case: S0 = 100, K = 100, r = 5%, σ = 20%, T = 1, m = 12, N = 50,000. Your engine proves itself here before it touches CSX data.

- Check that the simulated mean of S\_T matches S0·e^(rT).
- The Monte Carlo European call must match Black-Scholes within 2 SE.
- The Monte Carlo geometric Asian must match the exact formula within 2 SE.
- Check the ordering: geometric ≤ arithmetic ≤ European.
- Produce the PDF's required outputs: 10 simulated paths; tables for N (1k to 100k), m (4, 12, 52, 252) and σ (10–40%); arithmetic vs geometric; and a base-case table with SE and 95% CI.
- Write short answers to the PDF's 10 discussion questions.

## Step 3: Part B benchmark

Price the closed-form quanto European call for your chosen stock, then check the Monte Carlo against it.

- Use ρ against USD per KHR, drift r\_KHR − ρσ\_Sσ\_X, and discount at r\_USD.
- Monte Carlo with fixed parameters must match the closed form within 2 SE.

## Step 4: Coupled GARCH

GARCH belongs only on a stock where ARCH-LM rejects, and the coupling has to be real.

- Fit on raw returns. You can drop the winsorizing now that jumps are out. Check α+β < 1 and compare the long-run volatility to the sample volatility. If persistence is 0.99 or higher, say so and do not use the long-run number.
- "Coupled" means the variance update uses the same Z that moved the price, and the FX shock is correlated with it. Your `Z_X = ρ·Z_S + …` already does this.
- Change the engine to also return per-path discounted payoffs. You need them for paired standard errors.
- FX GARCH: price with it and with a constant σ\_X. Expect no difference beyond noise, and report that as a finding, not a failure.

## Step 5: Compare results

Price five models with common random numbers. Rows 3 and 4 separate a volatility-level effect from a clustering effect.

| # | Model                          | What the step isolates           |
| - | ------------------------------ | -------------------------------- |
| 1 | European GBM                   | Baseline                         |
| 2 | Asian GBM at historical σ     | Effect of averaging              |
| 3 | Asian GBM at GARCH long-run σ | Volatility level                 |
| 4 | Asian with asset GARCH         | Clustering, compared with row 3  |
| 5 | Asian with asset and FX GARCH  | FX dynamics, compared with row 4 |

Call a change real only if it exceeds 2 paired SE.

## Step 6: Stress tests

The PDF has sensitivity analyses, not stress tests, so those tables belong in Step 2. Run these three real stress tests here, all on the same model as the base case.

- **Spot −30%.** Test the put, because the ATM call goes to about $0 and says nothing.
- **Volatility ×2.** Run it on the same model as the base, not on a different one.
- **ρ sweep from −0.5 to +0.5.** The price should be nearly flat, which shows the diffusion-only quanto effect is tiny.

## Step 7: Business case (CGSM)

Compare three real strategies on the same stock and horizon.

- Use CGSM's own σ and ρ, and the same horizon as the option.
- Strategies: unhedged, a KHR/USD forward, and stock plus quanto put.
- Report premium as % of capital, expected USD P&L, and the 5% worst case (CVaR).
- Use an explicit FX grid (4,000 to 5,000) labeled as scenarios, not forecasts, because your model has almost no FX movement.
- Your earlier version treated the whole portfolio as converted at 4,000 and called it an option payout. That is a forward, so fix it.

## Step 8: Six assert checks

Use plain `assert` cells in the notebook, not a test framework.

- [ ] No weekend dates in the index
- [ ] ANN is between 240 and 250
- [ ] Monte Carlo European call matches Black-Scholes within 2 SE
- [ ] Monte Carlo geometric Asian matches the exact formula within 2 SE
- [ ] Simulated mean of S\_T is close to S0·e^(rT)
- [ ] GARCH α+β < 1

## Optional but strong: the manipulation test (30 minutes)

Raise the last close by 5% and compare the payoff change for the European and the Asian option. Asian should move about 1/m as much. It is the only direct evidence for your "illiquidity hedge" claim.

## Limitations slide

- No jumps. Jumps are out of the main model, but keep your jump table as evidence: it shows how often stocks hit the ±10% limit, and the model ignores that limit.
- No devaluation event, so the quanto adjustment is about 0.006% under diffusion.
- r\_d = 3% is an assumption.
- Real-world parameters are used under the risk-neutral measure, with no risk premium.
- There is no one to write or hedge the option.
- Only three years of data.




Yes, being honest about CGSM is the right call, and you can continue. Here is how I’d do it.

**What to do**

* **CGSM:** use constant volatility (σ = 17.26%) and state why. It gets the first two comparison rows only (European GBM and Asian GBM). Row 3 needs a GARCH long-run volatility, which CGSM doesn’t have. The business case can use it as is.
* **JSL:** run the full five-row comparison, since it’s the only stock where GARCH is well-identified.
* **Same code, two stocks.** Show one comparison table with a CGSM column and a JSL column. It’s cheap, because the engine takes parameters as inputs, and the story is clean: GARCH only adds something where it can be estimated.
* **Check the ω units.** JSL’s ω = 0.82175 is in %² because you multiplied returns by 100. Divide by 10,000 before it goes into the engine.

**Where that write-up overreaches** (I’d tone these down):

* “The only stock on the entire exchange” is too strong. You tested 5 candidates. Say “of the five stocks tested, only JSL gave a well-identified fit.”
* “Zero returns cause the boundary fit” is a hypothesis. You have 5 stocks, and JSL also differs in volatility and shock size. Say “consistent with”.
* “Goldmine” and “publishable” are too much. This is a clear, honest finding for an internship project, and that is enough.
* 35.82% against 33.99% is a gap of about 5%. It’s a good fit, not a perfect one.
* Your earlier text said ARCH-LM “rejects static variance in favor of GARCH” for CGSM, GTI, PEPC and PPAP. A rejection on zero-heavy data may only reflect runs of unchanged prices, not real volatility clustering. Soften that sentence too.

**Suggested wording for the notebook:**

> “ARCH-LM rejects homoskedasticity for several illiquid stocks, but GARCH(1,1) is only well-identified for JSL (α+β = 0.84, ω > 0, long-run vol 35.8% vs sample 34.0%). For CGSM, GTI, PEPC and PPAP the fit hits the IGARCH boundary (α+β = 1, ω ≈ 0), consistent with many zero-return sessions. We therefore use constant volatility for CGSM and demonstrate GARCH on JSL.”

**Optional check (10 minutes).** Refit GTI and PEPC on non-zero sessions only. If persistence drops below 1, that supports the zero-return explanation. Present it as a diagnostic, not a proof.

Want the code that runs the engine on both stocks with one table?
