import * as Papa from 'papaparse';

const GOOGLE_SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/1enfz77BMokEbft3kr-7e9EX1X9jQ5cN4/export?format=csv";

export async function fetchHistoricalData(): Promise<any[]> {
  return new Promise((resolve, reject) => {
    Papa.parse(GOOGLE_SHEET_CSV_URL, {
      download: true,
      header: true,
      dynamicTyping: true,
      complete: (results) => {
        resolve(results.data);
      },
      error: (error) => {
        reject(error);
      }
    });
  });
}

export function cleanNumber(val: any): number | null {
  if (val === null || val === undefined) return null;
  if (typeof val === 'number') return isNaN(val) ? null : val;
  if (typeof val === 'string') {
    const cleaned = val.replace(/,/g, '').trim();
    if (!cleaned) return null;
    const num = parseFloat(cleaned);
    return isNaN(num) ? null : num;
  }
  return null;
}

export function calculateParameters(data: any[], targetStock: string) {
  if (!data || data.length < 2) return null;

  const stockColumn = `${targetStock}_Closing Price`;
  const fxColumn = "Official Exchange Rate";

  // Find latest official FX rate first
  let latestFx = 4085;
  for (let i = data.length - 1; i >= 0; i--) {
    const fxVal = cleanNumber(data[i][fxColumn]);
    if (fxVal && fxVal > 0) {
      latestFx = fxVal;
      break;
    }
  }

  // Calculate annual FX volatility from all available clean FX returns
  const fxReturns: number[] = [];
  for (let i = 1; i < data.length; i++) {
    const todayFx = cleanNumber(data[i][fxColumn]);
    const yestFx = cleanNumber(data[i-1][fxColumn]);
    if (todayFx && yestFx && todayFx > 0 && yestFx > 0) {
      fxReturns.push(Math.log(todayFx / yestFx));
    }
  }

  let meanFxRet = 0;
  let varFx = 0;
  if (fxReturns.length > 1) {
    meanFxRet = fxReturns.reduce((a, b) => a + b, 0) / fxReturns.length;
    for (let i = 0; i < fxReturns.length; i++) {
      const dev = fxReturns[i] - meanFxRet;
      varFx += dev * dev;
    }
    varFx /= (fxReturns.length - 1);
  }
  const stdFx = Math.sqrt(varFx);
  const sigmaX = stdFx > 0 ? stdFx * Math.sqrt(252) : 0.0088;

  // Find the most recent valid stock price S0
  let S0 = 0;
  for (let i = data.length - 1; i >= 0; i--) {
    const sVal = cleanNumber(data[i][stockColumn]);
    if (sVal && sVal > 0) {
      S0 = sVal;
      break;
    }
  }

  // Align stock and FX returns
  const stockReturns: number[] = [];
  const alignedFxReturns: number[] = [];
  
  for (let i = 1; i < data.length; i++) {
    const todayStock = cleanNumber(data[i][stockColumn]);
    const yestStock = cleanNumber(data[i-1][stockColumn]);
    const todayFx = cleanNumber(data[i][fxColumn]);
    const yestFx = cleanNumber(data[i-1][fxColumn]);
    
    if (todayStock && yestStock && todayFx && yestFx && todayStock > 0 && yestStock > 0 && todayFx > 0 && yestFx > 0) {
      stockReturns.push(Math.log(todayStock / yestStock));
      alignedFxReturns.push(Math.log(todayFx / yestFx));
    }
  }

  // Fallback for stocks missing from Google Sheet (e.g. PCG)
  if (stockReturns.length < 5 || S0 === 0) {
    const fallbackS0 = targetStock === 'PCG' ? 1500 : (S0 > 0 ? S0 : 2000);
    return {
      sigmaS: 0.185, // 18.5% annualized baseline volatility
      sigmaX,
      rhoSX: 0.02,
      S0: fallbackS0,
      latestFx,
      isEstimated: true
    };
  }

  const meanStockRet = stockReturns.reduce((a, b) => a + b, 0) / stockReturns.length;
  const meanAlignedFx = alignedFxReturns.reduce((a, b) => a + b, 0) / alignedFxReturns.length;
  
  let varStock = 0, covar = 0;
  for (let i = 0; i < stockReturns.length; i++) {
    const devStock = stockReturns[i] - meanStockRet;
    const devFx = alignedFxReturns[i] - meanAlignedFx;
    varStock += devStock * devStock;
    covar += devStock * devFx;
  }
  
  varStock /= (stockReturns.length - 1);
  covar /= (stockReturns.length - 1);
  
  const stdStock = Math.sqrt(varStock);
  const rhoSX = (stdStock > 0 && stdFx > 0) ? (covar / (stdStock * stdFx)) : 0;
  const sigmaS = stdStock * Math.sqrt(252);

  return { sigmaS, sigmaX, rhoSX, S0, latestFx, isEstimated: false };
}
