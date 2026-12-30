/**
 * Generates a standard normal random variable using the Box-Muller transform.
 */
export function boxMullerRandom(): number {
  let u = 0, v = 0;
  while (u === 0) u = Math.random(); // Converting [0,1) to (0,1)
  while (v === 0) v = Math.random();
  return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

export interface PricingResult {
  optionPriceUsd: number;
  optionPriceKhr: number;
  standardErrorUsd: number;
  ciLowerUsd: number;
  ciUpperUsd: number;
  muStar: number;
  expectedAsianAverage: number;
  exerciseProbability: number;
  moneynessRatio: number;
  moneynessCategory: 'ITM' | 'ATM' | 'OTM';
  nSteps: number;
  paths: number[][];
  chartPaths: any[];
}

/**
 * Asian-Quanto Option Pricing Engine using Monte Carlo Simulation (Geometric Brownian Motion).
 * 
 * - Underlying asset: CSX Stock (denominated in domestic currency KHR).
 * - Fixed Guaranteed FX Rate: xBarKHRperUSD (e.g. 4,000 KHR per USD).
 * - Asian feature: Arithmetic average of stock prices over fixing dates.
 * - Quanto feature: Drift adjusted for stock-FX correlation: mu* = rd - (rhoSX * sigmaS * sigmaX).
 * - Discounting: Back to present value using foreign risk-free rate rf (USD).
 */
export function monteCarloAsianQuantoGBM(
  S0: number,
  K: number,
  T: number,
  rd: number,
  rf: number,
  sigmaS: number,
  sigmaX: number,
  rhoSX: number,
  xBarKHRperUSD: number = 4000.0,
  nPaths: number = 400000,
  nSteps?: number,
  optionType: 'call' | 'put' = 'call'
): PricingResult {
  // Scale daily fixing steps dynamically with maturity (e.g., 252 steps per year), capped between 30 and 252
  const steps = nSteps || Math.max(30, Math.min(252, Math.round(T * 252)));
  const dt = T / steps;
  
  // 1. Quanto-Adjusted Drift under the foreign risk-neutral measure
  const muStar = rd - (rhoSX * sigmaS * sigmaX);
  
  // 2. Pre-computed GBM drift and volatility step
  const drift = (muStar - 0.5 * sigmaS * sigmaS) * dt;
  const vol = sigmaS * Math.sqrt(dt);

  // Conversion factor from KHR to USD
  const fxMultiplier = xBarKHRperUSD > 0 ? (1.0 / xBarKHRperUSD) : (1.0 / 4000.0);

  const numSamplePaths = 12;
  const samplePaths: number[][] = [];
  let sumPayoffsUsd = 0;
  let sumSqDiscountedPayoffs = 0;
  let sumExpectedAvg = 0;
  let exercisedCount = 0;
  const discountFactor = Math.exp(-rf * T);

  // 3. Monte Carlo Simulation Loop
  for (let i = 0; i < nPaths; i++) {
    const recordPath = i < numSamplePaths;
    const path: number[] = recordPath ? new Array(steps + 1) : [];
    if (recordPath) path[0] = S0;

    let currentS = S0;
    let sumS = 0;

    for (let t = 1; t <= steps; t++) {
      const z = boxMullerRandom();
      currentS = currentS * Math.exp(drift + vol * z);
      sumS += currentS;
      if (recordPath) path[t] = currentS;
    }

    if (recordPath) samplePaths.push(path);

    const averageT = sumS / steps;
    sumExpectedAvg += averageT;

    // Asian Payoff in KHR
    let payoffKhr = 0;
    if (optionType === 'call') {
      payoffKhr = Math.max(averageT - K, 0);
    } else {
      payoffKhr = Math.max(K - averageT, 0);
    }

    if (payoffKhr > 0) {
      exercisedCount++;
    }

    // Convert payoff to USD using predetermined guaranteed FX rate xBar
    const payoffUsd = payoffKhr * fxMultiplier;
    sumPayoffsUsd += payoffUsd;

    const discountedPayoff = payoffUsd * discountFactor;
    sumSqDiscountedPayoffs += discountedPayoff * discountedPayoff;
  }

  // 4. Present value discounting
  const meanPayoffUsd = sumPayoffsUsd / nPaths;
  const optionPriceUsd = discountFactor * meanPayoffUsd;
  const optionPriceKhr = optionPriceUsd * xBarKHRperUSD;
  const expectedAsianAverage = sumExpectedAvg / nPaths;
  const exerciseProbability = exercisedCount / nPaths;

  // 5. Standard Error and 95% Confidence Interval
  const meanDiscounted = optionPriceUsd;
  const meanSqDiscounted = sumSqDiscountedPayoffs / nPaths;
  const variance = Math.max(0, (meanSqDiscounted - meanDiscounted * meanDiscounted) * (nPaths / (nPaths - 1)));
  const seUsd = Math.sqrt(variance) / Math.sqrt(nPaths);
  const ciLowerUsd = Math.max(0, optionPriceUsd - 1.96 * seUsd);
  const ciUpperUsd = optionPriceUsd + 1.96 * seUsd;

  // Moneyness evaluation
  const moneynessRatio = S0 > 0 ? (K / S0) : 1;
  let moneynessCategory: 'ITM' | 'ATM' | 'OTM' = 'ATM';
  const diffPct = Math.abs(K - S0) / S0;

  if (diffPct <= 0.01) {
    moneynessCategory = 'ATM';
  } else if (optionType === 'call') {
    moneynessCategory = K < S0 ? 'ITM' : 'OTM';
  } else {
    moneynessCategory = K > S0 ? 'ITM' : 'OTM';
  }

  // 6. Generate decimated path data for charting (20 time slices)
  const numChartPoints = 20;
  const chartPaths: any[] = [];
  for (let pIdx = 0; pIdx <= numChartPoints; pIdx++) {
    const stepIdx = Math.min(steps, Math.round((pIdx / numChartPoints) * steps));
    const timeT = (stepIdx / steps) * T;
    const timeLabel = pIdx === 0 ? 'Today' : `${timeT.toFixed(2)} Y`;
    
    const row: any = {
      step: timeLabel,
      strike: Math.round(K),
      expectedAsianAvg: Math.round(expectedAsianAverage),
    };

    samplePaths.forEach((path, pathNumber) => {
      row[`path_${pathNumber}`] = Math.round(path[stepIdx] || S0);
    });

    chartPaths.push(row);
  }

  return {
    optionPriceUsd,
    optionPriceKhr,
    standardErrorUsd: seUsd,
    ciLowerUsd,
    ciUpperUsd,
    muStar,
    expectedAsianAverage,
    exerciseProbability,
    moneynessRatio,
    moneynessCategory,
    nSteps: steps,
    paths: samplePaths,
    chartPaths
  };
}

/**
 * Chunked Async Monte Carlo Simulation for 400,000 paths.
 * Feeds progress to the Dinosaur runner animation!
 */
export async function monteCarloAsianQuantoGBMAsync(
  S0: number,
  K: number,
  T: number,
  rd: number,
  rf: number,
  sigmaS: number,
  sigmaX: number,
  rhoSX: number,
  xBarKHRperUSD: number = 4000.0,
  nPaths: number = 400000,
  nSteps?: number,
  optionType: 'call' | 'put' = 'call',
  onProgress?: (progressPct: number, pathsDone: number) => void
): Promise<PricingResult> {
  const steps = nSteps || Math.max(30, Math.min(252, Math.round(T * 252)));
  const dt = T / steps;
  const muStar = rd - (rhoSX * sigmaS * sigmaX);
  const drift = (muStar - 0.5 * sigmaS * sigmaS) * dt;
  const vol = sigmaS * Math.sqrt(dt);
  const fxMultiplier = xBarKHRperUSD > 0 ? (1.0 / xBarKHRperUSD) : (1.0 / 4000.0);
  const discountFactor = Math.exp(-rf * T);

  const numSamplePaths = 12;
  const samplePaths: number[][] = [];
  let sumPayoffsUsd = 0;
  let sumSqDiscountedPayoffs = 0;
  let sumExpectedAvg = 0;
  let exercisedCount = 0;

  const numBatches = 8;
  const batchSize = Math.floor(nPaths / numBatches);

  for (let b = 0; b < numBatches; b++) {
    const isFirstBatch = b === 0;
    const pathsInThisBatch = b === numBatches - 1 ? (nPaths - b * batchSize) : batchSize;

    for (let i = 0; i < pathsInThisBatch; i++) {
      const recordPath = isFirstBatch && i < numSamplePaths;
      const path: number[] = recordPath ? new Array(steps + 1) : [];
      if (recordPath) path[0] = S0;

      let currentS = S0;
      let sumS = 0;

      for (let t = 1; t <= steps; t++) {
        const z = boxMullerRandom();
        currentS = currentS * Math.exp(drift + vol * z);
        sumS += currentS;
        if (recordPath) path[t] = currentS;
      }

      if (recordPath) samplePaths.push(path);

      const averageT = sumS / steps;
      sumExpectedAvg += averageT;

      let payoffKhr = 0;
      if (optionType === 'call') {
        payoffKhr = Math.max(averageT - K, 0);
      } else {
        payoffKhr = Math.max(K - averageT, 0);
      }

      if (payoffKhr > 0) exercisedCount++;

      const payoffUsd = payoffKhr * fxMultiplier;
      sumPayoffsUsd += payoffUsd;

      const discountedPayoff = payoffUsd * discountFactor;
      sumSqDiscountedPayoffs += discountedPayoff * discountedPayoff;
    }

    const currentPaths = Math.min(nPaths, (b + 1) * batchSize);
    const progressPct = Math.round(((b + 1) / numBatches) * 100);
    if (onProgress) {
      onProgress(progressPct, currentPaths);
    }

    // Yield control so the dinosaur runner animation renders smoothly
    await new Promise((resolve) => setTimeout(resolve, 140));
  }

  const meanPayoffUsd = sumPayoffsUsd / nPaths;
  const optionPriceUsd = discountFactor * meanPayoffUsd;
  const optionPriceKhr = optionPriceUsd * xBarKHRperUSD;
  const expectedAsianAverage = sumExpectedAvg / nPaths;
  const exerciseProbability = exercisedCount / nPaths;

  const meanDiscounted = optionPriceUsd;
  const meanSqDiscounted = sumSqDiscountedPayoffs / nPaths;
  const variance = Math.max(0, (meanSqDiscounted - meanDiscounted * meanDiscounted) * (nPaths / (nPaths - 1)));
  const seUsd = Math.sqrt(variance) / Math.sqrt(nPaths);
  const ciLowerUsd = Math.max(0, optionPriceUsd - 1.96 * seUsd);
  const ciUpperUsd = optionPriceUsd + 1.96 * seUsd;

  const moneynessRatio = S0 > 0 ? (K / S0) : 1;
  let moneynessCategory: 'ITM' | 'ATM' | 'OTM' = 'ATM';
  const diffPct = Math.abs(K - S0) / S0;

  if (diffPct <= 0.01) {
    moneynessCategory = 'ATM';
  } else if (optionType === 'call') {
    moneynessCategory = K < S0 ? 'ITM' : 'OTM';
  } else {
    moneynessCategory = K > S0 ? 'ITM' : 'OTM';
  }

  const numChartPoints = 20;
  const chartPaths: any[] = [];
  for (let pIdx = 0; pIdx <= numChartPoints; pIdx++) {
    const stepIdx = Math.min(steps, Math.round((pIdx / numChartPoints) * steps));
    const timeT = (stepIdx / steps) * T;
    const timeLabel = pIdx === 0 ? 'Today' : `${timeT.toFixed(2)} Y`;
    
    const row: any = {
      step: timeLabel,
      strike: Math.round(K),
      expectedAsianAvg: Math.round(expectedAsianAverage),
    };

    samplePaths.forEach((path, pathNumber) => {
      row[`path_${pathNumber}`] = Math.round(path[stepIdx] || S0);
    });

    chartPaths.push(row);
  }

  return {
    optionPriceUsd,
    optionPriceKhr,
    standardErrorUsd: seUsd,
    ciLowerUsd,
    ciUpperUsd,
    muStar,
    expectedAsianAverage,
    exerciseProbability,
    moneynessRatio,
    moneynessCategory,
    nSteps: steps,
    paths: samplePaths,
    chartPaths
  };
}
