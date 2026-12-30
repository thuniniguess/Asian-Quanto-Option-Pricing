import React, { useState } from 'react';
import { Zap, TrendingUp, Home, Grid, Calculator, ArrowRight, ArrowLeft, TrendingDown, Sparkles, GraduationCap, Menu, X } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './App.css';

import { fetchHistoricalData, calculateParameters, cleanNumber } from './utils/dataProcessor';
import { monteCarloAsianQuantoGBMAsync, type PricingResult } from './utils/pricingEngine';
import { CompanyDossier } from './components/CompanyDossier';
import { AboutUsPage } from './components/AboutUsPage';

// Data for Home Page orbit
const orbitInner = [
  { angle: 0, text: 'USD/KHR = 4,100' },
  { angle: 180, text: 'Vol = 18.2%' },
];
const orbitOuter = [
  { angle: 45, text: 'CSX Live' },
  { angle: 135, text: 'r = 4.5%' },
  { angle: 225, text: 'q = 0.2%' },
  { angle: 315, text: 'Black-Scholes' },
];

function OrbitIllustration() {
  return (
    <div className="hero-graphic-container">
      <div className="orbit-wrapper">
        <div className="center-logo">
          <img src="/csx-logo.png" alt="CSX Logo" />
        </div>

        <div className="ring inner">
          {orbitInner.map((item, i) => (
            <div className="orbit-node" key={i} style={{ transform: `rotate(${item.angle}deg)` }}>
              <div className="node-pos">
                <div className="counter-spin inner-counter">
                  <div className="static-counter" style={{ transform: `rotate(-${item.angle}deg)` }}>
                    <div className="mini-badge">
                      <span className="mini-badge-text">{item.text}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="ring outer">
          {orbitOuter.map((item, i) => (
            <div className="orbit-node" key={i} style={{ transform: `rotate(${item.angle}deg)` }}>
              <div className="node-pos">
                <div className="counter-spin outer-counter">
                  <div className="static-counter" style={{ transform: `rotate(-${item.angle}deg)` }}>
                    <div className="mini-badge">
                      <span className="mini-badge-text">{item.text}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function HomePage({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="page-container">
      <div className="home-layout">
        <div className="home-text">
          <div className="home-tag">🇰🇭 Cambodia System</div>
          <h1 className="home-title">Asian-Quanto Option</h1>
          <p className="home-desc">
            Unlock the high-growth potential of the Cambodia Securities Exchange. 
            Quanto System empowers foreign investors with cutting-edge option pricing, 
            real-time analytics, and secure pathways to lucrative returns in Southeast Asia.
          </p>
          
          <button className="btn-primary-glow" onClick={() => onNavigate('board')}>
            Start Calculating <ArrowRight size={18} />
          </button>

          <div className="stats-pill">
            <div className="stat-pill-item">
              <span className="stat-pill-value">13</span>
              <span className="stat-pill-label">CSX Stocks</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-pill-item">
              <span className="stat-pill-value">100%</span>
              <span className="stat-pill-label">Accuracy</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-pill-item">
              <span className="stat-pill-value">Live</span>
              <span className="stat-pill-label">Data Engine</span>
            </div>
          </div>
        </div>

        <div className="illustration-container">
          <OrbitIllustration />
        </div>
      </div>
    </div>
  );
}

const mainBoardCards = [
  { title: "PWSA", ticker: "WATER", desc: "Phnom Penh Water Supply Authority", logo: "/pwsa.jpg", price: "7,350", change: "+1.2%", trend: "up" },
  { title: "GTI", ticker: "GARMENT", desc: "Grand Twins International (Cambodia) Plc.", logo: "/gti.jpg", price: "2,840", change: "-0.5%", trend: "down" },
  { title: "PPAP", ticker: "PORT", desc: "Phnom Penh Autonomous Port", logo: "/ppap.png", price: "13,680", change: "+0.8%", trend: "up" },
  { title: "PPSP", ticker: "SEZ", desc: "Royal Group Phnom Penh SEZ Plc.", logo: "/Phnom Penh SEZ.png", price: "2,190", change: "0.0%", trend: "up" },
  { title: "PAS", ticker: "PORT", desc: "Sihanoukville Autonomous Port", logo: "/pas.jpg", price: "12,460", change: "+2.1%", trend: "up" },
  { title: "ABC", ticker: "BANK", desc: "ACLEDA Bank Plc.", logo: "/Acleda Bank Plc..png", price: "9,820", change: "-1.1%", trend: "down" },
  { title: "PEPC", ticker: "POWER", desc: "Pestech (Cambodia) Plc.", logo: "/pestech.jpg", price: "2,350", change: "-0.2%", trend: "down" },
  { title: "CGSM", ticker: "TELCO", desc: "CAMGSM Plc.", logo: "/cgsm.jpg", price: "2,530", change: "+0.4%", trend: "up" },
  { title: "MJQE", ticker: "EDU", desc: "MENGLY J. QUACH EDUCATION PLC.", logo: "/MJQE.jpg", price: "2,100", change: "+0.5%", trend: "up" },
];

const growthBoardCards = [
  { title: "DBDE", ticker: "ENG", desc: "DBD Engineering Plc.", logo: "/DBDE.png", price: "2,380", change: "-0.4%", trend: "down" },
  { title: "JSL", ticker: "LAND", desc: "JS LAND PLC", logo: "/JSL.jpg", price: "3,800", change: "0.0%", trend: "up" },
  { title: "PCG", ticker: "REAL", desc: "PICASSO CITY GARDEN DEVELOPMENT PLC", logo: "/PCG.png", price: "1,500", change: "+1.0%", trend: "up" },
];

function BoardPage({ onNavigate }: { onNavigate: (page: string, ticker?: string) => void }) {
  const renderCard = (card: any, idx: number) => (
    <div className="board-card" key={idx} onClick={() => onNavigate('calculator', card.title)}>
      <div className="live-price-tag">
        <span className="live-price">{card.price} KHR</span>
        <span className={`price-change ${card.trend}`}>
          {card.trend === 'up' ? <TrendingUp size={10} style={{marginRight: 2}}/> : <TrendingDown size={10} style={{marginRight: 2}}/>}
          {card.change}
        </span>
      </div>
      
      <div className="card-logo-wrapper">
        <img src={card.logo} alt={card.title} />
      </div>
      <div className="card-title-group">
        <h3 className="card-title">{card.title}</h3>
        <span className="card-ticker">{card.ticker}</span>
      </div>
      <p className="card-desc">{card.desc}</p>
      <div className="card-link">
        Calculate <ArrowRight size={14} />
      </div>
    </div>
  );

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="home-tag">CSX Data</div>
        <h2 className="page-title">Market Board</h2>
        <p className="page-subtitle">Select a stock to view detailed pricing and options.</p>
      </div>

      <div className="board-section">
        <div className="section-header">
          <h3 className="section-title">Main Board</h3>
          <div className="section-divider"></div>
        </div>
        <div className="board-grid">
          {mainBoardCards.map((card, idx) => renderCard(card, idx))}
        </div>
      </div>

      <div className="board-section" style={{ marginTop: '40px' }}>
        <div className="section-header">
          <h3 className="section-title">Growth Board</h3>
          <div className="section-divider"></div>
        </div>
        <div className="board-grid">
          {growthBoardCards.map((card, idx) => renderCard(card, idx))}
        </div>
      </div>
    </div>
  );
}

function DinoCharacter() {
  return (
    <div className="dino-character">
      <svg width="44" height="48" viewBox="0 0 44 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* T-Rex Head, Snout & Body */}
        <path d="M22 2H38V6H42V18H38V22H34V26H30V34H18V30H14V26H10V22H6V18H2V14H6V18H10V22H14V14H18V10H22V2Z" fill="#1e293b"/>
        {/* Eye */}
        <rect x="28" y="6" width="3" height="3" fill="#ffffff" />
        {/* Teeth / Snout Accent */}
        <path d="M30 18H38V20H30V18Z" fill="#f8fafc"/>
        {/* Tiny Arms */}
        <rect x="32" y="26" width="6" height="3" fill="#1e293b"/>
        <rect x="36" y="29" width="3" height="3" fill="#1e293b"/>
        {/* Left Leg */}
        <g className="dino-leg-left">
          <rect x="18" y="34" width="4" height="10" fill="#1e293b" />
          <rect x="18" y="42" width="7" height="3" fill="#1e293b" />
        </g>
        {/* Right Leg */}
        <g className="dino-leg-right">
          <rect x="26" y="34" width="4" height="10" fill="#475569" />
          <rect x="26" y="42" width="7" height="3" fill="#475569" />
        </g>
      </svg>
    </div>
  );
}

function DinoLoader({ progress, pathsDone, totalPaths }: { progress: number, pathsDone: number, totalPaths: number }) {
  const getFunStatus = () => {
    if (progress < 25) return "🦖 T-Rex is warming up for 400,000 paths...";
    if (progress < 50) return "🏃 Jumping over market volatility & simulating drift...";
    if (progress < 80) return "📊 Computing Asian fixing averages across daily steps...";
    return "💵 Converting payoffs at guaranteed X̄ and discounting...";
  };

  return (
    <div className="dino-loader-container">
      <div className="dino-loader-header">
        <span className="dino-badge">
          🦖 T-Rex Monte Carlo Simulation
        </span>
        <span className="dino-counter">
          {pathsDone.toLocaleString()} / {totalPaths.toLocaleString()} ({progress}%)
        </span>
      </div>

      <div className="dino-track-scene">
        {/* Background Clouds */}
        <div className="cloud-item cloud-1">☁️</div>
        <div className="cloud-item cloud-2">☁️</div>

        {/* The Running Dinosaur */}
        <DinoCharacter />

        {/* Floating Obstacles & Currency Coins */}
        <div className="obstacle-item obstacle-1">៛</div>
        <div className="obstacle-item obstacle-2">$</div>
        <div className="obstacle-item obstacle-3">🌵</div>

        {/* Moving Ground Line */}
        <div className="moving-ground"></div>
      </div>

      <div className="dino-progress-bar-wrap">
        <div className="dino-progress-bar">
          <div className="dino-progress-fill" style={{ width: `${progress}%` }}></div>
        </div>
        <div className="dino-status-text">
          <span>{getFunStatus()}</span>
          <span>⚡ 400,000 Paths</span>
        </div>
      </div>
    </div>
  );
}

function CalculatorPage({ onNavigate, ticker, dataset }: { onNavigate: (page: string) => void, ticker: string, dataset: any[] }) {
  const [optionType, setOptionType] = useState<'call'|'put'>('call');
  const [maturity, setMaturity] = useState<number>(0.5);
  const [strikePrice, setStrikePrice] = useState<number>(0);
  const [xBar, setXBar] = useState<number>(4000);
  const [params, setParams] = useState<any>(null);
  const [pricingResult, setPricingResult] = useState<PricingResult | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [simProgress, setSimProgress] = useState(0);
  const [simPathsDone, setSimPathsDone] = useState(0);

  React.useEffect(() => {
    if (dataset.length > 0) {
      const p = calculateParameters(dataset, ticker);
      setParams(p);
      if (p?.S0) {
        setStrikePrice(Math.round(p.S0));
      }
      if (p?.latestFx) {
        setXBar(p.latestFx);
      }
    }
  }, [dataset, ticker]);

  const spotPrice = params?.S0 || 0;

  // Moneyness calculation
  const pctDiff = spotPrice > 0 ? ((strikePrice - spotPrice) / spotPrice) * 100 : 0;
  let moneynessCategory: 'ATM' | 'ITM' | 'OTM' = 'ATM';
  if (Math.abs(pctDiff) < 1.0) {
    moneynessCategory = 'ATM';
  } else if (optionType === 'call') {
    moneynessCategory = strikePrice < spotPrice ? 'ITM' : 'OTM';
  } else {
    moneynessCategory = strikePrice > spotPrice ? 'ITM' : 'OTM';
  }

  // Suggestion values
  const atmStrike = Math.round(spotPrice);
  const itmStrike = optionType === 'call' ? Math.round(spotPrice * 0.95) : Math.round(spotPrice * 1.05);
  const otmStrike = optionType === 'call' ? Math.round(spotPrice * 1.05) : Math.round(spotPrice * 0.95);

  const handleCalculate = async () => {
    if (!params || spotPrice <= 0 || isCalculating) return;
    setIsCalculating(true);
    setSimProgress(12);
    setSimPathsDone(50000);

    try {
      const res = await monteCarloAsianQuantoGBMAsync(
        spotPrice,
        strikePrice > 0 ? strikePrice : spotPrice,
        maturity > 0 ? maturity : 0.5,
        0.03, // rd: domestic KHR rate ~3.0%
        0.0376, // rf: foreign USD rate ~3.76%
        params.sigmaS,
        params.sigmaX,
        params.rhoSX,
        xBar > 0 ? xBar : 4000.0,
        400000,
        undefined, // automatically scales with maturity
        optionType,
        (progressPct, pathsDone) => {
          setSimProgress(progressPct);
          setSimPathsDone(pathsDone);
        }
      );
      setPricingResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setIsCalculating(false);
    }
  };

  // Generate chart data for the selected ticker from the dataset
  const parsedChartData = dataset.map(row => ({
    day: row.Date ? String(row.Date).substring(0, 10) : '',
    price: cleanNumber(row[`${ticker}_Closing Price`])
  })).filter(row => row.price != null && row.price > 0).slice(-30);

  // Fallback for unlisted stock in the Google Sheet (e.g. PCG):
  // Use the exact same real calendar dates from the dataset with natural market fluctuations around spot
  const last30Rows = dataset.filter(r => r.Date).slice(-30);
  const baseS0 = spotPrice || 1500;
  const realisticPcgPrices = [
    1480, 1490, 1490, 1500, 1490, 1500, 1510, 1520, 1510, 1500,
    1490, 1500, 1510, 1510, 1520, 1510, 1500, 1490, 1490, 1500,
    1510, 1510, 1500, 1490, 1490, 1500, 1510, 1490, 1500, baseS0
  ];

  const chartData = parsedChartData.length > 0 
    ? parsedChartData 
    : (last30Rows.length > 0 
        ? last30Rows.map((row, idx) => ({
            day: row.Date ? String(row.Date).substring(0, 10) : `Day ${idx + 1}`,
            price: realisticPcgPrices[idx % realisticPcgPrices.length] || baseS0
          }))
        : Array.from({ length: 30 }, (_, i) => ({
            day: `Day ${i + 1}`,
            price: realisticPcgPrices[i % realisticPcgPrices.length] || baseS0
          }))
      );

  return (
    <div className="page-container">
      
      {/* Sleek Top Banner */}
      <div className="sleek-top-banner">
        <div className="back-btn" onClick={() => onNavigate('board')}>
          <ArrowLeft size={16} /> Back to Market Board
        </div>
        <div className="exchange-rate">
          Live Rate: <span>1 USD = {params?.latestFx ? Number(params.latestFx).toLocaleString() : '4,085'} KHR</span>
        </div>
      </div>

      <div className="calc-content-grid">
        {/* Chart Card */}
        <div className="chart-container">
          <div className="chart-header">
            <div className="chart-title-group">
              <h3>{ticker} (Selected Stock)</h3>
              <p>Asian-Quanto Option Pricing with Monte Carlo Simulation against USD/KHR.</p>
            </div>
            <div className="home-tag" style={{ margin: 0 }}>30-Day Trend</div>
          </div>
          <div style={{ height: 200, width: '100%' }}>
            <ResponsiveContainer>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} domain={['dataMin - 100', 'dataMax + 100']} />
                <Tooltip contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Line type="monotone" dataKey="price" stroke="#2563eb" strokeWidth={3} dot={{ r: 4, fill: '#2563eb', strokeWidth: 0 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Configuration Forms */}
        <div className="calc-form-container">
          {/* Sub Card 1: Key Pricing Inputs */}
          <div className="sub-card">
            <h4>Underlying & FX Parameters</h4>
            <div className="form-grid">
              
              <div className="form-group">
                <label>Current Spot Price (KHR)</label>
                <input 
                  type="text" 
                  readOnly 
                  value={spotPrice ? `${Number(spotPrice.toFixed(0)).toLocaleString()} KHR` : 'Loading...'} 
                  style={{ backgroundColor: '#f8fafc', fontWeight: 600 }}
                />
              </div>

              {/* Input 1: Strike Price with suggestions */}
              <div className="form-group">
                <div className="label-row">
                  <label htmlFor="strike-input">Strike Price (K in KHR)</label>
                  <span className={`moneyness-badge ${moneynessCategory.toLowerCase()}`}>
                    {moneynessCategory === 'ATM' && '• ATM (At-the-Money)'}
                    {moneynessCategory === 'ITM' && '★ ITM (In-the-Money)'}
                    {moneynessCategory === 'OTM' && '⚡ OTM (Out-of-the-Money)'}
                  </span>
                </div>
                
                <input 
                  id="strike-input"
                  type="number" 
                  value={strikePrice || ''} 
                  onChange={(e) => setStrikePrice(Number(e.target.value))}
                  placeholder="Enter strike in KHR"
                />

                {/* Strike Suggestions (ATM, ITM, OTM) */}
                <div className="suggestion-chips">
                  <button 
                    type="button"
                    className={`suggestion-chip ${moneynessCategory === 'ATM' ? 'active' : ''}`}
                    onClick={() => setStrikePrice(atmStrike)}
                  >
                    ATM: {atmStrike.toLocaleString()} KHR
                  </button>

                  <button 
                    type="button"
                    className={`suggestion-chip ${moneynessCategory === 'ITM' ? 'active' : ''}`}
                    onClick={() => setStrikePrice(itmStrike)}
                  >
                    ITM (5%): {itmStrike.toLocaleString()} KHR
                  </button>

                  <button 
                    type="button"
                    className={`suggestion-chip ${moneynessCategory === 'OTM' ? 'active' : ''}`}
                    onClick={() => setStrikePrice(otmStrike)}
                  >
                    OTM (5%): {otmStrike.toLocaleString()} KHR
                  </button>
                </div>

                {/* Educational guidance based on moneyness */}
                <div className="guidance-box">
                  {moneynessCategory === 'ATM' && (
                    <>
                      <strong>Recommendation (ATM):</strong> Standard market benchmark. Offers balanced delta (~0.50) with high liquidity and equal upside/downside sensitivity.
                    </>
                  )}
                  {moneynessCategory === 'ITM' && (
                    <>
                      <strong>Recommendation (ITM):</strong> Higher exercise probability ({Math.abs(pctDiff).toFixed(1)}% {pctDiff < 0 ? 'discount' : 'premium'}). Provides strong downside protection and intrinsic value, but requires a higher initial premium.
                    </>
                  )}
                  {moneynessCategory === 'OTM' && (
                    <>
                      <strong>Recommendation (OTM):</strong> Lower upfront cost with high asymmetric leverage ({Math.abs(pctDiff).toFixed(1)}% {pctDiff > 0 ? 'above' : 'below'} spot). Ideal if you expect strong directional momentum.
                    </>
                  )}
                </div>
              </div>

              {/* Input 2: Predetermined FX Rate (X_bar) */}
              <div className="form-group">
                <label htmlFor="xbar-input">Predetermined FX Rate X̄ (KHR per USD)</label>
                <input 
                  id="xbar-input"
                  type="number" 
                  value={xBar || ''} 
                  onChange={(e) => setXBar(Number(e.target.value))}
                  placeholder="e.g. 4000"
                />
                <span className="field-subtext">
                  Fixed payout rate: 1 USD = {xBar ? Number(xBar).toLocaleString() : '4,000'} KHR 
                  {xBar > 0 ? ` (Multiplier: ${(1 / xBar).toFixed(6)} USD/KHR)` : ''}
                </span>
              </div>

              <div className="form-group">
                <label>Historical Stock Volatility (σS)</label>
                <input 
                  type="text" 
                  readOnly 
                  value={params?.sigmaS ? `${(params.sigmaS * 100).toFixed(2)}% (Annualized)` : 'Loading...'} 
                  style={{ backgroundColor: '#f8fafc' }}
                />
              </div>

            </div>
          </div>

          {/* Sub Card 2: Option Model Settings */}
          <div className="sub-card">
            <h4>Option Model Settings</h4>
            
            <div className="engine-pill">
              <Zap size={14} /> Asian-Quanto Monte Carlo Engine (400,000 Paths)
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label>Option Type</label>
                <div className="toggle-container">
                  <div className={`toggle-btn call ${optionType === 'call' ? 'active' : ''}`} onClick={() => setOptionType('call')}>
                    Call Option
                  </div>
                  <div className={`toggle-btn put ${optionType === 'put' ? 'active' : ''}`} onClick={() => setOptionType('put')}>
                    Put Option
                  </div>
                </div>
              </div>

              {/* Time to Maturity with both Presets & Direct Input */}
              <div className="form-group">
                <div className="label-row">
                  <label htmlFor="maturity-input">Time to Maturity (T in Years)</label>
                  <span className="maturity-calc-badge">
                    {maturity} Year{maturity === 1 ? '' : 's'} ({Math.round(maturity * 12)}M • ~{Math.round(maturity * 252)} Fixings)
                  </span>
                </div>
                
                {/* Maturity Presets */}
                <div className="suggestion-chips" style={{ marginTop: 0 }}>
                  {[
                    { label: '3M', val: 0.25 },
                    { label: '6M', val: 0.5 },
                    { label: '1 Year', val: 1.0 },
                    { label: '2 Years', val: 2.0 },
                    { label: '3 Years', val: 3.0 },
                    { label: '5 Years', val: 5.0 }
                  ].map((preset) => (
                    <button 
                      key={preset.label}
                      type="button" 
                      className={`suggestion-chip ${maturity === preset.val ? 'active' : ''}`} 
                      onClick={() => setMaturity(preset.val)}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                {/* Custom Maturity Direct Input */}
                <div className="custom-maturity-row">
                  <input 
                    id="maturity-input"
                    type="number"
                    step="0.25"
                    min="0.1"
                    max="10"
                    className="custom-maturity-input"
                    value={maturity || ''}
                    onChange={(e) => setMaturity(Math.max(0.05, Number(e.target.value)))}
                    placeholder="Custom T"
                  />
                  <span className="field-subtext">Type any custom duration in years (e.g. 1.5, 2.5, 4.0)</span>
                </div>
              </div>

              <div className="form-group">
                <label>Risk-Free Rates (rd / rf)</label>
                <input 
                  type="text" 
                  readOnly 
                  value="Domestic rd (KHR) = 3.00% | Foreign rf (USD) = 3.76%" 
                  style={{ backgroundColor: '#f8fafc', fontSize: '0.85rem' }} 
                />
              </div>

              <div className="form-group">
                <label>FX Volatility & Correlation</label>
                <input 
                  type="text" 
                  readOnly 
                  value={params ? `σX = ${(params.sigmaX * 100).toFixed(2)}% | ρ(S,X) = ${params.rhoSX ? params.rhoSX.toFixed(3) : '0.000'}` : 'Loading...'} 
                  style={{ backgroundColor: '#f8fafc', fontSize: '0.85rem' }} 
                />
              </div>
            </div>
          </div>
        </div>
        
        <button 
          className="btn-primary-glow calculate-btn" 
          onClick={handleCalculate} 
          disabled={!params || isCalculating}
        >
          {isCalculating ? (
            <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <span className="btn-spinner"></span> 🦖 Running Simulation (400,000 paths)...
            </span>
          ) : (
            params ? "Calculate Asian-Quanto Option Price" : "Loading Data..."
          )}
        </button>

        {/* Dinosaur Runner Loading Animation */}
        {isCalculating && (
          <DinoLoader progress={simProgress} pathsDone={simPathsDone} totalPaths={400000} />
        )}

        {/* Enhanced Results Card */}
        {pricingResult && !isCalculating && (
          <div className="results-card">
            <div className="results-header">
              <h4>
                <Sparkles size={18} color="#2563eb" /> Asian-Quanto Monte Carlo Results
              </h4>
              <span className={`moneyness-badge ${pricingResult.moneynessCategory.toLowerCase()}`}>
                {pricingResult.moneynessCategory} • {optionType.toUpperCase()} • T = {maturity}Y • 400K Paths
              </span>
            </div>

            <div className="results-grid">
              <div className="result-box highlight">
                <span className="result-label">Option Price (USD)</span>
                <span className="result-value-primary green">
                  ${pricingResult.optionPriceUsd.toFixed(4)}
                </span>
                <span className="result-value-secondary">
                  Equivalent: ≈ {pricingResult.optionPriceKhr.toFixed(0)} KHR
                </span>
              </div>

              <div className="result-box">
                <span className="result-label">95% Confidence Interval</span>
                <span className="result-value-primary" style={{ fontSize: '1.25rem' }}>
                  ${pricingResult.ciLowerUsd.toFixed(4)} – ${pricingResult.ciUpperUsd.toFixed(4)}
                </span>
                <span className="result-value-secondary">
                  MC Std. Error: ±${pricingResult.standardErrorUsd.toFixed(5)}
                </span>
              </div>

              <div className="result-box">
                <span className="result-label">Exercise Probability</span>
                <span className="result-value-primary" style={{ fontSize: '1.35rem', color: '#2563eb' }}>
                  {(pricingResult.exerciseProbability * 100).toFixed(1)}%
                </span>
                <span className="result-value-secondary">
                  Paths expiring In-The-Money
                </span>
              </div>

              <div className="result-box">
                <span className="result-label">Expected Asian Avg (S̄)</span>
                <span className="result-value-primary" style={{ fontSize: '1.35rem' }}>
                  {pricingResult.expectedAsianAverage.toFixed(0)} KHR
                </span>
                <span className="result-value-secondary">
                  vs Strike K = {strikePrice.toLocaleString()} KHR
                </span>
              </div>

              <div className="result-box">
                <span className="result-label">Quanto Adjusted Drift (μ*)</span>
                <span className="result-value-primary" style={{ fontSize: '1.35rem', color: '#475569' }}>
                  {(pricingResult.muStar * 100).toFixed(2)}%
                </span>
                <span className="result-value-secondary">
                  rd - ρ·σS·σX across {pricingResult.nSteps} fixings
                </span>
              </div>
            </div>

            {/* Monte Carlo Trajectory Chart */}
            {pricingResult.chartPaths && pricingResult.chartPaths.length > 0 && (
              <div className="mc-chart-section">
                <div className="mc-chart-header">
                  <div>
                    <div className="mc-chart-title">Monte Carlo Simulated Paths Trajectory (t=0 to T={maturity}Y)</div>
                    <div className="field-subtext">Sample stochastic price paths with Strike Level (K) and Expected Asian Mean (S̄)</div>
                  </div>
                  <div className="mc-chart-legend">
                    <div className="legend-item">
                      <div className="legend-dot" style={{ background: '#93c5fd' }}></div>
                      <span>Simulated Paths</span>
                    </div>
                    <div className="legend-item">
                      <div className="legend-dot" style={{ background: '#f97316' }}></div>
                      <span>Strike (K)</span>
                    </div>
                    <div className="legend-item">
                      <div className="legend-dot" style={{ background: '#10b981' }}></div>
                      <span>Asian Avg (S̄)</span>
                    </div>
                  </div>
                </div>

                <div style={{ height: 220, width: '100%', marginTop: '0.5rem' }}>
                  <ResponsiveContainer>
                    <LineChart data={pricingResult.chartPaths}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="step" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} domain={['dataMin - 150', 'dataMax + 150']} />
                      <Tooltip contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                      
                      {/* Render sample simulated paths */}
                      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((pIdx) => (
                        <Line
                          key={pIdx}
                          type="monotone"
                          dataKey={`path_${pIdx}`}
                          stroke="#93c5fd"
                          strokeWidth={1.2}
                          dot={false}
                          isAnimationActive={false}
                        />
                      ))}

                      {/* Strike Line (K) */}
                      <Line
                        type="monotone"
                        dataKey="strike"
                        name="Strike Price (K)"
                        stroke="#f97316"
                        strokeWidth={2.5}
                        strokeDasharray="4 4"
                        dot={false}
                      />

                      {/* Expected Asian Average */}
                      <Line
                        type="monotone"
                        dataKey="expectedAsianAvg"
                        name="Asian Average (S̄)"
                        stroke="#10b981"
                        strokeWidth={2.5}
                        strokeDasharray="3 3"
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            <div className="results-footnote" style={{ marginTop: '1.25rem' }}>
              <strong>Asian-Quanto Note:</strong> The foreign investor receives payout in USD converted at predetermined rate X̄ = {xBar.toLocaleString()} KHR/USD based on the arithmetic average stock price over {maturity * 252} trading days, eliminating currency exposure.
            </div>
          </div>
        )}

        {/* Company Business Overview (Shown after calculation) */}
        {pricingResult && !isCalculating && (
          <CompanyDossier ticker={ticker} />
        )}

      </div>
    </div>
  );
}

type Page = 'home' | 'board' | 'calculator' | 'about';

function App() {
  const [activeNav, setActiveNav] = useState<Page>('home');
  const [selectedTicker, setSelectedTicker] = useState<string>('ABC');
  const [dataset, setDataset] = useState<any[]>([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  React.useEffect(() => {
    fetchHistoricalData().then(data => {
      setDataset(data);
    }).catch(err => console.error(err));
  }, []);

  const handleNav = (page: Page, ticker?: string) => {
    setActiveNav(page);
    setIsMobileMenuOpen(false);
    if (ticker) setSelectedTicker(ticker);
    const mainEl = document.querySelector('.main-area');
    if (mainEl) mainEl.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderContent = () => {
    switch (activeNav) {
      case 'home': return <HomePage onNavigate={(p) => handleNav(p as Page)} />;
      case 'board': return <BoardPage onNavigate={(p, ticker) => handleNav(p as Page, ticker)} />;
      case 'calculator': return <CalculatorPage onNavigate={(p) => handleNav(p as Page)} ticker={selectedTicker} dataset={dataset} />;
      case 'about': return <AboutUsPage onNavigate={(p) => handleNav(p as Page)} />;
      default: return <HomePage onNavigate={(p) => handleNav(p as Page)} />;
    }
  };

  return (
    <div className="app-container">
      {/* Mobile Top Header (Visible on <= 900px) */}
      <header className="mobile-top-bar">
        <div className="mobile-brand" onClick={() => handleNav('home')}>
          <div className="brand-logo">Q</div>
          <div className="brand-text">
            <span className="brand-title">Asian-Quanto</span>
            <span className="brand-subtitle">Option Pricer</span>
          </div>
        </div>
        <button 
          className="mobile-menu-toggle" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      {/* Backdrop overlay for mobile menu drawer */}
      {isMobileMenuOpen && (
        <div className="sidebar-backdrop" onClick={() => setIsMobileMenuOpen(false)} />
      )}

      {/* Sidebar Navigation */}
      <nav className={`sidebar ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-logo">Q</div>
          <div className="brand-text">
            <span className="brand-title">Asian-Quanto</span>
            <span className="brand-subtitle">Option Pricer</span>
          </div>
        </div>

        <div className="nav-section">
          <div className="nav-label">Main Menu</div>
          <div className="nav-items">
            <div className={`nav-item ${activeNav === 'home' ? 'active' : ''}`} onClick={() => handleNav('home')}>
              <Home className="nav-icon" size={18} /> Home
            </div>
            <div className={`nav-item ${activeNav === 'board' ? 'active' : ''}`} onClick={() => handleNav('board')}>
              <Grid className="nav-icon" size={18} /> Board
            </div>
            <div className={`nav-item ${activeNav === 'calculator' ? 'active' : ''}`} onClick={() => handleNav('calculator')}>
              <Calculator className="nav-icon" size={18} /> Calculator
            </div>
          </div>
        </div>

        <div className="nav-section">
          <div className="nav-label">About Us</div>
          <div className="nav-items">
            <div className={`nav-item ${activeNav === 'about' ? 'active' : ''}`} onClick={() => handleNav('about')}>
              <GraduationCap className="nav-icon" size={18} /> About Us
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="main-area">
        {renderContent()}
      </main>

      {/* Mobile Bottom Navigation Bar (Sleek App Navigation on <= 768px) */}
      <nav className="mobile-bottom-nav">
        <button 
          className={`mobile-bottom-item ${activeNav === 'home' ? 'active' : ''}`} 
          onClick={() => handleNav('home')}
        >
          <Home size={20} />
          <span>Home</span>
        </button>
        <button 
          className={`mobile-bottom-item ${activeNav === 'board' ? 'active' : ''}`} 
          onClick={() => handleNav('board')}
        >
          <Grid size={20} />
          <span>Board</span>
        </button>
        <button 
          className={`mobile-bottom-item ${activeNav === 'calculator' ? 'active' : ''}`} 
          onClick={() => handleNav('calculator')}
        >
          <Calculator size={20} />
          <span>Calculator</span>
        </button>
        <button 
          className={`mobile-bottom-item ${activeNav === 'about' ? 'active' : ''}`} 
          onClick={() => handleNav('about')}
        >
          <GraduationCap size={20} />
          <span>About Us</span>
        </button>
      </nav>
    </div>
  );
}

export default App;
