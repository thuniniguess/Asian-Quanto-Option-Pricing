# Internship Proposal

**Student's Name:** Chhouk Phalthunin and Hun Sopheak  
**Institution Name:** Securities and Exchange Regulator of Cambodia (SERC)  
**Internship Position:** Research Intern  
**Internship Project Title:** Bridging De-dollarization and Foreign Capital: A Quantitative Pricing Framework for Asian-Quanto Options on the Cambodia Securities Exchange (CSX)  
**Internship Started Date:** 13 July 2026  
**Internship Ended Date:** 30 September 2026  

## Abstract

**Project/Topic:** This project pioneers a quantitative derivative pricing framework tailored for frontier financial markets, specifically designing an "Asian-Quanto" option for the Cambodia Securities Exchange (CSX). 
**Problems/Objectives:** The CSX currently suffers from a dual bottleneck: extreme market illiquidity, which makes standard derivatives susceptible to price manipulation, and unhedged Foreign Exchange (FX) risk, which deters foreign institutional investors holding US Dollars. The objective is to design a derivative pricing engine that mathematically solves both problems simultaneously, accommodating the unique micro-structure of the Cambodian market.
**Solution/Methodology:** To overcome the limitations of standard continuous-time mathematics in illiquid markets, this project abandons the Black-Scholes framework. Instead, it employs **Merton’s Jump-Diffusion Model** to simulate sudden market crashes and illiquidity gaps. Furthermore, it integrates a Deep Learning **Long Short-Term Memory (LSTM)** neural network alongside classical **GARCH(1,1)** to dynamically forecast the conditional volatility and the complex KHR/USD correlation required for the Quanto drift adjustment. The final price is computed using a highly optimized, vectorized Monte Carlo simulation engine.
**Conclusion/Discussion:** By fusing advanced stochastic calculus with deep learning, this project delivers a highly robust, manipulation-resistant hedging instrument. It provides the Securities and Exchange Regulator of Cambodia (SERC) with a concrete, future-proof blueprint for derivatives that can safely bridge de-dollarization efforts with international capital inflows.

## About the Company

**Company Profile:** 
The Securities and Exchange Regulator of Cambodia (SERC) is the primary statutory body responsible for regulating and developing the national securities sector. In the context of financial engineering, SERC is increasingly shifting its focus toward quantitative market analytics, sophisticated financial modeling, and proactive risk surveillance. By integrating these quantitative methods into its operations, the organization aims to ensure market efficiency, protect domestic and foreign investors, and facilitate the development of innovative financial products.

**Company History:** 
Established in 2008 under the Law on Issuance and Trading of Non-Government Securities, SERC has undergone significant expansion over the past decade. The organization originated as a small foundational team comprising roughly ten staff members and has since grown into a robust institution of approximately 200 personnel. Operating under the umbrella of the Non-Bank Financial Services Authority (FSA), SERC has consistently achieved key milestones in policy implementation, evolving into a critical entity driving the structural modernization and digitization of Cambodia’s financial markets.

**Mission:** 
The core mission of SERC is to meticulously regulate, supervise, and develop the securities sector with the highest standards of professionalism and efficiency. To fulfill this mission in a modern financial landscape, the organization is committed to increasingly leveraging financial engineering and advanced quantitative analytics. By doing so, SERC aims to maintain strict market stability while actively fostering sustainable, long-term economic growth across the nation.

**Vision:** 
SERC's long-term vision is to establish itself as a highly proactive and effective regulator that guarantees a fair, transparent, and economically resilient securities market. The organization aspires to achieve this by utilizing quantitative oversight mechanisms and deploying mathematical regulatory frameworks. This forward-looking approach ensures that Cambodia's financial infrastructure continuously aligns with, and adapts to, evolving international best practices in market surveillance and risk management.

**Products and Services:** 
To govern the financial markets, SERC provides a wide array of regulatory products and essential services. These include the rigorous evaluation and approval of Initial Public Offerings (IPOs) and green bonds, alongside the establishment of comprehensive derivatives trading regulations. Furthermore, SERC is responsible for the licensing of market operators and brokers, while also providing critical quantitative market insights and statistical reports to support public and institutional stakeholders in their decision-making processes.

**Organizational Structure:** 
Structurally, SERC operates under the direct oversight of the FSA and is organized into various highly specialized departments to manage its diverse responsibilities. Key divisions include the Department of Market Supervision, the Department of Legal Affairs, and the Department of Research and Training. Within these specific departments, dedicated quantitative researchers and financial engineers collaborate extensively to design and implement the advanced mathematical frameworks required to safely drive ongoing market innovation.

## Project Description

**Problem Statement:** 
The story of Cambodia’s modern financial market begins in the early 1990s. Following the UNTAC peacekeeping mission (1991-1992), approximately $1.7 billion USD flowed into the country. Combined with a lack of public trust in the national currency at the time, this massive influx caused "dollarization" to take root organically. For decades, the US Dollar has dominated the Cambodian economy. Today, the National Bank of Cambodia (NBC) and the government are pushing hard for "de-dollarization" to reclaim monetary independence and promote the widespread use of the Khmer Riel (KHR). 

However, this macroeconomic transition creates a significant bottleneck for the Cambodia Securities Exchange (CSX). Foreign institutional investors are interested in Cambodian equities, but they are heavily deterred by the unhedged Foreign Exchange (FX) risk of holding assets in KHR. Furthermore, the CSX currently experiences low trading liquidity, which makes standard derivative instruments highly susceptible to artificial price manipulation. While the domestic derivatives market is still emerging and such complex instruments are not yet applicable today, there is a strategic opportunity to research and prototype future-proof hedging frameworks that can safely solve this dual problem of currency risk and illiquidity as the secondary market matures.

**Project Goal:** 
The primary goal of this project is to provide a forward-looking research framework and a prototype quantitative pricing engine using Python for a theoretical "Asian-Quanto" option. To explain this concept simply: an "Asian" option uses the average price of a stock over time rather than a single day's price, protecting investors from sudden, artificial price manipulation in low-liquidity markets like the CSX. A "Quanto" option allows a foreign investor to buy a domestic stock while mathematically neutralizing the currency exchange risk. Both SERC and the CSX are actively in the process of developing their derivatives and secondary markets to introduce more liquid and diverse financial instruments. In alignment with this vision, this hybrid "Asian-Quanto" model serves as a proof-of-concept to safely solve the dual problems of illiquidity and FX risk. Ultimately, this research aims to showcase a powerful future product that SERC and the CSX can deploy as their derivatives market matures.

**Objectives:** 
This project is structured around advanced financial engineering and machine learning objectives. First, the research will perform a comparative analysis between classical econometric models (GARCH) and Deep Learning neural networks (LSTM) to accurately forecast conditional variance and dynamic correlations between CSX equities and the KHR/USD exchange rate. Second, the project will implement an optimized Monte Carlo simulation engine driven by Merton's Jump-Diffusion dynamics, explicitly moving beyond simple Geometric Brownian Motion to model frontier market illiquidity. Finally, the project aims to conduct extensive sensitivity analysis to rigorously stress-test the proposed pricing model under extreme macroeconomic scenarios, such as severe KHR depreciation events or sudden volatility spikes.

**Benefits:** 
The successful implementation of this project is anticipated to yield significant benefits in terms of quantitative market insights, market efficiency, and regulatory decision-making. It provides SERC with a concrete, deployable, and mathematically-backed derivatives framework that directly supports national de-dollarization initiatives by removing the FX barrier. For foreign investors, it introduces the financial engineering tools necessary to confidently hedge currency risk, which is a critical step in safely driving international capital into the CSX. Ultimately, this project serves as a prime demonstration of how advanced financial engineering, predictive stochastic modeling, and quantitative finance can be practically applied to solve structural challenges within frontier financial markets.

## Methodology/Activities

**Data Collection:** 
The data collection phase involves gathering comprehensive historical daily closing prices, trading volumes, and volatility metrics for target equities from the CSX, alongside historical KHR/USD exchange rate data sourced from the NBC. Once these raw datasets are acquired, data preprocessing steps will be conducted to clean and prepare the data for analysis. This procedure includes handling missing values and non-trading days through Linear Interpolation, as well as applying volatility filtering and Log Return transformations to establish a clean, synchronized dataset ready for financial modeling.

*Data Privacy Note: All datasets utilized in this research are strictly public, open-source data published directly by the CSX and the NBC. No sensitive, proprietary, or private institutional data will be accessed or utilized at any point during this project.*

**Data Analysis:** 
The data analysis phase will apply rigorous statistical techniques to accurately calculate Log Returns, conditional variance ($\sigma$), and cross-asset correlation ($\rho$) matrices between the targeted equity assets and the underlying exchange rate. Python will serve as the primary analytical software environment for this project, utilizing powerful quantitative finance libraries such as NumPy, Pandas, and SciPy to execute all necessary numerical analyses. Furthermore, comprehensive exploratory analysis will be conducted utilizing Matplotlib, Seaborn, and Plotly to identify historical market anomalies, visualize volatility clusters, and extract actionable quantitative insights from the financial time-series data.

**Model Development:** 
The model development process involves meticulously designing a specialized pricing engine that discards standard continuous-time Black-Scholes assumptions, which fail in illiquid frontier markets. Instead, the simulation engine is built upon **Merton’s Jump-Diffusion Model**, which statistically accounts for sudden price gaps and sparse trading volumes on the CSX. A critical step involves the integration of the Quanto drift adjustment formula ($q^* = r_f + \rho \sigma_S \sigma_X$) directly into the algorithm to computationally neutralize foreign exchange risk. To forecast future asset behaviors, the project will conduct a comparative analysis: training a classical **GARCH(1,1)** model against a Deep Learning **Long Short-Term Memory (LSTM)** neural network to dynamically forecast volatility and cross-asset correlations. These statistical predictions will feed into a custom-built Python Monte Carlo simulation engine projecting 100,000 potential market paths. Finally, the pricing model will undergo rigorous quantitative validation through stress testing against synthetic shocks, such as a sudden KHR de-pegging event.

**Data Visualization:** 
The project will utilize robust visualization libraries in Python, namely Matplotlib, Seaborn, and Plotly. These tools will be used to generate comparative payoff profiles contrasting standard European options against the hybrid Asian-Quanto options. Furthermore, multi-path Monte Carlo trajectories will be plotted to track joint stock price and exchange rate paths visually, illustrating the risk-mitigation benefits clearly to both technical and non-technical stakeholders.

**Stakeholder Engagement:** 
Active alignment with stakeholders will be maintained throughout the lifecycle of the project. This includes periodic progress reviews and technical discussions with workplace mentors at SERC to ensure the project maintains strict policy and regulatory relevance. Simultaneously, regular collaborative check-ins with academic advisors will be conducted to guarantee mathematical rigor and theoretical soundness.

**Implementation:** 
The quantitative pricing engine will be implemented as a set of modular, production-ready Python scripts designed for potential future integration into institutional risk-management frameworks. A primary challenge expected during implementation is the historical data scarcity on the CSX and the lack of open financial APIs. This will be overcome by systematically compiling a comprehensive historical dataset from public CSX and NBC records and establishing robust fallback simulation parameters, ensuring the pricing engine remains functional despite thin local market liquidity.

**Innovative Techniques:** 
This project pioneers an innovative, hybrid derivative structure tailored specifically for frontier markets. By synthesizing mathematical Quanto drift neutralization (to solve the de-dollarization FX friction) and combining it with Asian arithmetic averaging (to mitigate low-liquidity price manipulation), it introduces a highly specialized and novel contract framework to the Cambodian financial landscape.

**Evaluation and Testing:** 
The pricing model will be evaluated by subjecting it to hundreds of thousands of Monte Carlo simulation runs under extreme, synthetic stress scenarios. These include simulating sudden KHR depreciation shocks, hypothetical structural market events, and massive volatility spikes or sudden drops. This specific stress testing is conducted to ensure that even during critical, unprecedented market situations, the pricing mechanism remains robust and investors are fully protected. Success will be measured by tracking model reliability and convergence rates using standard error metrics, alongside evaluating the FX Hedge Effectiveness Ratio to explicitly quantify how cleanly the Quanto adjustment neutralizes currency risk.

<br><br><br>

**Approved by Supervisor** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **Seen and Approved by Advisor**

___________________________ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ___________________________ 
**Mrs. Soeun Kannika** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **Mr. Toem Touch**
