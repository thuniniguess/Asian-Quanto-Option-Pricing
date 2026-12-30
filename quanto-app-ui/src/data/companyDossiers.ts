export interface CompanyDossierItem {
  ticker: string;
  name: string;
  image: string;
  paragraphs: string[];
}

export const COMPANY_DOSSIERS: Record<string, CompanyDossierItem> = {
  PWSA: {
    ticker: 'PWSA',
    name: 'Phnom Penh Water Supply Authority (PPWSA)',
    image: '/business-photos/pwsa.jpg',
    paragraphs: [
      "Phnom Penh Water Supply Authority (PPWSA), trading under the ticker symbol PWSA, is a state-owned public enterprise that traces its foundational roots back to 1895 before being officially reorganized under royal decree in 1960 and later established as an autonomous commercial utility in 1996. Governed under the oversight of the Ministry of Industry, Science, Technology & Innovation alongside the Ministry of Economy and Finance, the authority’s Board of Directors is chaired by H.E. Sim Sitha, with operational leadership directed by Director General H.E. Long Naro. On April 18, 2012, PPWSA made history by becoming the very first company to conduct an initial public offering and list on the Cambodia Securities Exchange (CSX), officially inaugurating trading on the nation's equity market with a 15% public float.",
      "As a commercialized public utility, PPWSA holds the exclusive mandate to produce, treat, and distribute clean potable water across the capital city of Phnom Penh and its rapidly growing peri-urban districts in Kandal Province. Its operations encompass raw water extraction from the Mekong, Tonle Sap, and Bassac rivers, large-scale water treatment across facilities such as Phum Prek, Chroy Changvar, Chamkar Mon, and Bak Kheng, as well as the construction and management of thousands of kilometers of distribution pipeline networks. Beyond utility billing and expanding domestic piped connections, the authority provides specialized technical consulting, water quality testing, network engineering, and meter installation services, operating as a globally recognized benchmark for public sector operational efficiency and low non-revenue water loss."
    ]
  },

  GTI: {
    ticker: 'GTI',
    name: 'Grand Twins International (Cambodia) Plc.',
    image: '/business-photos/gti.jpg',
    paragraphs: [
      "Grand Twins International (Cambodia) Plc., trading as GTI, was incorporated in November 2007 under the laws of Cambodia by Taiwanese apparel manufacturing investors and acquired QMI Industrial Co., Ltd. in 2008. Led by Chairman Yang Shaw Chwan alongside Chief Executive Officer Chen Tsung-Chi, the company made history on June 16, 2014, when it officially listed on the Main Board of the Cambodia Securities Exchange. Its listing marked the second initial public offering on the exchange and made GTI the very first private, foreign-invested manufacturing enterprise to go public in Cambodia.",
      "The company operates primarily as an export-oriented original equipment manufacturer (OEM) and cut, make, and trim (CMT) garment producer. Its manufacturing lines specialize in high-end athletic and casual apparel—such as training suits, jackets, polo shirts, and track shorts—primarily contracted for international sporting brands, most notably Adidas and its global affiliates. GTI’s core operations encompass pattern drafting, fabric cutting, automated stitching, printing, embroidery, quality control inspection, and bonded logistics, exporting mass volumes directly to North American, European, and Asian consumer markets."
    ]
  },

  PPAP: {
    ticker: 'PPAP',
    name: 'Phnom Penh Autonomous Port',
    image: '/business-photos/ppap.jpg',
    paragraphs: [
      "Phnom Penh Autonomous Port, trading under the ticker symbol PPAP, is a state-owned river port authority with operational history dating back to 1905 before gaining legal autonomy as a commercial public enterprise in 1998. Operating under the technical supervision of the Ministry of Public Works and Transport and the financial supervision of the Ministry of Economy and Finance, PPAP is governed under the leadership of Chairman and Chief Executive Officer H.E. Hei Bavy. On December 9, 2015, PPAP became the third company to complete an IPO and debut on the Main Board of the CSX.",
      "PPAP serves as the Kingdom's principal international inland river port, controlling a 160-kilometer jurisdiction along the Mekong, Tonle Sap, and Bassac rivers. Its core revenue stems from stevedoring, terminal handling, lift-on/lift-off (Lo-Lo), storage, and pilotage services, centered primarily around the New Container Terminal LM17 in Kandal Province. Beyond container operations, PPAP runs inland dry ports, manages river cruise passenger terminals, provides customs clearance processing facilities, and facilitates vital feeder barge transport connecting Cambodian manufacturers directly to deep-water hubs in Vietnam (Cai Mep) for onward global shipment."
    ]
  },

  PPSP: {
    ticker: 'PPSP',
    name: 'Royal Group Phnom Penh SEZ Plc.',
    image: '/business-photos/ppsp.jpg',
    paragraphs: [
      "Royal Group Phnom Penh SEZ Plc., trading as PPSP, was founded in 2006 as Phnom Penh SEZ Co., Ltd. by developer Lim Chhiv Ho before later being acquired and rebranded under Neak Oknha Kith Meng’s Royal Group conglomerate. Chaired by Neak Oknha Kith Meng and guided by an international executive board, the company listed on the Main Board of the CSX on May 30, 2016. Its public listing established PPSP as the capital market’s anchor industrial infrastructure stock, representing a bridge between domestic capital and foreign direct investment.",
      "The company's core business involves the development, sale, leasing, and operational management of Cambodia’s flagship multi-product special economic zone, located on National Road 4 outside Phnom Penh. PPSP generates sustained recurring revenue through industrial land plot subleases, factory shell construction, and park utility monopolies, which include private power transmission, high-capacity water purification, wastewater treatment, and digital telecom connectivity. It caters heavily to blue-chip multinational manufacturers—particularly Japanese, Chinese, and Western firms—in electronics, automotive wiring harnesses, food processing, and medical device manufacturing."
    ]
  },

  PAS: {
    ticker: 'PAS',
    name: 'Sihanoukville Autonomous Port',
    image: '/business-photos/pas.jpg',
    paragraphs: [
      "Sihanoukville Autonomous Port, listed under the ticker symbol PAS, originated in 1956 as the Port of Kampong Som before restructuring as an autonomous state enterprise in 1998. Positioned under the joint policy stewardship of the Ministry of Public Works and Transport and the Ministry of Economy and Finance, the port is chaired and led by Delegate of the Royal Government H.E. Lou Kim Chhun. PAS officially launched its initial public offering and began trading on the CSX Main Board on June 8, 2017, securing strategic equity participation from Japan International Cooperation Agency (JICA).",
      "PAS operates Cambodia’s sole deep-sea maritime port, processing over 70% of the Kingdom’s total international container traffic. The port’s commercial activities center on heavy container stevedoring, bulk break and general cargo handling, bonded warehousing, maritime vessel berthing, and pilotage tug services across the Gulf of Thailand. In addition to handling marine logistics, PAS operates an adjacent 45-hectare dedicated Special Economic Zone and manages continuous deep-water expansion projects designed to accommodate panamax-class cargo vessels sailing directly to US and European deep-sea routes."
    ]
  },

  ABC: {
    ticker: 'ABC',
    name: 'ACLEDA Bank Plc.',
    image: '/business-photos/abc.jpg',
    paragraphs: [
      "ACLEDA Bank Plc., listed under the ticker ABC, originated in January 1993 as a national NGO focused on microenterprise credit and vocational development before receiving a full commercial banking license from the National Bank of Cambodia in 2003. Led by Chairman of the Board of Directors Dr. In Channy and governed with an executive team that scaled the bank from community microcredit into Cambodia's largest domestic commercial lender, ACLEDA debuted on the CSX Main Board on May 25, 2020. Its listing represented a watershed moment for the local bourse, instantly multiplying CSX total market capitalization and trading liquidity.",
      "ACLEDA operates a full-service universal banking model catering to micro, small, medium, and large corporate enterprises, alongside retail consumers. Its core business includes deposit mobilization, agricultural lending, SME credit, international trade financing, syndicated project funding, and treasury foreign exchange operations. A market leader in retail payments, ACLEDA manages the Kingdom’s largest national branch footprint and ATM infrastructure, driven heavily by its ACLEDA mobile digital payment ecosystem and seamless cross-border integration through Bakong QR network switches."
    ]
  },

  PEPC: {
    ticker: 'PEPC',
    name: 'Pestech (Cambodia) Plc.',
    image: '/business-photos/pepc.jpg',
    paragraphs: [
      "Pestech (Cambodia) Plc., trading as PEPC, was incorporated in 2010 as the local operating subsidiary of Malaysian power infrastructure conglomerate PESTECH International Berhad. Chaired by Paul Lim Pay Chuan and managed alongside an executive team specializing in high-voltage transmission, the company conducted its initial public offering and listed on the CSX Main Board on August 12, 2020. This milestone made PEPC the exchange’s first publicly traded engineering, procurement, construction, and commissioning (EPCC) utility contractor.",
      "PEPC’s business focuses on the turnkey engineering, construction, testing, and commissioning of electrical power transmission systems, high-voltage substations, and utility switchyards. Working directly with Electricité du Cambodge (EDC) and independent power producers, the company designs and builds 115 kV, 230 kV, and 500 kV transmission lines linking regional hydropower and coal plants to urban load centers. Its services also extend to grid asset management, underground cabling, renewable solar EPC installations, and industrial electrical maintenance across the Mekong region."
    ]
  },

  CGSM: {
    ticker: 'CGSM',
    name: 'CAMGSM Plc. (Cellcard)',
    image: '/business-photos/cgsm.jpg',
    paragraphs: [
      "CAMGSM Plc., trading under the ticker symbol CGSM and commercially known across Cambodia as Cellcard, was incorporated in 1996 as a joint venture between the Royal Group and Millicom International Cellular. Chaired by Neak Oknha Kith Meng, the telecom operator became wholly Cambodian-owned through Royal Group’s buyout in 2009. On June 27, 2023, CAMGSM officially listed on the Main Board of the CSX, completing what was one of the market's most anticipated corporate IPOs and raising dedicated capital to expand digital infrastructure nationwide.",
      "The company's core operations comprise cellular voice, high-speed mobile data, broadband connectivity, and digital enterprise ICT solutions. Serving millions of subscribers, CAMGSM operates nationwide 4G/LTE cellular towers, fiber-optic backbone routes, enterprise leased lines, cloud hosting, and value-added fintech communications. It delivers bundled digital entertainment, mobile gaming packages, and business IoT integration, remaining one of Cambodia’s foundational domestic telecommunication providers alongside Smart and Viettel."
    ]
  },

  MJQE: {
    ticker: 'MJQE',
    name: 'Mengly J. Quach Education Plc.',
    image: '/business-photos/mjqe.jpg',
    paragraphs: [
      "Mengly J. Quach Education Plc., trading as MJQE, was founded in 2005 by Cambodian-American educator and physician Neak Oknha Dr. Mengly J. Quach. Serving as Founder, Chairman, and Chief Executive Officer, Dr. Quach guided the institution from a single classroom into one of Cambodia's largest private academic networks. MJQE completed its public offering and officially listed on the Main Board of the CSX on June 28, 2023, establishing the first publicly traded private education provider in the Kingdom.",
      "MJQE's business model encompasses private general and vocational education across pre-kindergarten to grade 12 and adult continuing education. Its core operations run through two flagship education brands: the American Intercon School (AIS), which delivers bilingual Khmer-American basic education following national curricula, and the Aii Language Center (Aii), which provides intensive English, Chinese, and Thai language training. The group also generates supplementary revenue through student overseas study placement consulting, teacher training programs, publishing, educational retail, and cafeteria catering services across its nationwide campus network."
    ]
  },

  DBDE: {
    ticker: 'DBDE',
    name: 'DBD Engineering Plc.',
    image: '/business-photos/dbde.png',
    paragraphs: [
      "DBD Engineering Plc., listed under the ticker DBDE, was established in 1995 by founding Cambodian and foreign engineers before transforming into a multi-disciplinary construction engineering firm. Governed under the leadership of Chairman and Managing Director Neak Oknha Tang Kuong, the company made capital markets history on September 6, 2021. By doing so, DBDE became the very first company to successfully list its shares on the CSX Growth Board, a dedicated secondary board designed to provide capital-raising avenues for high-potential small and medium-sized enterprises (SMEs).",
      "DBDE provides mechanical, electrical, and plumbing (MEP) engineering, heating, ventilation, and air conditioning (HVAC) systems, as well as general civil building construction. The company serves commercial real estate developers, multinational factory operators, and retail complexes—having engineered major installations for high-profile retail malls such as AEON Mall, corporate bank headquarters, and luxury hotels. Its services range from preliminary CAD/BIM architectural modeling and structural steel framing to industrial switchboard fabrication, fire protection piping, and post-completion facilities maintenance."
    ]
  },

  JSL: {
    ticker: 'JSL',
    name: 'JS Land Plc.',
    image: '/business-photos/jsl.png',
    paragraphs: [
      "JS Land Plc., trading as JSL, was incorporated as a private limited real estate development company in December 2014 by a joint consortium of Cambodian and Malaysian property developers. The company is chaired by Oknha Koy Le San, with executive management directed by Chief Executive Officer Dato' Yap Ting Chiat. Transitioning into a public company to facilitate market access, JS Land completed its initial public offering and listed on the CSX Growth Board on February 10, 2022, becoming the second enterprise to debut on the SME-focused board.",
      "JSL's business model centers on residential condominium development, targeting Cambodia's growing young urban workforce and middle-class households with affordable-to-mid-tier urban homes. The company’s flagship developments include The Garden Residency series (such as GR1 in Sen Sok and GR2), offering strata-titled residential units with lifestyle amenities including sky gardens, swimming pools, and co-working lounges. Its revenue is driven by direct off-plan and completed condo unit sales, property leasing management, and post-handover facilities administration."
    ]
  },

  PCG: {
    ticker: 'PCG',
    name: 'Picasso City Garden Development Plc.',
    image: '/business-photos/pcg.jpg',
    paragraphs: [
      "Picasso City Garden Development Plc., listed under the ticker PCG, was founded in Phnom Penh in 2016 as a specialized luxury real estate development arm affiliated with Taiwan-based Titan Stone Group. The company is chaired by Teng Cheng Yueh, who heads its corporate governance and international investor relations. Following approval from the Securities and Exchange Regulator of Cambodia (SERC), PCG made its public debut on December 10, 2025, listing on the CSX Growth Board as the exchange's twelfth overall listed equity issuer.",
      "PCG focuses on high-end luxury residential property development, architectural branding, and asset management. Its landmark development is the Picasso City Garden Condominium located in BKK1, Phnom Penh, built under official licensing from the Picasso Art International Foundation. The company generates revenue through luxury strata-titled residential sales, high-yield serviced apartment leasing, premium club facilities management, and international property brokerage catering to expatriate and overseas real estate investors."
    ]
  }
};
