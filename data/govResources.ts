export interface GovResource {
  id: number;
  name: string;
  description: string;
  source: string;
  url: string;
  eligibility: string;
  salaryOrGrants: string;
  deadline: string;
  category: 'scheme' | 'job';
  subcategory: 'education' | 'health' | 'agriculture' | 'others';
}

export const govResources: GovResource[] = [
  // ==================== SCHEMES - EDUCATION (15) ====================
  {
    id: 1, name: 'National Scholarship Portal',
    description: 'Central sector scheme for meritorious students from economically weaker sections to pursue higher education.',
    source: 'Ministry of Education', url: 'https://scholarships.gov.in',
    eligibility: 'Students with family income below ₹8 lakh/year, minimum 60% marks in previous exam',
    salaryOrGrants: 'Up to ₹20,000 per annum', deadline: '31 October 2026',
    category: 'scheme', subcategory: 'education'
  },
  {
    id: 2, name: 'PM Vidya Lakshmi Portal',
    description: 'Single window portal for students to access information and apply for educational loans and scholarships.',
    source: 'Ministry of Finance', url: 'https://www.vidyalakshmi.co.in',
    eligibility: 'Indian students admitted to recognized higher education institutions',
    salaryOrGrants: 'Education loans up to ₹50 lakh', deadline: 'Rolling basis',
    category: 'scheme', subcategory: 'education'
  },
  {
    id: 3, name: 'Central Sector Scheme of Scholarships for College and University Students',
    description: 'Merit-cum-means scholarship for students who cannot continue education due to financial constraints.',
    source: 'Department of Higher Education', url: 'https://www.education.gov.in/scholarships',
    eligibility: 'Top 20% in Class XII, family income below ₹8 lakh/year',
    salaryOrGrants: '₹10,000 per annum for graduation', deadline: '15 November 2026',
    category: 'scheme', subcategory: 'education'
  },
  {
    id: 4, name: 'AICTE Pragati Scholarship for Girls',
    description: 'Scholarship for girl students pursuing technical education at AICTE approved institutions.',
    source: 'AICTE', url: 'https://www.aicte-india.org/bureaus/swanath',
    eligibility: 'Girl students in AICTE approved technical programs, family income below ₹8 lakh/year',
    salaryOrGrants: '₹50,000 per annum + tuition fee', deadline: '31 December 2026',
    category: 'scheme', subcategory: 'education'
  },
  {
    id: 5, name: 'AICTE Saksham Scholarship for Differently Abled',
    description: 'Scholarship for differently abled students pursuing technical education.',
    source: 'AICTE', url: 'https://www.aicte-india.org/bureaus/swanath',
    eligibility: 'Differently abled students with 40%+ disability in AICTE approved programs',
    salaryOrGrants: '₹50,000 per annum', deadline: '31 December 2026',
    category: 'scheme', subcategory: 'education'
  },
  {
    id: 6, name: 'PG Indira Gandhi Scholarship for Single Girl Child',
    description: 'Scholarship for single girl child pursuing Post Graduate studies in any recognized institution.',
    source: 'UGC', url: 'https://www.ugc.ac.in/igssc.aspx',
    eligibility: 'Single girl child only child of parents, up to 30 years of age',
    salaryOrGrants: '₹3,100 per month for 2 years', deadline: '31 January 2027',
    category: 'scheme', subcategory: 'education'
  },
  {
    id: 7, name: 'Ishan Uday Scholarship for North Eastern Students',
    description: 'Scholarship for students from North Eastern states pursuing higher education across India.',
    source: 'Ministry of Development of North Eastern Region', url: 'https://www.education.gov.in/ishan-uday',
    eligibility: 'Domicile of North Eastern states, family income below ₹4.5 lakh/year',
    salaryOrGrants: 'Up to ₹7,800 per month', deadline: '31 October 2026',
    category: 'scheme', subcategory: 'education'
  },
  {
    id: 8, name: 'Begum Hazrat Mahal National Scholarship',
    description: 'Scholarship for meritorious girls belonging to minority communities.',
    source: 'Ministry of Minority Affairs', url: 'https://www.minorityaffairs.gov.in',
    eligibility: 'Girl students from minority communities studying in Class IX-XII',
    salaryOrGrants: '₹12,000 per annum', deadline: '30 November 2026',
    category: 'scheme', subcategory: 'education'
  },
  {
    id: 9, name: 'National Means cum Merit Scholarship (NMMS)',
    description: 'Scholarship to arrest dropout of meritorious students from economically weaker sections at Class VIII.',
    source: 'Department of School Education', url: 'https://www.education.gov.in/nmms',
    eligibility: 'Students with 55% marks in Class VII, family income below ₹3.5 lakh/year',
    salaryOrGrants: '₹12,000 per annum', deadline: '31 August 2026',
    category: 'scheme', subcategory: 'education'
  },
  {
    id: 10, name: 'Maulana Azad National Scholarship for Girls',
    description: 'Merit-cum-means scholarship for girls from minority communities pursuing higher education.',
    source: 'Maulana Azad Education Foundation', url: 'https://www.maef.nic.in',
    eligibility: 'Girls from minority communities, family income below ₹2 lakh/year',
    salaryOrGrants: '₹5,000 per month', deadline: '31 December 2026',
    category: 'scheme', subcategory: 'education'
  },
  {
    id: 11, name: 'Prime Minister Research Fellowship (PMRF)',
    description: 'Fellowship for meritorious students pursuing PhD at IITs, IIMs, IISc, and central universities.',
    source: 'Ministry of Education', url: 'https://www.pmrf.in',
    eligibility: 'BTech/MTech graduates with excellent academic record from recognized institutions',
    salaryOrGrants: '₹70,000-80,000 per month', deadline: '15 March 2027',
    category: 'scheme', subcategory: 'education'
  },
  {
    id: 12, name: 'Sitaram Jindal Foundation Scholarship',
    description: 'Merit-based scholarship for students from Class I to professional courses.',
    source: 'Sitaram Jindal Foundation (in partnership with Govt)', url: 'https://www.sitaramjindalfoundation.org',
    eligibility: 'Students with 60%+ marks, family income below ₹2.5 lakh/year',
    salaryOrGrants: '₹500-2,000 per month', deadline: '31 October 2026',
    category: 'scheme', subcategory: 'education'
  },
  {
    id: 13, name: 'OBE Scholarships for Overseas Education',
    description: 'Scholarship for students from SC/OBC/ST/EBC categories to pursue overseas higher education.',
    source: 'Ministry of Social Justice', url: 'https://www.justice.gov.in',
    eligibility: 'SC/OBC/ST/EBC students with 60%+ marks in graduation',
    salaryOrGrants: 'Tuition fee + living expenses up to ₹30 lakh', deadline: '31 March 2027',
    category: 'scheme', subcategory: 'education'
  },
  {
    id: 14, name: 'National Fellowship for Higher Education (NFHE)',
    description: 'Fellowship for ST students pursuing MPhil/PhD in sciences, humanities and social sciences.',
    source: 'Ministry of Tribal Affairs', url: 'https://www.tribal.gov.in',
    eligibility: 'ST students who have cleared NET-JRF or equivalent',
    salaryOrGrants: '₹35,000-45,000 per month', deadline: '31 December 2026',
    category: 'scheme', subcategory: 'education'
  },
  {
    id: 15, name: 'State Merit Scholarship (Various States)',
    description: 'Merit-based scholarship for state domicile students pursuing higher education within the state.',
    source: 'State Education Departments', url: 'https://www.education.gov.in/state-scholarships',
    eligibility: 'State domicile with 70%+ marks in Class XII',
    salaryOrGrants: '₹15,000-25,000 per annum', deadline: '30 September 2026',
    category: 'scheme', subcategory: 'education'
  },

  // ==================== SCHEMES - HEALTH (15) ====================
  {
    id: 16, name: 'Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (PM-JAY)',
    description: 'Health insurance scheme providing cashless hospitalization coverage for secondary and tertiary care.',
    source: 'National Health Authority', url: 'https://www.pmjay.gov.in',
    eligibility: 'Below poverty line families as per SECC database, 10.74 crore families',
    salaryOrGrants: '₹5 lakh per family per year coverage', deadline: 'Open enrollment - ongoing',
    category: 'scheme', subcategory: 'health'
  },
  {
    id: 17, name: 'National Health Mission (NHM)',
    description: 'Flagship program providing comprehensive primary healthcare to rural and urban areas.',
    source: 'Ministry of Health & Family Welfare', url: 'https://www.nhm.nic.in',
    eligibility: 'All citizens, with focus on rural and underserved populations',
    salaryOrGrants: 'Free primary healthcare services', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'health'
  },
  {
    id: 18, name: 'Pradhan Mantri Ayushman Bharat Health Infrastructure Mission (PM-ABHIM)',
    description: 'Scheme to strengthen health infrastructure across India including diagnostics and critical care.',
    source: 'Ministry of Health & Family Welfare', url: 'https://pmabhim.mohfw.gov.in',
    eligibility: 'All citizens, especially in underserved districts',
    salaryOrGrants: 'Free diagnostic and treatment services', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'health'
  },
  {
    id: 19, name: 'Janani Suraksha Yojana (JSY)',
    description: 'Maternal health scheme providing cash assistance to pregnant women for institutional delivery.',
    source: 'Ministry of Health & Family Welfare', url: 'https://www.nhm.nic.in/jsy.htm',
    eligibility: 'Pregnant women from BPL families, 19+ years of age',
    salaryOrGrants: '₹1,400 in rural areas, ₹1,000 in urban areas per delivery',
    deadline: 'Ongoing',
    category: 'scheme', subcategory: 'health'
  },
  {
    id: 20, name: 'Rashtriya Bal Swasthya Karyakram (RBSK)',
    description: 'Child health screening program for early detection of diseases, defects, and deficiencies.',
    source: 'Ministry of Health & Family Welfare', url: 'https://www.nhm.nic.in/rbsk.htm',
    eligibility: 'All children from birth to 18 years in government schools and anganwadis',
    salaryOrGrants: 'Free health screening and treatment', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'health'
  },
  {
    id: 21, name: 'National Mental Health Programme (NMHP)',
    description: 'Program to provide mental health services at primary healthcare level across districts.',
    source: 'Ministry of Health & Family Welfare', url: 'https://www.nhm.nic.in/nmhp.htm',
    eligibility: 'All citizens requiring mental health support',
    salaryOrGrants: 'Free mental health counseling and treatment', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'health'
  },
  {
    id: 22, name: 'Pradhan Mantri Swasthya Suraksha Yojana (PMSSY)',
    description: 'Scheme for setting up AIIMS-like institutions and upgrading medical colleges across India.',
    source: 'Ministry of Health & Family Welfare', url: 'https://www.pmssy-mohfw.nic.in',
    eligibility: 'Medical professionals and students in affiliated institutions',
    salaryOrGrants: 'Subsidized medical education and treatment', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'health'
  },
  {
    id: 23, name: 'National AIDS Control Programme (NACP)',
    description: 'Program for prevention, treatment and control of HIV/AIDS in India.',
    source: 'National AIDS Control Organization', url: 'https://www.naco.gov.in',
    eligibility: 'All citizens, focus on high-risk groups',
    salaryOrGrants: 'Free HIV testing, counseling and ART treatment', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'health'
  },
  {
    id: 24, name: 'National TB Elimination Programme (NTEP)',
    description: 'Program aiming to eliminate tuberculosis in India through free diagnosis and treatment.',
    source: 'Ministry of Health & Family Welfare', url: 'https://www.tbcindia.gov.in',
    eligibility: 'All TB patients in India',
    salaryOrGrants: 'Free diagnosis, treatment and ₹500/month nutritional support',
    deadline: 'Ongoing',
    category: 'scheme', subcategory: 'health'
  },
  {
    id: 25, name: 'Janani Shishu Suraksha Karyakram (JSSK)',
    description: 'Scheme ensuring free maternal and neonatal healthcare services in public health facilities.',
    source: 'Ministry of Health', url: 'https://www.nhm.nic.in/jssk.htm',
    eligibility: 'All pregnant women and sick infants up to 1 year in public hospitals',
    salaryOrGrants: 'Free delivery, medicines, diagnostics, and diet', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'health'
  },
  {
    id: 26, name: 'Pradhan Mantri National Dialysis Programme',
    description: 'Free dialysis services for poor patients suffering from chronic kidney disease.',
    source: 'Ministry of Health', url: 'https://www.nhm.nic.in/dialysis.htm',
    eligibility: 'BPL patients with chronic kidney disease',
    salaryOrGrants: 'Free dialysis at public hospitals and PPP facilities', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'health'
  },
  {
    id: 27, name: 'Rashtriya Kishor Swasthya Karyakram (RKSK)',
    description: 'Health program targeting adolescents for nutrition, sexual health, and mental health.',
    source: 'Ministry of Health & Family Welfare', url: 'https://www.nhm.nic.in/rksk.htm',
    eligibility: 'Adolescents aged 10-19 years',
    salaryOrGrants: 'Free health services and counseling', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'health'
  },
  {
    id: 28, name: 'National Programme for Prevention and Control of Cancer, Diabetes, CVD and Stroke (NPCDCS)',
    description: 'Program for screening and management of non-communicable diseases at primary level.',
    source: 'Ministry of Health', url: 'https://www.nhm.nic.in/npcdcs.htm',
    eligibility: 'All citizens above 30 years',
    salaryOrGrants: 'Free screening and medicines for NCDs', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'health'
  },
  {
    id: 29, name: 'Mission Indradhanush',
    description: 'Universal immunization program covering unvaccinated children and pregnant women.',
    source: 'Ministry of Health & Family Welfare', url: 'https://www.nhm.nic.in/mi.htm',
    eligibility: 'Children up to 2 years and pregnant women not fully immunized',
    salaryOrGrants: 'Free vaccination against 12 vaccine-preventable diseases', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'health'
  },
  {
    id: 30, name: 'National Organ Transplant Programme (NOTP)',
    description: 'Financial assistance for organ transplantation for below-poverty-line patients.',
    source: 'Ministry of Health & Family Welfare', url: 'https://www.notto.gov.in',
    eligibility: 'BPL patients needing organ transplant in government hospitals',
    salaryOrGrants: 'Up to ₹5 lakh per transplant', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'health'
  },

  // ==================== SCHEMES - AGRICULTURE (15) ====================
  {
    id: 31, name: 'PM Kisan Samman Nidhi (PM-KISAN)',
    description: 'Direct income support scheme providing financial assistance to all landholding farmers.',
    source: 'Ministry of Agriculture & Farmers Welfare', url: 'https://www.pmkisan.gov.in',
    eligibility: 'All landholding farmers with cultivable land',
    salaryOrGrants: '₹6,000 per year in three equal installments', deadline: 'Ongoing registration',
    category: 'scheme', subcategory: 'agriculture'
  },
  {
    id: 32, name: 'PM Fasal Bima Yojana (PMFBY)',
    description: 'Crop insurance scheme providing financial coverage against crop loss due to natural calamities.',
    source: 'Ministry of Agriculture', url: 'https://www.pmfby.gov.in',
    eligibility: 'All farmers growing notified crops, loanee farmers mandatory coverage',
    salaryOrGrants: 'Insurance cover with 2% premium for kharif, 1.5% for rabi crops',
    deadline: '30 June 2026 (Kharif season)',
    category: 'scheme', subcategory: 'agriculture'
  },
  {
    id: 33, name: 'PM Krishi Sinchai Yojana (PMKSY)',
    description: 'Scheme to improve irrigation efficiency and water conservation in agriculture.',
    source: 'Ministry of Agriculture', url: 'https://www.pmksy.gov.in',
    eligibility: 'All farmers, priority to water-stressed districts',
    salaryOrGrants: 'Financial assistance up to 55% for micro-irrigation systems',
    deadline: 'Ongoing',
    category: 'scheme', subcategory: 'agriculture'
  },
  {
    id: 34, name: 'Soil Health Card Scheme',
    description: 'Scheme providing soil health cards to farmers with recommendations for nutrient management.',
    source: 'Department of Agriculture', url: 'https://www.soilhealth.dac.gov.in',
    eligibility: 'All farmers across India',
    salaryOrGrants: 'Free soil testing and fertilizer recommendations', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'agriculture'
  },
  {
    id: 35, name: 'e-NAM (National Agriculture Market)',
    description: 'Online trading platform for agricultural commodities connecting APMC mandis across India.',
    source: 'Ministry of Agriculture', url: 'https://www.enam.gov.in',
    eligibility: 'Farmers and traders registered on the platform',
    salaryOrGrants: 'Free listing, 0% commission on electronic trading', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'agriculture'
  },
  {
    id: 36, name: 'Mission for Integrated Development of Horticulture (MIDH)',
    description: 'Scheme for holistic growth of horticulture sector including fruits, vegetables, and flowers.',
    source: 'Ministry of Agriculture', url: 'https://www.midh.gov.in',
    eligibility: 'Farmers engaged in horticulture cultivation',
    salaryOrGrants: '50-75% subsidy on horticulture projects', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'agriculture'
  },
  {
    id: 37, name: 'National Mission for Sustainable Agriculture (NMSA)',
    description: 'Program promoting sustainable farming practices and climate-resilient agriculture.',
    source: 'Ministry of Agriculture', url: 'https://www.nmsa.dac.gov.in',
    eligibility: 'Farmers adopting sustainable agriculture practices',
    salaryOrGrants: 'Subsidy up to 50% for water-saving technologies', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'agriculture'
  },
  {
    id: 38, name: 'Paramparagat Krishi Vikas Yojana (PKVY)',
    description: 'Scheme promoting organic farming through cluster approach and certification.',
    source: 'Ministry of Agriculture', url: 'https://www.pkvvy.dac.gov.in',
    eligibility: 'Farmers willing to adopt organic farming in clusters of 50+ farmers',
    salaryOrGrants: '₹50,000 per hectare for 3 years', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'agriculture'
  },
  {
    id: 39, name: 'Agricultural Marketing Infrastructure (AMI)',
    description: 'Scheme for creating scientific storage and marketing infrastructure for farm produce.',
    source: 'Ministry of Agriculture', url: 'https://www.ami.gov.in',
    eligibility: 'Farmers, FPOs, cooperatives, and agri-entrepreneurs',
    salaryOrGrants: '25-33% capital subsidy on infrastructure projects', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'agriculture'
  },
  {
    id: 40, name: 'Kisan Credit Card (KCC) Scheme',
    description: 'Scheme providing short-term credit to farmers at subsidized interest rates for agriculture needs.',
    source: 'Ministry of Agriculture / RBI', url: 'https://www.kisancreditcard.gov.in',
    eligibility: 'All farmers, including sharecroppers and tenant farmers',
    salaryOrGrants: 'Credit up to ₹3 lakh at 4% interest per annum', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'agriculture'
  },
  {
    id: 41, name: 'Pradhan Mantri Kisan Maandhan Yojana',
    description: 'Pension scheme for small and marginal farmers providing monthly pension after age 60.',
    source: 'Ministry of Agriculture', url: 'https://www.pmkmy.gov.in',
    eligibility: 'Small and marginal farmers aged 18-40 years',
    salaryOrGrants: '₹3,000 per month pension after 60 years of age', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'agriculture'
  },
  {
    id: 42, name: 'National Food Security Mission (NFSM)',
    description: 'Mission to increase production of food grains through area expansion and productivity enhancement.',
    source: 'Ministry of Agriculture', url: 'https://www.nfsm.gov.in',
    eligibility: 'Farmers in identified districts',
    salaryOrGrants: 'Subsidized seeds, fertilizers and technical support', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'agriculture'
  },
  {
    id: 43, name: 'Rashtriya Krishi Vikas Yojana (RKVY)',
    description: 'Scheme providing flexibility to states for agriculture sector development projects.',
    source: 'Ministry of Agriculture', url: 'https://www.rkvy.nic.in',
    eligibility: 'State governments and farmers through state programs',
    salaryOrGrants: 'Varies by project and state allocation', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'agriculture'
  },
  {
    id: 44, name: 'Dairy Processing and Infrastructure Development Fund',
    description: 'Scheme for modernization of dairy processing and cold chain infrastructure.',
    source: 'Ministry of Fisheries, Animal Husbandry & Dairying', url: 'https://www.dadf.gov.in',
    eligibility: 'Milk unions, dairy cooperatives, and FPOs',
    salaryOrGrants: 'Up to 75% loan at subsidized rates', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'agriculture'
  },
  {
    id: 45, name: 'Pradhan Mantri Matsya Sampada Yojana (PMMSY)',
    description: 'Scheme for focused development of fisheries sector including inland and marine fisheries.',
    source: 'Ministry of Fisheries', url: 'https://www.pmmsy.gov.in',
    eligibility: 'Fishermen, fish farmers, and fishery entrepreneurs',
    salaryOrGrants: 'Up to 60% subsidy on aquaculture projects', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'agriculture'
  },

  // ==================== SCHEMES - OTHERS/MISC (15) ====================
  {
    id: 46, name: 'Pradhan Mantri Awas Yojana (PMAY-Urban & Rural)',
    description: 'Housing scheme providing pucca houses to all eligible beneficiaries in urban and rural areas.',
    source: 'Ministry of Housing & Urban Affairs / Rural Development',
    url: 'https://www.pmaymis.gov.in',
    eligibility: 'Households with no pucca house, economically weaker sections',
    salaryOrGrants: 'Up to ₹2.67 lakh subsidy for home construction', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'others'
  },
  {
    id: 47, name: 'Pradhan Mantri Ujjwala Yojana (PMUY)',
    description: 'Scheme providing free LPG connections to below-poverty-line households.',
    source: 'Ministry of Petroleum & Natural Gas', url: 'https://www.pmuy.gov.in',
    eligibility: 'BPL families with no existing LPG connection',
    salaryOrGrants: 'Free LPG connection + first refill + stove', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'others'
  },
  {
    id: 48, name: 'Saubhagya Yojana (Pradhan Mantri Sahaj Bijli Har Ghar Yojana)',
    description: 'Scheme for electrification of all unelectrified households in rural and urban areas.',
    source: 'Ministry of Power', url: 'https://www.saubhagya.gov.in',
    eligibility: 'All unelectrified households in India',
    salaryOrGrants: 'Free electricity connection', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'others'
  },
  {
    id: 49, name: 'Pradhan Mantri Mudra Yojana (PMMY)',
    description: 'Loan scheme for micro-enterprises and small businesses without collateral.',
    source: 'Ministry of Finance', url: 'https://www.mudra.org.in',
    eligibility: 'Small business owners, entrepreneurs, women entrepreneurs',
    salaryOrGrants: 'Loans up to ₹10 lakh in three categories', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'others'
  },
  {
    id: 50, name: 'Startup India Scheme',
    description: 'Initiative to promote innovation and entrepreneurship across India with tax benefits and funding.',
    source: 'Department for Promotion of Industry and Internal Trade', url: 'https://www.startupindia.gov.in',
    eligibility: 'Indian startups registered as private limited, LLP, or partnership',
    salaryOrGrants: 'Tax holiday for 3 years, ₹1 lakh crore fund of funds',
    deadline: 'Ongoing registration',
    category: 'scheme', subcategory: 'others'
  },
  {
    id: 51, name: 'Stand-Up India Scheme',
    description: 'Scheme promoting entrepreneurship among SC, ST, and women with bank loans for greenfield enterprises.',
    source: 'Ministry of Finance', url: 'https://www.standupmitra.in',
    eligibility: 'SC/ST and women entrepreneurs above 18 years',
    salaryOrGrants: 'Bank loans between ₹10 lakh to ₹1 crore', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'others'
  },
  {
    id: 52, name: 'Digital India Programme',
    description: 'Flagship programme to transform India into a digitally empowered society and knowledge economy.',
    source: 'Ministry of Electronics & IT', url: 'https://www.digitalindia.gov.in',
    eligibility: 'All Indian citizens and residents',
    salaryOrGrants: 'Free digital services and infrastructure', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'others'
  },
  {
    id: 53, name: 'Skill India Mission (PMKVY)',
    description: 'Scheme for skill development and vocational training of youth across various sectors.',
    source: 'Ministry of Skill Development & Entrepreneurship', url: 'https://www.pmkvyofficial.org',
    eligibility: 'Indian youth aged 15-45 years, school/college dropouts',
    salaryOrGrants: 'Free skill training with certification stipend up to ₹8,000',
    deadline: 'Ongoing',
    category: 'scheme', subcategory: 'others'
  },
  {
    id: 54, name: 'Pradhan Mantri Jan Dhan Yojana (PMJDY)',
    description: 'Financial inclusion scheme providing bank accounts, insurance, and pension to all households.',
    source: 'Ministry of Finance', url: 'https://www.pmjdy.gov.in',
    eligibility: 'All Indian citizens without a bank account',
    salaryOrGrants: 'Free overdraft up to ₹10,000, accidental insurance cover ₹2 lakh',
    deadline: 'Ongoing',
    category: 'scheme', subcategory: 'others'
  },
  {
    id: 55, name: 'Atal Pension Yojana (APY)',
    description: 'Universal pension scheme for unorganized sector workers providing guaranteed pension after 60.',
    source: 'PFRDA', url: 'https://www.atalpensionyojana.in',
    eligibility: 'Indian citizens aged 18-40 years, bank account holders',
    salaryOrGrants: 'Pension from ₹1,000 to ₹5,000 per month after 60', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'others'
  },
  {
    id: 56, name: 'Sukanya Samriddhi Yojana (SSY)',
    description: 'Small savings scheme for girl child education and marriage expenses with tax benefits.',
    source: 'Ministry of Finance', url: 'https://www.nsi.gov.in',
    eligibility: 'Parents/guardians of girl child below 10 years of age',
    salaryOrGrants: 'Interest rate 8.2% p.a., tax-free returns', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'others'
  },
  {
    id: 57, name: 'National Social Assistance Programme (NSAP)',
    description: 'Welfare scheme providing monthly pension to elderly, widows, and disabled persons.',
    source: 'Ministry of Rural Development', url: 'https://www.nsap.nic.in',
    eligibility: 'BPL elderly (60+), widows, and disabled persons',
    salaryOrGrants: '₹200-500 per month pension', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'others'
  },
  {
    id: 58, name: 'Pradhan Mantri Garib Kalyan Anna Yojana (PMGKAY)',
    description: 'Free food grain distribution scheme for poor households under NFSA.',
    source: 'Ministry of Consumer Affairs, Food & Public Distribution',
    url: 'https://www.food.gov.in',
    eligibility: 'Priority households under National Food Security Act',
    salaryOrGrants: 'Free 5 kg food grains per person per month', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'others'
  },
  {
    id: 59, name: 'Pradhan Mantri Kaushal Vikas Yojana (PMKVY) 4.0',
    description: 'Advanced skill training program focusing on Industry 4.0 skills and emerging technologies.',
    source: 'Ministry of Skill Development', url: 'https://www.pmkvyofficial.org',
    eligibility: 'Youth aged 15-45, recent graduates, and unemployed professionals',
    salaryOrGrants: 'Free training + certification + placement assistance', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'others'
  },
  {
    id: 60, name: 'National Career Service (NCS) Portal',
    description: 'Online portal connecting job seekers with employers and providing career guidance.',
    source: 'Ministry of Labour & Employment', url: 'https://www.ncs.gov.in',
    eligibility: 'All job seekers and employers in India',
    salaryOrGrants: 'Free registration, job matching, and career counseling', deadline: 'Ongoing',
    category: 'scheme', subcategory: 'others'
  },

  // ==================== JOBS - EDUCATION (10) ====================
  {
    id: 61, name: 'Navodaya Vidyalaya Samiti (NVS) Teaching Recruitment',
    description: 'Recruitment of PGT, TGT, and miscellaneous teaching staff for Jawahar Navodaya Vidyalayas.',
    source: 'Navodaya Vidyalaya Samiti, Ministry of Education', url: 'https://www.navodaya.gov.in',
    eligibility: 'Graduate/Post Graduate in relevant subject with B.Ed and CTET qualification',
    salaryOrGrants: 'Level 7-8 (₹44,900-1,42,400) per month', deadline: '15 August 2026',
    category: 'job', subcategory: 'education'
  },
  {
    id: 62, name: 'Kendriya Vidyalaya Sangathan (KVS) Teacher Recruitment',
    description: 'Recruitment of principals, vice-principals, PGT, TGT, and PRT for KVs across India.',
    source: 'KVS, Ministry of Education', url: 'https://www.kvsangathan.nic.in',
    eligibility: 'Graduate/PG with B.Ed, CTET/STET qualified as per post requirements',
    salaryOrGrants: 'Level 6-12 (₹35,400-2,09,200) per month', deadline: '30 September 2026',
    category: 'job', subcategory: 'education'
  },
  {
    id: 63, name: 'UGC NET Junior Research Fellowship (JRF)',
    description: 'National eligibility test for assistant professorship and JRF in Indian universities.',
    source: 'National Testing Agency (NTA)', url: 'https://www.ugcnet.nta.nic.in',
    eligibility: 'Master\'s degree with 55% marks (50% for reserved categories)',
    salaryOrGrants: '₹37,000+ HRA per month for JRF, Assistant Professor pay scale',
    deadline: '31 July 2026',
    category: 'job', subcategory: 'education'
  },
  {
    id: 64, name: 'NCERT Assistant Professor & Academic Posts',
    description: 'Recruitment of assistant professors and other academic positions at NCERT.',
    source: 'NCERT, Ministry of Education', url: 'https://www.ncert.nic.in',
    eligibility: 'PhD in relevant subject, NET/SLET qualified, minimum 55% at PG level',
    salaryOrGrants: 'Level 10 (₹57,700-1,82,400) per month', deadline: '30 November 2026',
    category: 'job', subcategory: 'education'
  },
  {
    id: 65, name: 'IIT Faculty Recruitment (Assistant Professor)',
    description: 'Rolling recruitment of assistant professors across all IITs in various engineering disciplines.',
    source: 'IIT (Various)', url: 'https://www.iit.ac.in',
    eligibility: 'PhD with excellent research record, 3+ years post-PhD experience preferred',
    salaryOrGrants: 'Level 12 (₹1,01,500-1,67,400) per month + academic allowances',
    deadline: 'Rolling basis',
    category: 'job', subcategory: 'education'
  },
  {
    id: 66, name: 'NIT Faculty Recruitment',
    description: 'Recruitment of professors, associate professors, and assistant professors across NITs.',
    source: 'NIT (Various)', url: 'https://www.nit.edu',
    eligibility: 'PhD in relevant discipline with teaching/research experience as per post',
    salaryOrGrants: 'Level 10-14 (₹57,700-2,09,200) per month', deadline: 'Rolling basis',
    category: 'job', subcategory: 'education'
  },
  {
    id: 67, name: 'Central University Faculty Recruitment',
    description: 'Recruitment of teaching faculty across all central universities in India.',
    source: 'Central Universities (Various)', url: 'https://www.ugc.ac.in',
    eligibility: 'PhD, NET/SLET, minimum 55% at PG level, research publications',
    salaryOrGrants: 'Level 10-14 (₹57,700-2,09,200) per month + allowances',
    deadline: 'Various dates',
    category: 'job', subcategory: 'education'
  },
  {
    id: 68, name: 'CTET (Central Teacher Eligibility Test)',
    description: 'National level exam for eligibility to teach in central government schools (KVS, NVS, etc.).',
    source: 'CBSE', url: 'https://www.ctet.nic.in',
    eligibility: 'Senior Secondary 50% + 2-year D.El.Ed for Primary; Graduate + B.Ed for Elementary',
    salaryOrGrants: 'Eligibility certificate for teaching posts (Level 6+)', deadline: '31 August 2026',
    category: 'job', subcategory: 'education'
  },
  {
    id: 69, name: 'DSSSB Teacher Recruitment (Delhi)',
    description: 'Recruitment of assistant teachers, TGT, and PGT for Delhi government schools.',
    source: 'Delhi Subordinate Services Selection Board', url: 'https://www.dsssb.delhi.gov.in',
    eligibility: 'Graduate/PG with B.Ed and CTET/STET, as per specific post requirements',
    salaryOrGrants: 'Level 6-8 (₹35,400-1,42,400) per month', deadline: '31 October 2026',
    category: 'job', subcategory: 'education'
  },
  {
    id: 70, name: 'AICTE Faculty Development Programme (FDP) Positions',
    description: 'Short-term faculty positions and training fellowships in AICTE approved institutions.',
    source: 'AICTE', url: 'https://www.aicte-india.org',
    eligibility: 'PhD/Pursuing PhD in engineering/management/pharmacy with teaching interest',
    salaryOrGrants: '₹50,000-75,000 per month stipend', deadline: 'Rolling basis',
    category: 'job', subcategory: 'education'
  },

  // ==================== JOBS - HEALTH (10) ====================
  {
    id: 71, name: 'AIIMS Nursing Officer Recruitment',
    description: 'Recruitment of nursing officers across all AIIMS institutions in India.',
    source: 'AIIMS (Various)', url: 'https://www.aiims.edu',
    eligibility: 'B.Sc. (Hons.) Nursing / Post Basic B.Sc. Nursing with valid registration',
    salaryOrGrants: 'Level 7 (₹44,900-1,42,400) per month + nursing allowance',
    deadline: '31 August 2026',
    category: 'job', subcategory: 'health'
  },
  {
    id: 72, name: 'ICMR Scientist Recruitment',
    description: 'Recruitment of scientists at various levels for biomedical research at ICMR institutes.',
    source: 'Indian Council of Medical Research', url: 'https://www.icmr.gov.in',
    eligibility: 'MD/PhD in relevant medical/health sciences with research publications',
    salaryOrGrants: 'Level 10-14 (₹57,700-2,09,200) per month', deadline: '30 September 2026',
    category: 'job', subcategory: 'health'
  },
  {
    id: 73, name: 'ESIC Medical Officer & Specialist Posts',
    description: 'Recruitment of medical officers, specialists, and super-specialists for ESIC hospitals.',
    source: 'Employees State Insurance Corporation', url: 'https://www.esic.gov.in',
    eligibility: 'MBBS/MD/DNB in relevant specialty, valid registration with MCI',
    salaryOrGrants: 'Level 10-12 (₹57,700-1,82,400) per month', deadline: '15 October 2026',
    category: 'job', subcategory: 'health'
  },
  {
    id: 74, name: 'NHSRB Community Health Officer (CHO) Recruitment',
    description: 'Recruitment of community health officers for Ayushman Bharat Health and Wellness Centres.',
    source: 'National Health Systems Resource Centre', url: 'https://www.nhsrcindia.org',
    eligibility: 'B.Sc. Nursing / BAMS / BUMS with community health certification',
    salaryOrGrants: '₹25,000-35,000 per month + performance incentives', deadline: '31 December 2026',
    category: 'job', subcategory: 'health'
  },
  {
    id: 75, name: 'PGIMER Chandigarh Faculty Recruitment',
    description: 'Recruitment of professors, associate professors, and assistant professors at PGIMER.',
    source: 'PGIMER Chandigarh', url: 'https://www.pgimer.edu.in',
    eligibility: 'MD/PhD in relevant specialty, teaching experience, research publications',
    salaryOrGrants: 'Level 10-14 (₹57,700-2,09,200) per month + NPA', deadline: 'Rolling basis',
    category: 'job', subcategory: 'health'
  },
  {
    id: 76, name: 'NIMHANS Clinical Psychology & Psychiatry Posts',
    description: 'Recruitment of clinical psychologists, psychiatrists, and mental health professionals at NIMHANS.',
    source: 'NIMHANS Bangalore', url: 'https://www.nimhans.ac.in',
    eligibility: 'M.Phil/PhD in Clinical Psychology or MD Psychiatry as per post',
    salaryOrGrants: 'Level 10-12 (₹57,700-1,82,400) per month', deadline: '30 November 2026',
    category: 'job', subcategory: 'health'
  },
  {
    id: 77, name: 'JIPMER Faculty & Junior Resident Posts',
    description: 'Recruitment of faculty and junior residents at Jawaharlal Institute of Postgraduate Medical Education.',
    source: 'JIPMER Puducherry', url: 'https://www.jipmer.edu.in',
    eligibility: 'MBBS/MD/MS for residents, MD/PhD with experience for faculty',
    salaryOrGrants: 'Level 10-12 (₹57,700-1,82,400) + NPA for faculty',
    deadline: 'Rolling basis',
    category: 'job', subcategory: 'health'
  },
  {
    id: 78, name: 'DRDO Health Research Recruitment (DHR)',
    description: 'Research scientist positions in defence biomedical research establishments.',
    source: 'DRDO / Defence Research', url: 'https://www.drdo.gov.in',
    eligibility: 'MBBS/BDS with PhD/MD in relevant biomedical areas',
    salaryOrGrants: 'Level 10-12 (₹57,700-1,82,400) per month', deadline: '30 June 2026',
    category: 'job', subcategory: 'health'
  },
  {
    id: 79, name: 'Railway Health Services Recruitment',
    description: 'Recruitment of chief medical officers, medical officers, and health staff for Indian Railways.',
    source: 'Indian Railways / Railway Recruitment Board', url: 'https://www.rrb.gov.in',
    eligibility: 'MBBS/DNB/MD as per post requirements, MCI registration',
    salaryOrGrants: 'Level 10-11 (₹56,100-1,77,500) per month', deadline: 'Various dates',
    category: 'job', subcategory: 'health'
  },
  {
    id: 80, name: 'NHM State Health Department Vacancies',
    description: 'State-wise recruitment of medical officers, staff nurses, and health program managers under NHM.',
    source: 'State Health Departments / NHM', url: 'https://www.nhm.nic.in',
    eligibility: 'MBBS/B.Sc Nursing/MPH as per post, state-specific requirements',
    salaryOrGrants: '₹35,000-1,00,000 per month depending on post', deadline: 'Various dates per state',
    category: 'job', subcategory: 'health'
  },

  // ==================== JOBS - AGRICULTURE (10) ====================
  {
    id: 81, name: 'ICAR Scientist Recruitment (ARS)',
    description: 'Agricultural Research Service recruitment for scientists in ICAR institutes across India.',
    source: 'ICAR / ASRB', url: 'https://www.asrb.org.in',
    eligibility: 'Master\'s degree in agriculture/allied sciences with NET qualification',
    salaryOrGrants: 'Level 10 (₹57,700-1,82,400) per month + academic allowances',
    deadline: '31 July 2026',
    category: 'job', subcategory: 'agriculture'
  },
  {
    id: 82, name: 'Agricultural Marketing Officer (State Level)',
    description: 'Recruitment of agricultural marketing officers for state agricultural marketing boards.',
    source: 'State Agricultural Marketing Boards', url: 'https://www.agmarknet.gov.in',
    eligibility: 'Bachelor\'s degree in Agriculture or allied fields',
    salaryOrGrants: 'Level 6-8 (₹35,400-1,42,400) per month', deadline: 'Various per state',
    category: 'job', subcategory: 'agriculture'
  },
  {
    id: 83, name: 'Agriculture Officer (State Agriculture Departments)',
    description: 'Recruitment of agriculture officers and assistant directors across state agriculture departments.',
    source: 'State Public Service Commissions', url: 'https://www.psc.gov.in',
    eligibility: 'B.Sc. Agriculture / M.Sc. Agriculture from recognized university',
    salaryOrGrants: 'Level 8-10 (₹47,600-1,82,400) per month', deadline: 'Various dates',
    category: 'job', subcategory: 'agriculture'
  },
  {
    id: 84, name: 'NABARD Grade A (Assistant Manager) Recruitment',
    description: 'Recruitment of assistant managers in rural development, agriculture, and allied disciplines.',
    source: 'NABARD', url: 'https://www.nabard.org',
    eligibility: 'Graduation/PG in agriculture/engineering/rural development with minimum 60%',
    salaryOrGrants: '₹45,000-65,000 per month + allowances', deadline: '30 September 2026',
    category: 'job', subcategory: 'agriculture'
  },
  {
    id: 85, name: 'Seed Certification Officer',
    description: 'Recruitment of seed certification officers under state seed certification agencies.',
    source: 'State Seed Certification Agencies', url: 'https://www.seednet.gov.in',
    eligibility: 'M.Sc. Agriculture (Seed Science/Plant Breeding) or equivalent',
    salaryOrGrants: 'Level 7-9 (₹44,900-1,42,400) per month', deadline: '31 October 2026',
    category: 'job', subcategory: 'agriculture'
  },
  {
    id: 86, name: 'Plant Protection Officer',
    description: 'Recruitment of plant protection officers for pest management and plant quarantine services.',
    source: 'Directorate of Plant Protection, Ministry of Agriculture', url: 'https://www.ppqs.gov.in',
    eligibility: 'M.Sc. Agriculture (Entomology/Plant Pathology) with relevant experience',
    salaryOrGrants: 'Level 8 (₹47,600-1,51,100) per month', deadline: '31 December 2026',
    category: 'job', subcategory: 'agriculture'
  },
  {
    id: 87, name: 'Soil Conservation Officer',
    description: 'Recruitment for soil conservation and watershed management positions.',
    source: 'State Soil Conservation Departments', url: 'https://www.dac.gov.in',
    eligibility: 'B.E./B.Tech in Agricultural Engineering / M.Sc. Soil Science',
    salaryOrGrants: 'Level 8 (₹47,600-1,51,100) per month', deadline: 'Various per state',
    category: 'job', subcategory: 'agriculture'
  },
  {
    id: 88, name: 'Horticulture Officer (State Level)',
    description: 'Recruitment of horticulture officers for state horticulture development programs.',
    source: 'State Horticulture Departments / MIDH', url: 'https://www.midh.gov.in',
    eligibility: 'B.Sc./M.Sc. in Horticulture from recognized university',
    salaryOrGrants: 'Level 7-8 (₹44,900-1,42,400) per month', deadline: '30 November 2026',
    category: 'job', subcategory: 'agriculture'
  },
  {
    id: 89, name: 'Food Safety Officer (FSSAI)',
    description: 'Recruitment of food safety officers for enforcement of food safety standards across states.',
    source: 'FSSAI / State Food Safety Departments', url: 'https://www.fssai.gov.in',
    eligibility: 'B.Sc. in Food Technology/Dairy/Chemistry/Biology or equivalent',
    salaryOrGrants: 'Level 7 (₹44,900-1,42,400) per month', deadline: '31 August 2026',
    category: 'job', subcategory: 'agriculture'
  },
  {
    id: 90, name: 'Agricultural Field Officer (Banking/NABARD)',
    description: 'Recruitment of agricultural field officers for rural banks and financial institutions.',
    source: 'IBPS / Public Sector Banks', url: 'https://www.ibps.in',
    eligibility: 'Bachelor\'s degree in Agriculture or allied disciplines',
    salaryOrGrants: '₹35,000-60,000 per month + allowances', deadline: '31 July 2026',
    category: 'job', subcategory: 'agriculture'
  },

  // ==================== JOBS - OTHERS/MISC (15) ====================
  {
    id: 91, name: 'UPSC Civil Services Examination',
    description: 'National level examination for recruitment to IAS, IPS, IFS, and other Group A services.',
    source: 'Union Public Service Commission', url: 'https://www.upsc.gov.in',
    eligibility: 'Bachelor\'s degree in any discipline, 21-32 years age limit',
    salaryOrGrants: 'Level 10 (₹56,100-1,32,000) + allowances for IAS officers',
    deadline: '15 August 2026 (Prelims application)',
    category: 'job', subcategory: 'others'
  },
  {
    id: 92, name: 'SSC Combined Graduate Level (CGL) Exam',
    description: 'Recruitment of graduates for Group B and C posts in various government departments.',
    source: 'Staff Selection Commission', url: 'https://www.ssc.nic.in',
    eligibility: 'Bachelor\'s degree in any discipline, 20-30 years age limit',
    salaryOrGrants: 'Level 6-8 (₹35,400-1,42,400) per month', deadline: '31 October 2026',
    category: 'job', subcategory: 'others'
  },
  {
    id: 93, name: 'IBPS PO (Probationary Officer)',
    description: 'Recruitment of probationary officers in public sector banks across India.',
    source: 'IBPS', url: 'https://www.ibps.in',
    eligibility: 'Graduate in any discipline, 20-30 years age limit, fluency in English and local language',
    salaryOrGrants: '₹52,000-62,000 per month + allowances', deadline: '30 September 2026',
    category: 'job', subcategory: 'others'
  },
  {
    id: 94, name: 'SBI PO Recruitment',
    description: 'Recruitment of probationary officers for State Bank of India across all branches.',
    source: 'State Bank of India', url: 'https://www.sbi.co.in/careers',
    eligibility: 'Graduate in any discipline, 21-30 years age limit',
    salaryOrGrants: '₹55,000-65,000 per month + allowances & perks', deadline: '31 August 2026',
    category: 'job', subcategory: 'others'
  },
  {
    id: 95, name: 'RBI Grade B Officer',
    description: 'Recruitment of grade B officers for Reserve Bank of India in various streams.',
    source: 'Reserve Bank of India', url: 'https://www.rbi.org.in',
    eligibility: 'Graduate/PG with minimum 60% marks, 21-30 years age limit',
    salaryOrGrants: '₹67,000-75,000 per month + allowances', deadline: '15 July 2026',
    category: 'job', subcategory: 'others'
  },
  {
    id: 96, name: 'Indian Railways Group D Recruitment',
    description: 'Level 1 recruitment for various technical and non-technical posts across Indian Railways.',
    source: 'Railway Recruitment Boards', url: 'https://www.rrb.gov.in',
    eligibility: 'Class 10th pass, 18-33 years age limit',
    salaryOrGrants: 'Level 1 (₹18,000-56,900) per month', deadline: 'Various dates',
    category: 'job', subcategory: 'others'
  },
  {
    id: 97, name: 'Indian Railways NTPC (Graduate) Recruitment',
    description: 'Recruitment of graduates for non-technical popular categories in Indian Railways.',
    source: 'Railway Recruitment Boards', url: 'https://www.rrb.gov.in',
    eligibility: 'Bachelor\'s degree in any discipline, 18-30 years age limit',
    salaryOrGrants: 'Level 6-7 (₹35,400-1,12,400) per month', deadline: '31 August 2026',
    category: 'job', subcategory: 'others'
  },
  {
    id: 98, name: 'Defence Forces Recruitment (Army/Navy/Air Force)',
    description: 'Recruitment of officers and soldiers in Indian Armed Forces through various entries.',
    source: 'Ministry of Defence', url: 'https://www.joinindianarmy.nic.in',
    eligibility: 'Class 12/Graduate as per entry level, 17-25 years age limit',
    salaryOrGrants: 'Level 3-10 (₹21,700-1,82,400) + military service pay & allowances',
    deadline: 'Various dates per entry',
    category: 'job', subcategory: 'others'
  },
  {
    id: 99, name: 'State Public Service Commission (PSC) Examinations',
    description: 'State-level civil services examination for Group A and B posts in state government.',
    source: 'Various State PSCs', url: 'https://www.psc.gov.in',
    eligibility: 'Bachelor\'s degree from recognized university, age 21-35 per state rules',
    salaryOrGrants: 'Level 8-10 (₹47,600-1,82,400) per month', deadline: 'Various per state',
    category: 'job', subcategory: 'others'
  },
  {
    id: 100, name: 'Indian Postal Circle Recruitment',
    description: 'Recruitment of postmen, mail guards, and sorting assistants in Indian Postal Department.',
    source: 'India Post, Ministry of Communications', url: 'https://www.indiapost.gov.in',
    eligibility: 'Class 10/12/Graduate as per post, 18-27 years age limit',
    salaryOrGrants: 'Level 1-3 (₹18,000-69,100) per month', deadline: '15 September 2026',
    category: 'job', subcategory: 'others'
  },
  {
    id: 101, name: 'Income Tax Inspector & Officer Recruitment',
    description: 'Recruitment of income tax inspectors and officers under CBDT through SSC/UPSC.',
    source: 'Central Board of Direct Taxes', url: 'https://www.incometax.gov.in',
    eligibility: 'Bachelor\'s degree in any discipline, 18-30 years age limit',
    salaryOrGrants: 'Level 8-10 (₹47,600-1,82,400) per month', deadline: '30 November 2026',
    category: 'job', subcategory: 'others'
  },
  {
    id: 102, name: 'State Police Recruitment (Constable & SI)',
    description: 'Recruitment of police constables and sub-inspectors across various state police forces.',
    source: 'State Police Departments', url: 'https://www.police.gov.in',
    eligibility: 'Class 12/Graduate, age 18-25 for constable, 21-28 for SI',
    salaryOrGrants: 'Level 3-6 (₹21,700-81,100) per month', deadline: 'Various per state',
    category: 'job', subcategory: 'others'
  },
  {
    id: 103, name: 'Public Sector Undertaking (PSU) Management Trainee',
    description: 'Recruitment of management trainees across various central PSUs like GAIL, ONGC, NTPC, SAIL.',
    source: 'Various PSUs', url: 'https://www.psu.gov.in',
    eligibility: 'Engineering/MBA graduates with 60%+ marks, 21-30 years age limit',
    salaryOrGrants: '₹50,000-80,000 per month + PSU perks', deadline: 'Various per PSU',
    category: 'job', subcategory: 'others'
  },
  {
    id: 104, name: 'Indian Statistical Institute (ISI) Recruitment',
    description: 'Recruitment of faculty and research positions in statistics, mathematics, and data science.',
    source: 'ISI Kolkata', url: 'https://www.isical.ac.in',
    eligibility: 'PhD/MTech in Statistics/Mathematics/CS from recognized institute',
    salaryOrGrants: 'Level 10-14 (₹57,700-2,09,200) per month', deadline: '30 September 2026',
    category: 'job', subcategory: 'others'
  },
  {
    id: 105, name: 'Election Commission of India Recruitment',
    description: 'Recruitment of officers and staff for Election Commission of India at various levels.',
    source: 'Election Commission of India', url: 'https://www.eci.gov.in',
    eligibility: 'Graduate/PG in any discipline, age varies by post',
    salaryOrGrants: 'Level 6-10 (₹35,400-1,82,400) per month', deadline: 'Various dates',
    category: 'job', subcategory: 'others'
  },
  {
    id: 106, name: 'Mining Engineering Recruitment (Coal India/SCCL)',
    description: 'Recruitment of mining engineers and management trainees in coal mining PSUs.',
    source: 'Coal India Limited / SCCL', url: 'https://www.coalindia.in',
    eligibility: 'B.E./B.Tech in Mining Engineering, valid DGMS certificate',
    salaryOrGrants: 'Level 10 (₹57,700-1,82,400) per month + mining allowances',
    deadline: '31 October 2026',
    category: 'job', subcategory: 'others'
  },
  {
    id: 107, name: 'National Human Rights Commission (NHRC) Recruitment',
    description: 'Recruitment of investigation officers, law officers, and administrative staff at NHRC.',
    source: 'NHRC', url: 'https://www.nhrc.nic.in',
    eligibility: 'LLB/LLM/PG in Social Sciences as per post requirements',
    salaryOrGrants: 'Level 7-10 (₹44,900-1,82,400) per month', deadline: '31 December 2026',
    category: 'job', subcategory: 'others'
  },
  {
    id: 108, name: 'Forest Service Recruitment (IFoS & State Forest)',
    description: 'Recruitment of Indian Forest Service officers through UPSC and state forest officers.',
    source: 'Ministry of Environment, Forest & Climate Change', url: 'https://www.forests.gov.in',
    eligibility: 'Bachelor\'s degree in Science/Engineering, 21-32 years for UPSC IFoS',
    salaryOrGrants: 'Level 10 (₹56,100-1,32,000) + forest allowance', deadline: '15 August 2026',
    category: 'job', subcategory: 'others'
  },
  {
    id: 109, name: 'Atomic Energy & Space Research Positions',
    description: 'Recruitment of scientists and engineers for DAE, ISRO, and BARC research establishments.',
    source: 'Department of Atomic Energy / ISRO / BARC', url: 'https://www.isro.gov.in',
    eligibility: 'B.E./B.Tech/M.Sc. with GATE score in relevant discipline',
    salaryOrGrants: 'Level 10-12 (₹57,700-1,82,400) per month + research allowances',
    deadline: '31 July 2026',
    category: 'job', subcategory: 'others'
  },
  {
    id: 110, name: 'State Secretariat & Public Service Posts',
    description: 'Recruitment of section officers, assistants, and clerks in state government secretariats.',
    source: 'State Govt. / SSC / State PSCs', url: 'https://www.psc.gov.in',
    eligibility: 'Graduate in any discipline with computer proficiency, 18-35 years',
    salaryOrGrants: 'Level 4-8 (₹25,500-1,42,400) per month', deadline: 'Various per state',
    category: 'job', subcategory: 'others'
  },
];
