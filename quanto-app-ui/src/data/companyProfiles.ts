export interface RevenueStream {
  title: string;
  percentage: string;
  description: string;
}

export interface MoatItem {
  title: string;
  badge: string;
  description: string;
}

export interface CompanyProfile {
  ticker: string;
  name: string;
  khmerName?: string;
  sector: string;
  board: 'Main Board' | 'Growth Board';
  founded: number;
  ipoYear: number;
  headquarters: string;
  logo: string;
  tagline: string;
  eli5: {
    hook: string;
    analogy: string;
    simpleSummary: string;
  };
  howTheyMakeMoney: RevenueStream[];
  economicMoat: MoatItem[];
  catalysts: string[];
  risks: string[];
  quantoThesis: string;
}

export const COMPANY_PROFILES: Record<string, CompanyProfile> = {
  PWSA: {
    ticker: 'PWSA',
    name: 'Phnom Penh Water Supply Authority',
    khmerName: 'រដ្ឋាករទឹកស្វយ័តក្រុងភ្នំពេញ',
    sector: 'Public Utilities & Water',
    board: 'Main Board',
    founded: 1959,
    ipoYear: 2012,
    headquarters: 'Phnom Penh, Cambodia',
    logo: '/pwsa.jpg',
    tagline: 'The undisputed municipal clean water monopoly powering the capital region.',
    eli5: {
      hook: 'Imagine owning the only water tap for an entire giant city of 2.5 million people!',
      analogy: 'Imagine you have a giant magic straw connected to the largest river in Cambodia. Every single morning, when millions of people wake up, brush their teeth, cook soup, take showers, or wash dishes, they turn on their faucets—and a coin drops straight into your piggy bank. They cannot buy water from anyone else because your pipes are already laid underground beneath every street!',
      simpleSummary: 'PWSA pumps river water, purifies it until it is 100% safe to drink, and sells it through underground pipes to millions of homes and factories every second.'
    },
    howTheyMakeMoney: [
      {
        title: 'Domestic & Commercial Water Tariffs',
        percentage: '82%',
        description: 'Metered monthly water billing to residential homes, hotels, restaurants, and shopping malls across Phnom Penh and Kandal provinces.'
      },
      {
        title: 'Industrial & Factory Connections',
        percentage: '12%',
        description: 'High-volume water consumption fees paid by garment factories, food processing facilities, and manufacturing plants.'
      },
      {
        title: 'New Connection & Engineering Fees',
        percentage: '6%',
        description: 'One-off hookup and pipeline extension fees paid by property developers building new Boreys, condominiums, and suburbs.'
      }
    ],
    economicMoat: [
      {
        title: 'Natural Geographic Monopoly',
        badge: 'Absolute Moat',
        description: 'PWSA holds the exclusive concession for piped water in Phnom Penh. Building a competing underground distribution pipe network would be economically impossible.'
      },
      {
        title: 'World-Class Efficiency',
        badge: 'Operational Moat',
        description: 'Boasts a non-revenue water (leakage) rate below 8%—matching Singapore and Tokyo, and vastly outperforming most developing Asian cities.'
      }
    ],
    catalysts: [
      'Completion of the Bak Kheng Water Treatment Plant expanding daily capacity by hundreds of thousands of cubic meters.',
      'Rapid urbanization and expansion of Phnom Penh city limits outward into peri-urban districts.',
      'Inflation-indexed water tariff schedule revisions approved by regulatory authorities.'
    ],
    risks: [
      'Capital expenditure debt denominated in foreign currencies (EUR, JPY, USD) borrowed from international development banks.',
      'Prolonged Mekong River drought or dry-season turbidity affecting raw water intake costs.'
    ],
    quantoThesis: 'PWSA offers bond-like, recession-resistant cash flows. A Quanto Call allows foreign investors to capture steady municipal growth while shielding returns from local KHR currency fluctuations through the guaranteed payout rate.'
  },

  GTI: {
    ticker: 'GTI',
    name: 'Grand Twins International (Cambodia) Plc.',
    khmerName: 'ហ្គ្រេន ទ្វីន អ៊ិនធើណេសិនណល (ខេមបូឌា) ភីអិលស៊ី',
    sector: 'Consumer Goods & Garment Manufacturing',
    board: 'Main Board',
    founded: 2007,
    ipoYear: 2014,
    headquarters: 'Phnom Penh, Cambodia',
    logo: '/gti.jpg',
    tagline: 'Leading OEM sportswear manufacturer sewing performance apparel for global athletic brands.',
    eli5: {
      hook: 'Have you ever worn a cool sportswear shirt or jacket with an Adidas or Reebok logo?',
      analogy: 'Imagine a gigantic workshop with thousands of expert tailors and smart sewing robots. Famous sportswear brands in America and Europe do not make their own shirts—they send giant rolls of high-tech fabric to GTI in Cambodia. GTI cuts, stitches, and packages thousands of stylish sportswear jerseys and warm-up pants every single day, loading them onto cargo ships heading to retail stores worldwide.',
      simpleSummary: 'GTI manufactures premier sportswear and athletic apparel for top global multinational sportswear brands.'
    },
    howTheyMakeMoney: [
      {
        title: 'OEM Garment Manufacturing & Export',
        percentage: '88%',
        description: 'Direct manufacturing contracts for major international brands (including Adidas, Reebok, and Kohl’s).'
      },
      {
        title: 'Fabric & Subcontracting Services',
        percentage: '8%',
        description: 'Dyeing, fabric printing, embroidery, and specialized subcontracting for regional apparel suppliers.'
      },
      {
        title: 'Ancillary Textile Trading',
        percentage: '4%',
        description: 'Raw material procurement, packaging, and auxiliary fashion hardware distribution.'
      }
    ],
    economicMoat: [
      {
        title: 'Strict OEM Brand Certification',
        badge: 'Quality Barrier',
        description: 'Meeting Adidas and global ESG vendor compliance standards takes years of stringent audits, making buyer switching costs high.'
      },
      {
        title: 'Cambodian Export Duty Preferences',
        badge: 'Tariff Advantage',
        description: 'Benefits from duty-free and preferential tariff treaties (GSP, EBA, RCEP) when exporting to European, Japanese, and Canadian retail markets.'
      }
    ],
    catalysts: [
      'Global retail inventory restocking cycle following post-pandemic supply chain normalization.',
      'Expansion into higher-margin technical and seamless athletic wear.',
      'Relocation of global apparel manufacturing supply chains out of higher-cost markets into Southeast Asia.'
    ],
    risks: [
      'Customer concentration risk (high dependence on major anchor athletic apparel buyers).',
      'Rising domestic minimum wage adjustments in Cambodia’s manufacturing sector.'
    ],
    quantoThesis: 'GTI is a pure proxy on global consumer discretionary spending. Since GTI earns revenues largely tied to foreign OEM purchase orders, Quanto Call options give foreign investors direct exposure to export surges with predetermined FX rate certainty.'
  },

  PPAP: {
    ticker: 'PPAP',
    name: 'Phnom Penh Autonomous Port',
    khmerName: 'កំពង់ផែស្វយ័តភ្នំពេញ',
    sector: 'Transportation & River Port Logistics',
    board: 'Main Board',
    founded: 1905,
    ipoYear: 2015,
    headquarters: 'Phnom Penh, Cambodia',
    logo: '/ppap.png',
    tagline: 'The bustling river gateway connecting the nation’s capital to international shipping routes via the Mekong Delta.',
    eli5: {
      hook: 'Imagine owning the toll gate on a giant river highway where massive boats carry thousands of containers!',
      analogy: 'Phnom Penh is located right where grand rivers meet. When factories in the city finish making TVs, bicycles, or clothes, they load them into metal shipping containers. Instead of driving slow trucks on crowded roads, they float them on giant river barges down the Mekong River directly into the South China Sea. PPAP owns the giant yellow cranes and docks where all these boxes are loaded and unloaded!',
      simpleSummary: 'PPAP operates the container terminal ports on the Mekong and Tonle Sap rivers, charging fees for every container loaded, stored, or docked.'
    },
    howTheyMakeMoney: [
      {
        title: 'Stevedoring & Container Handling',
        percentage: '65%',
        description: 'Fees charged per twenty-foot equivalent unit (TEU) for operating high-speed cranes that lift cargo on and off river barges.'
      },
      {
        title: 'Port Clearance & Dockage',
        percentage: '20%',
        description: 'Berthing fees, pilotage, tugboat services, and waterway navigation charges levied on incoming river vessels.'
      },
      {
        title: 'Warehousing & Cold Chain Logistics',
        percentage: '15%',
        description: 'Container freight stations, inland container depots (ICDs), and bonded customs storage yard leases.'
      }
    ],
    economicMoat: [
      {
        title: 'Geographic River Gateway Monopolization',
        badge: 'Location Moat',
        description: 'Operates as the state-authorized public international freshwater port servicing Phnom Penh and surrounding industrial corridors.'
      },
      {
        title: 'Cost-Effective Mekong Transit Channel',
        badge: 'Cost Leadership',
        description: 'Barge transit down the Mekong to deep-water ports in Vietnam (Cai Mep) costs significantly less per ton-km than overland trucking.'
      }
    ],
    catalysts: [
      'Integration with Cambodia’s new highway and logistics master plan linking dry ports directly to PPAP terminals.',
      'Sustained agricultural export growth (milled rice, fresh mangoes, bananas, cashews) shipped via refrigerated containers.',
      'Expansion of satellite river terminals (Koh Roka, Tonle Bet) capturing provincial trade.'
    ],
    risks: [
      'Seasonal river draft variations affecting maximum barge loading capacity during dry months.',
      'Shifts in overland freight competition if regional cross-border trucking rates decrease.'
    ],
    quantoThesis: 'PPAP operates as an essential infrastructure tollbooth. As Cambodia’s manufacturing and agricultural trade volumes compound, PPAP captures steady dollarized cargo revenues—making Quanto options an asymmetric vehicle for infrastructure growth.'
  },

  PAS: {
    ticker: 'PAS',
    name: 'Sihanoukville Autonomous Port',
    khmerName: 'កំពង់ផែស្វយ័តក្រុងព្រះសីហនុ',
    sector: 'Maritime Transportation & Deep-Sea Shipping',
    board: 'Main Board',
    founded: 1956,
    ipoYear: 2017,
    headquarters: 'Preah Sihanouk, Cambodia',
    logo: '/pas.jpg',
    tagline: 'Cambodia’s sole international deep-sea port handling over 70% of the kingdom’s maritime container traffic.',
    eli5: {
      hook: 'Imagine Cambodia has one giant front door to the open ocean—and PAS owns the key!',
      analogy: 'Imagine a country surrounded by land and beaches, but there is only ONE special deep bay where colossal ocean-crossing container ships can park safely without hitting the sand. When giant cargo ships from Japan, the US, or Europe bring cars, machinery, and building materials, or leave with Cambodian exports, they MUST park at PAS. Every ship pays a hefty entrance fee to use the deep-sea docks!',
      simpleSummary: 'PAS runs Cambodia’s only deep-sea seaport, lifting over 70% of the entire country’s international trade cargo.'
    },
    howTheyMakeMoney: [
      {
        title: 'Deep-Sea Container Terminal Operations',
        percentage: '72%',
        description: 'Quayside gantry crane operations, container storage yard fees, and container handling charges for ocean carriers.'
      },
      {
        title: 'Vessel Berthing & Marine Services',
        percentage: '18%',
        description: 'Harbor pilotage, tug assistance, mooring, fresh water bunkering, and wharfage fees.'
      },
      {
        title: 'Special Economic Zone & Warehousing Leases',
        percentage: '10%',
        description: 'Industrial land leases and logistics warehouse rentals inside the port-adjacent PAS SEZ.'
      }
    ],
    economicMoat: [
      {
        title: 'Only Deep-Sea Port in Cambodia',
        badge: 'Indestructible Moat',
        description: 'PAS possesses the only deep-water natural harbor capable of accommodating international container mother vessels and feeder ships.'
      },
      {
        title: 'Strategic JICA Japan Partnership',
        badge: 'Strategic Moat',
        description: 'Backed by concessional Japanese financing and JICA engineering expertise to continuously dredge and expand container terminal capacity.'
      }
    ],
    catalysts: [
      'Construction of the new Deep-Sea Container Terminal Phase 1 (14.5m draft), enabling 93% of Asian container ships to dock directly without feeder transshipment.',
      'Phnom Penh–Sihanoukville Expressway dramatically reducing transit times for container trucks to under 2 hours.',
      'Direct call routes from regional hubs in Japan, Singapore, and China lowering overall maritime logistics costs.'
    ],
    risks: [
      'Macroeconomic slowdowns in US and European retail demand that could curtail export cargo volumes.',
      'Heavy capital expenditure cycle during mega-terminal dredging and crane procurement phases.'
    ],
    quantoThesis: 'PAS is the ultimate macroeconomic bellwether of Cambodia’s trade expansion. For foreign investors, Quanto Call options on PAS provide leveraged exposure to the country’s industrial transformation while eliminating USD/KHR exchange rate volatility.'
  },

  ABC: {
    ticker: 'ABC',
    name: 'ACLEDA Bank Plc.',
    khmerName: 'ធនាគារ អេស៊ីលីដា ភីអិលស៊ី',
    sector: 'Banking & Financial Services',
    board: 'Main Board',
    founded: 1993,
    ipoYear: 2020,
    headquarters: 'Phnom Penh, Cambodia',
    logo: '/Acleda Bank Plc..png',
    tagline: 'The largest commercial bank in Cambodia by total domestic assets, branch network, and retail trust.',
    eli5: {
      hook: 'Imagine the biggest, most trusted bank vault in the whole country that everybody has on their phone!',
      analogy: 'Imagine a friendly bank that has a branch in almost every single town, village, and city corner. Millions of ordinary people, teachers, and small shopkeepers keep their hard-earned money safe inside ACLEDA. The bank lends money to farmers buying tractors and entrepreneurs building grocery stores. When borrowers repay their loans with interest, ACLEDA earns healthy profits—and its mobile banking app is used by millions to scan QR codes for groceries and coffee every second!',
      simpleSummary: 'ACLEDA collects deposits, issues commercial and retail loans across all 25 provinces, and earns transaction fees from Cambodia’s most popular mobile banking app.'
    },
    howTheyMakeMoney: [
      {
        title: 'Net Interest Margin (NIM) on Loans',
        percentage: '76%',
        description: 'Interest earned from lending to micro, small & medium enterprises (MSMEs), agriculture, home mortgages, and corporate borrowers.'
      },
      {
        title: 'Digital Payments & QR Transaction Fees',
        percentage: '15%',
        description: 'Interchange and payment processing fees from ACLEDA Mobile app, KHQR merchant settlements, and ATM transactions.'
      },
      {
        title: 'Trade Finance & Bancassurance',
        percentage: '9%',
        description: 'Letters of credit, cross-border remittances, foreign exchange spreads, and life insurance brokerage commissions.'
      }
    ],
    economicMoat: [
      {
        title: 'Unmatched 260+ Nationwide Branch Footprint',
        badge: 'Distribution Moat',
        description: 'ACLEDA’s physical network spans all 25 provinces down to the rural commune level—a massive retail barrier no digital-only rival can easily replicate.'
      },
      {
        title: 'Dominant Digital Mobile Ecosystem',
        badge: 'Network Effect',
        description: 'Millions of registered ACLEDA Mobile users create an omnipresent network effect where merchants and consumers prefer ACLEDA for instant KHQR payments.'
      }
    ],
    catalysts: [
      'Credit cycle recovery as Cambodia’s tourism, real estate, and trade sectors regain momentum.',
      'Bakong cross-border QR payment integration with Thailand, Vietnam, Laos, and China driving digital transaction volume.',
      'Sustained deposit franchise keeping cost of funds among the lowest in the Cambodian banking sector.'
    ],
    risks: [
      'Non-Performing Loan (NPL) provisions following the phasing out of pandemic-era loan restructuring rules.',
      'Intense competition in retail digital payments and compression of net interest margins.'
    ],
    quantoThesis: 'ABC is the cornerstone blue-chip of the Cambodia Securities Exchange. With high market capitalization and deep domestic liquidity, Quanto options on ABC allow international funds to trade Cambodian financial growth with institutional FX insulation.'
  },

  PEPC: {
    ticker: 'PEPC',
    name: 'Pestech (Cambodia) Plc.',
    khmerName: 'ប៉េសថិច (ខេមបូឌា) ភីអិលស៊ី',
    sector: 'Electric Power Transmission & Engineering',
    board: 'Main Board',
    founded: 2010,
    ipoYear: 2020,
    headquarters: 'Phnom Penh, Cambodia',
    logo: '/pestech.jpg',
    tagline: 'High-voltage electric power transmission line and substation engineering specialist.',
    eli5: {
      hook: 'How does electricity get from giant jungle dams and solar fields into the light bulbs of city skyscrapers?',
      analogy: 'Imagine giant hydroelectric dams deep in the mountains and huge solar fields in sunny provinces producing millions of volts of lightning power. That electricity cannot jump through the air on its own—it needs gigantic metal towers, insulated cables, and high-tech transformer stations to travel safely into cities without exploding. PEPC designs, builds, and maintains these massive high-voltage electrical superhighways!',
      simpleSummary: 'PEPC builds the high-voltage transmission towers, electrical cables, and power substations that connect Cambodia’s national power grid to cities.'
    },
    howTheyMakeMoney: [
      {
        title: 'Power Transmission Line Construction (EPC)',
        percentage: '68%',
        description: 'Engineering, procurement, and construction of 115kV, 230kV, and 500kV overhead transmission line networks for EDC (Electricité du Cambodge).'
      },
      {
        title: 'Electrical Substation Engineering',
        percentage: '22%',
        description: 'Installation of high-voltage transformers, switchgear systems, and substation automation control software.'
      },
      {
        title: 'Asset Operations & Maintenance (O&M)',
        percentage: '10%',
        description: 'Long-term maintenance, testing, and lifecycle servicing contracts for operating transmission infrastructure.'
      }
    ],
    economicMoat: [
      {
        title: 'Specialized High-Voltage EPC Certification',
        badge: 'Technical Moat',
        description: 'High-voltage transmission projects require specialized technical credentials, safety certifications, and track records that few local firms possess.'
      },
      {
        title: 'Preferred EPC Contractor for National Utility',
        badge: 'Relationship Moat',
        description: 'Multi-year track record delivering mission-critical transmission line segments for Electricité du Cambodge (EDC).'
      }
    ],
    catalysts: [
      'Cambodia Power Development Masterplan 2022–2040 mandating major grid expansions to integrate renewable solar and hydro assets.',
      'Cross-border regional power trading within the ASEAN Power Grid (exporting/importing power with Laos and Vietnam).',
      'Electrification of new suburban industrial parks, SEZs, and rural provincial districts.'
    ],
    risks: [
      'Lumpy project milestone revenue recognition and working capital collection cycles from utility contracts.',
      'Volatility in international commodity prices for copper wire, steel towers, and aluminum conductors.'
    ],
    quantoThesis: 'PEPC represents a leveraged play on Cambodia’s aggressive green energy transition and national grid modernization. Quanto derivatives protect foreign investors from project timing uncertainties by fixing FX conversion.'
  },

  CGSM: {
    ticker: 'CGSM',
    name: 'CAMGSM Plc. (Cellcard)',
    khmerName: 'ខេមជីអេសអឹម ភីអិលស៊ី (សែលខាត)',
    sector: 'Telecommunications & Digital Services',
    board: 'Main Board',
    founded: 1996,
    ipoYear: 2023,
    headquarters: 'Phnom Penh, Cambodia',
    logo: '/cgsm.jpg',
    tagline: 'Cambodia’s pioneering mobile telecommunications network and digital entertainment leader.',
    eli5: {
      hook: 'Whenever anyone in Cambodia watches a YouTube video, plays an online game, or calls home, who sends the signal?',
      analogy: 'Imagine thousands of tall metal antennas standing tall across the entire country, sending invisible lightning-fast signals through the air. Whenever kids play mobile games, teenagers scroll through TikTok, or business people make phone calls, their phones connect to Cellcard’s antennas. Every week, millions of phone users top up their data plans, streaming movies and sending messages while Cellcard collects regular subscription payments!',
      simpleSummary: 'Cellcard provides 4G/5G mobile data, SIM cards, voice calls, broadband fiber internet, and esports gaming services nationwide.'
    },
    howTheyMakeMoney: [
      {
        title: 'Prepaid & Postpaid Mobile Data Plans',
        percentage: '70%',
        description: 'Recurring mobile internet packages, 4G LTE/5G bandwidth subscriptions, and voice airtime top-ups.'
      },
      {
        title: 'Corporate Fiber Internet & Cloud ICT',
        percentage: '18%',
        description: 'Dedicated leased-line internet, corporate cloud hosting, enterprise cybersecurity, and data center colocation.'
      },
      {
        title: 'Value-Added Services (VAS) & Digital Media',
        percentage: '12%',
        description: 'Esports platform partnerships, gaming micro-transactions, digital loyalty rewards, and streaming content subscriptions.'
      }
    ],
    economicMoat: [
      {
        title: 'Valuable Radio Frequency Spectrum Licenses',
        badge: 'Regulatory Moat',
        description: 'Cellcard owns long-term prime spectrum allocations (including key sub-1GHz and 5G mid-band frequencies) that are legally scarce.'
      },
      {
        title: 'Beloved Proudly-Cambodian Brand Heritage',
        badge: 'Brand Moat',
        description: 'Over 27 years of brand heritage as the 100% Cambodian-owned telecom champion part of the prestigious Royal Group conglomerate.'
      }
    ],
    catalysts: [
      'Rollout of 5G commercial networks powering smart cities, port automation, and enterprise IoT.',
      'Expansion of fixed-broadband home fiber internet to ride the work-from-home and smart TV adoption curve.',
      'Synergies with Royal Group sister companies (Wing Bank, Royal Railway, Phnom Penh SEZ) creating an integrated digital commerce loop.'
    ],
    risks: [
      'Aggressive price competition and unlimited data promotions among Cambodia’s telecom operators.',
      'Heavy ongoing 5G capital expenditures and cell tower site lease commitments.'
    ],
    quantoThesis: 'Cellcard provides sticky consumer subscription cash flows with guaranteed 7% annual dividend commitments for retail IPO holders. Quanto options allow foreign tech and telecom investors to capture high digital ARPU upside with a locked-in USD exit.'
  },

  MJQE: {
    ticker: 'MJQE',
    name: 'Mengly J. Quach Education Plc.',
    khmerName: 'ម៉េងលី ជេ. គួច អេឌ្យូខេសិន ភីអិលស៊ី',
    sector: 'Private Education & Language Training',
    board: 'Main Board',
    founded: 2005,
    ipoYear: 2023,
    headquarters: 'Phnom Penh, Cambodia',
    logo: '/MJQE.jpg',
    tagline: 'Cambodia’s most recognized premier private school network and English language training institution.',
    eli5: {
      hook: 'What is the one thing every Cambodian parent is most excited to spend money on for their children?',
      analogy: 'Imagine a colorful, joyful school campus where children learn fluent American English, science, computer coding, and polite manners from wonderful teachers. Every loving parent wants their child to grow up smart, speak great English, and get scholarships to study at famous universities around the world. Parents happily pay tuition fees upfront every 3 months because they believe education is the greatest gift they can give their children!',
      simpleSummary: 'MJQE operates top-tier private schools (Aii Language Centers and American Intercon Schools) offering English and K-12 education with upfront tuition payments.'
    },
    howTheyMakeMoney: [
      {
        title: 'Aii Language Center Tuition Fees',
        percentage: '55%',
        description: 'Quarterly tuition fees for English, Chinese, and Thai language programs, TOEFL/IELTS test preparation, and adult professional classes.'
      },
      {
        title: 'American Intercon School (AIS) K-12 Tuition',
        percentage: '35%',
        description: 'Full-day general education curriculum (Kindergarten to Grade 12) combining the Cambodian national curriculum with modern STEM learning.'
      },
      {
        title: 'School Uniforms, Books & Educational Services',
        percentage: '10%',
        description: 'Textbooks, school merchandise, educational field trips, study abroad counseling, and transportation services.'
      }
    ],
    economicMoat: [
      {
        title: 'Priceless Brand Trust & Alumni Reputation',
        badge: 'Trust Moat',
        description: 'Over 50,000 alumni and two decades of stellar academic outcomes have cemented MJQE as the gold standard for middle-class Cambodian families.'
      },
      {
        title: 'Negative Working Capital (Upfront Tuition)',
        badge: 'Cash Flow Moat',
        description: 'Parents pay term tuition months in advance before classes start, providing strong upfront liquidity with zero accounts receivable risk.'
      }
    ],
    catalysts: [
      'Aggressive campus footprint expansion into high-growth provinces (Siem Reap, Battambang, Takeo, Kampong Cham).',
      'Rapidly expanding Cambodian middle class prioritizing premium bilingual and international education.',
      'Launch of specialized higher-education programs and technical vocational training academies.'
    ],
    risks: [
      'Competition from emerging international schools and local bilingual education academies.',
      'Teacher retention and recruitment costs for high-caliber native English-speaking educators.'
    ],
    quantoThesis: 'Education is the ultimate non-cyclical defensive asset: parents will sacrifice almost anything before cutting school tuition. Quanto Call options on MJQE offer foreign investors structural exposure to Southeast Asia’s young demographic dividend with FX peace of mind.'
  },

  PPSP: {
    ticker: 'PPSP',
    name: 'Royal Group Phnom Penh SEZ Plc.',
    khmerName: 'រ៉ូយ៉ាល់ គ្រុប ភ្នំពេញ អេសអ៊ីហ្សិត ភីអិលស៊ី',
    sector: 'Industrial Real Estate & Utility Operations',
    board: 'Main Board',
    founded: 2006,
    ipoYear: 2016,
    headquarters: 'Phnom Penh, Cambodia',
    logo: '/Phnom Penh SEZ.png',
    tagline: 'Premier industrial park hosting world-renowned multinational manufacturing giants on National Road 4.',
    eli5: {
      hook: 'Where do famous international car companies and electronics brands set up their factories when they arrive in Cambodia?',
      analogy: 'Imagine you own a huge, beautifully planned, secure city with smooth private roads, guaranteed clean electricity that never turns off, pure treated water, and dedicated customs officers on site. When world-famous companies like Toyota, MinebeaMitsumi, and Denso want to build factories, they don’t want to buy random jungle land—they pay you millions of dollars to lease a safe plot inside your park, plus monthly bills for water and power!',
      simpleSummary: 'PPSP develops and manages an industrial zone where multinational corporations lease land and buy water, electricity, and security services.'
    },
    howTheyMakeMoney: [
      {
        title: 'Industrial Land Leases & Sales',
        percentage: '50%',
        description: 'Long-term 50-year leasehold sales of fully prepared industrial land plots with ready-to-build utility connections.'
      },
      {
        title: 'Electricity & Water Utility Distribution',
        percentage: '35%',
        description: 'Recurring utility distribution tariffs for supplying reliable high-capacity electric power and treated industrial water to tenant factories.'
      },
      {
        title: 'Rental Factories, Security & Maintenance Fees',
        percentage: '15%',
        description: 'Turnkey ready-built factory leases, heavy vehicle parking, customs clearing assistance, and common maintenance service charges.'
      }
    ],
    economicMoat: [
      {
        title: 'Prime Logistics Hub on National Road 4',
        badge: 'Location Moat',
        description: 'Located strategically along the primary artery linking Phnom Penh to Sihanoukville Port, right next to the new expressway entrance.'
      },
      {
        title: 'Prestigious Global Anchor Tenants',
        badge: 'Tenant Sticky Moat',
        description: 'Home to over 100 top Japanese, American, and European manufacturers (including Toyota assembly, Sumitomo, and Laurelton Diamonds) who invest tens of millions in fixed plants.'
      }
    ],
    catalysts: [
      'Toyota’s landmark assembly plant inside PPSP stimulating a tier-1 auto parts supplier ecosystem.',
      '"China+1" diversification accelerating global electronics and automotive component manufacturers relocating to Southeast Asia.',
      'Development of new industrial park phases and renewable rooftop solar power integration.'
    ],
    risks: [
      'Lumpy quarter-to-quarter revenue recognition heavily influenced by timing of large land parcel lease signings.',
      'Global macroeconomic headwinds slowing down multinational FDI capital expenditures.'
    ],
    quantoThesis: 'PPSP bridges foreign direct investment (FDI) with recurring industrial utility cash flows. Quanto Call options give foreign investors direct exposure to Cambodia’s manufacturing rise while locking in a fixed USD payout conversion.'
  },

  DBDE: {
    ticker: 'DBDE',
    name: 'DBD Engineering Plc.',
    khmerName: 'ឌីប៊ីឌី អ៊ិនជីនារីង ភីអិលស៊ី',
    sector: 'MEP Engineering & Construction Services',
    board: 'Growth Board',
    founded: 1995,
    ipoYear: 2021,
    headquarters: 'Phnom Penh, Cambodia',
    logo: '/DBDE.png',
    tagline: 'Cambodia’s leading multi-disciplinary mechanical, electrical, and plumbing (MEP) engineering contractor.',
    eli5: {
      hook: 'When someone builds a giant luxury shopping mall, who puts in all the air conditioners, electrical wires, and water pipes?',
      analogy: 'Imagine building a skyscraper with 40 floors. If you only build concrete walls, it is just a hollow rock! You need clever engineering magicians to install ice-cold air conditioning ducts so shoppers stay cool, thousands of hidden electrical wires so the lights turn on, and fire sprinklers to keep everyone safe. DBDE is the elite team of engineers who build the mechanical heart and veins of modern buildings!',
      simpleSummary: 'DBDE engineers and installs the air conditioning, electrical grids, plumbing, and fire protection systems for giant shopping centers, hotels, and luxury towers.'
    },
    howTheyMakeMoney: [
      {
        title: 'Mechanical, Electrical & Plumbing (MEP) Contracting',
        percentage: '75%',
        description: 'Turnkey engineering contracts for commercial complexes (including AEON Malls, Chip Mong Malls, and Hyatt Regency).'
      },
      {
        title: 'HVAC Air Conditioning & Clean Room Systems',
        percentage: '15%',
        description: 'Specialized ventilation and cooling systems for industrial pharmaceutical plants, food factories, and cleanrooms.'
      },
      {
        title: 'Facility Maintenance & Retrofitting Services',
        percentage: '10%',
        description: 'Ongoing preventive maintenance, energy-efficiency retrofits, and electrical panel upgrades for existing commercial towers.'
      }
    ],
    economicMoat: [
      {
        title: 'Tier-1 International Client Track Record',
        badge: 'Reputation Moat',
        description: 'Proven track record executing MEP works for Japanese hypermarket giant AEON and leading regional real estate conglomerates.'
      },
      {
        title: 'Comprehensive Multi-Disciplinary In-House Team',
        badge: 'Engineering Moat',
        description: 'One of the few Cambodian engineering firms capable of providing integrated mechanical, electrical, plumbing, and fire safety engineering under one roof.'
      }
    ],
    catalysts: [
      'Construction of new regional retail malls, mixed-use commercial towers, and industrial food processing plants.',
      'Green building standards (LEED / EDGE certification) creating high-margin demand for energy-efficient HVAC retrofits.',
      'Expansion into large-scale commercial solar rooftop installations.'
    ],
    risks: [
      'Sensitivity to cyclical downturns in commercial real estate construction cycles.',
      'Execution risks, supply chain delays for imported chillers, and contractor progress billing delays.'
    ],
    quantoThesis: 'DBDE is a high-beta growth instrument on Cambodia’s skyline development. Quanto options protect foreign investors against emerging-market currency fluctuations while capitalizing on commercial construction milestones.'
  },

  JSL: {
    ticker: 'JSL',
    name: 'JS Land Plc.',
    khmerName: 'ជេអេស លែន ភីអិលស៊ី',
    sector: 'Residential Real Estate Development',
    board: 'Growth Board',
    founded: 2014,
    ipoYear: 2022,
    headquarters: 'Phnom Penh, Cambodia',
    logo: '/JSL.jpg',
    tagline: 'Affordable, modern lifestyle condominium developer delivering quality homes to young Cambodian professionals.',
    eli5: {
      hook: 'Where do young married couples and ambitious professionals in the city buy their very first beautiful apartment?',
      analogy: 'Imagine a vibrant young couple working good jobs in Phnom Penh who want their own cozy home. Traditional luxury houses are way too expensive, but living far outside the city is too tiring. JSL builds sleek, affordable high-rise apartment towers (like The Garden Residency) with swimming pools, rooftop gyms, and 24-hour security at prices ordinary young families can afford on a monthly salary!',
      simpleSummary: 'JSL designs, builds, and sells modern, affordable condominium units with amenities tailored to Cambodia’s emerging urban middle class.'
    },
    howTheyMakeMoney: [
      {
        title: 'Condominium Unit Sales',
        percentage: '85%',
        description: 'Sales of studio, 1-bedroom, and 2-bedroom residential units in master-planned condominium projects like The Garden Residency (TGR).'
      },
      {
        title: 'Commercial Ground-Floor Leases',
        percentage: '10%',
        description: 'Leasing retail shopfronts, convenience store spaces, and cafes on the ground and podium levels of residential towers.'
      },
      {
        title: 'Property Management & Facility Fees',
        percentage: '5%',
        description: 'Ongoing building management, security, elevator maintenance, and residential amenity service fees.'
      }
    ],
    economicMoat: [
      {
        title: 'Sweet-Spot Affordable Price Positioning',
        badge: 'Value Moat',
        description: 'Focuses on the underserved $40,000–$80,000 price point for local buyers rather than speculative foreign-investor luxury penthouses.'
      },
      {
        title: 'Strategic High-Growth Suburban Locations',
        badge: 'Land Bank Moat',
        description: 'Selects land parcels in booming middle-class residential districts (Sen Sok) with immediate access to international schools and malls.'
      }
    ],
    catalysts: [
      'Handover of completed residential towers triggering revenue recognition milestones.',
      'Rapid young demographic formation in Phnom Penh driving the structural shift from traditional shophouses to modern condominiums.',
      'Partnerships with major commercial banks providing accessible, long-term 20-year home mortgages to young buyers.'
    ],
    risks: [
      'General slowdown in real estate buyer sentiment or tightening of mortgage approval standards by local banks.',
      'Cost escalation in construction raw materials (cement, rebar, structural glass).'
    ],
    quantoThesis: 'JSL captures the domestic urbanization mega-trend. A Quanto Call allows investors to participate in Cambodian urban homeownership growth without currency volatility eroding dollar profits.'
  },

  PCG: {
    ticker: 'PCG',
    name: 'Picasso City Garden Development Plc.',
    khmerName: 'ពីកាសូ ស៊ីធី ហ្គាដិន ឌីវេឡុបម៉ិន ភីអិលស៊ី',
    sector: 'Luxury Hospitality & Serviced Residences',
    board: 'Growth Board',
    founded: 2017,
    ipoYear: 2023,
    headquarters: 'Phnom Penh, Cambodia',
    logo: '/PCG.png',
    tagline: 'Art-inspired luxury high-rise serviced residential development in the prestigious heart of Phnom Penh (BKK1).',
    eli5: {
      hook: 'Imagine living in an ultra-luxurious hotel skyscraper designed like a world-famous art museum!',
      analogy: 'Imagine a magnificent, gleaming skyscraper in the most famous, fashionable neighborhood of Phnom Penh (Boeung Keng Kang 1). It is decorated with artistic themes inspired by the legendary master Pablo Picasso! International diplomats, high-flying business executives, and visiting foreign dignitaries love living here because it offers five-star hotel room service, infinity sky pools, and panoramic views of the city skyline!',
      simpleSummary: 'PCG develops and manages ultra-luxury art-themed high-rise serviced apartments and suites for international executives, diplomats, and affluent residents.'
    },
    howTheyMakeMoney: [
      {
        title: 'Luxury Serviced Apartment Rentals',
        percentage: '65%',
        description: 'Long-term and medium-term executive serviced apartment leases with hotel amenities catering to multinational corporate staff and embassy officials.'
      },
      {
        title: 'Premium Penthouse & Suite Sales',
        percentage: '25%',
        description: 'High-end branded real estate sales targeting international high-net-worth investors seeking prime real estate yields.'
      },
      {
        title: 'Hospitality, Dining & Concierge Services',
        percentage: '10%',
        description: 'Fine-dining sky restaurants, banquet hosting, premium spa wellness facilities, and executive concierge services.'
      }
    ],
    economicMoat: [
      {
        title: 'Irreplaceable BKK1 Embassy-District Address',
        badge: 'Prime Real Estate Moat',
        description: 'BKK1 is Phnom Penh’s most prestigious and land-constrained district, making prime high-rise land assets nearly impossible to duplicate.'
      },
      {
        title: 'Picasso International Brand Licensing',
        badge: 'Luxury Brand Moat',
        description: 'Exclusive intellectual property and architectural styling rights bearing the Picasso art heritage, commanding higher rental premiums.'
      }
    ],
    catalysts: [
      'Resurgence of foreign direct investment, multinational delegations, and international business travel into Phnom Penh.',
      'High rental yield environment for prime BKK1 serviced suites compared to regional capitals (Bangkok, Singapore, Kuala Lumpur).',
      'Expansion into new boutique hospitality and branded luxury serviced residence developments.'
    ],
    risks: [
      'Exposure to executive luxury rental market cycles and international business relocation trends.',
      'Maintenance and operating cost management for five-star hotel-standard luxury amenities.'
    ],
    quantoThesis: 'PCG offers foreign investors a pure luxury asset in Phnom Penh’s most exclusive zip code. A Quanto Call allows investors to target high-end capital appreciation and rental yield growth with complete foreign exchange protection.'
  }
};
