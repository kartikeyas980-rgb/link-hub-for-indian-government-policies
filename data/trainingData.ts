export interface TrainingExample {
  text: string;
  category: 'scheme' | 'job';
  subcategory: 'education' | 'health' | 'agriculture' | 'others';
}

export interface TestResult {
  accuracy: number;
  categoryAccuracy: number;
  subcategoryAccuracy: number;
  confusionMatrix: Record<string, Record<string, number>>;
  totalTested: number;
  correct: number;
}

export interface TrainingStats {
  totalTrainingDocs: number;
  vocabularySize: number;
  categoryDistribution: Record<string, number>;
  subcategoryDistribution: Record<string, number>;
}

export const trainingData: TrainingExample[] = [
  // === SCHEMES - EDUCATION ===
  { text: 'scholarship for meritorious students economically weaker sections higher education central sector scheme', category: 'scheme', subcategory: 'education' },
  { text: 'educational loans scholarships single window portal students higher education institutions finance', category: 'scheme', subcategory: 'education' },
  { text: 'merit cum means scholarship college university students financial constraints continue education', category: 'scheme', subcategory: 'education' },
  { text: 'scholarship girl students technical education AICTE approved institutions women empowerment', category: 'scheme', subcategory: 'education' },
  { text: 'scholarship differently abled students technical education AICTE approved programs disability support', category: 'scheme', subcategory: 'education' },
  { text: 'scholarship single girl child postgraduate studies recognized institution', category: 'scheme', subcategory: 'education' },
  { text: 'scholarship north eastern states students higher education across India', category: 'scheme', subcategory: 'education' },
  { text: 'scholarship meritorious girls minority communities Class IX to XII', category: 'scheme', subcategory: 'education' },
  { text: 'merit scholarship economically weaker sections Class VIII arrest dropout', category: 'scheme', subcategory: 'education' },
  { text: 'fellowship PhD research IITs IIMs IISc central universities prime minister research', category: 'scheme', subcategory: 'education' },
  { text: 'merit scholarship students Class I to professional courses foundation', category: 'scheme', subcategory: 'education' },
  { text: 'scholarship overseas higher education SC OBC ST EBC categories', category: 'scheme', subcategory: 'education' },
  { text: 'fellowship higher education ST students MPhil PhD sciences humanities social sciences tribal', category: 'scheme', subcategory: 'education' },
  { text: 'merit scholarship state domicile students pursuing higher education state', category: 'scheme', subcategory: 'education' },

  // === SCHEMES - HEALTH ===
  { text: 'health insurance cashless hospitalization coverage secondary tertiary care BPL families Ayushman Bharat', category: 'scheme', subcategory: 'health' },
  { text: 'comprehensive primary healthcare rural urban underserved populations national health mission', category: 'scheme', subcategory: 'health' },
  { text: 'health infrastructure diagnostics critical care strengthen hospitals PM Ayushman Bharat', category: 'scheme', subcategory: 'health' },
  { text: 'maternal health cash assistance pregnant women institutional delivery Janani Suraksha', category: 'scheme', subcategory: 'health' },
  { text: 'child health screening early detection diseases defects deficiencies birth to 18 years', category: 'scheme', subcategory: 'health' },
  { text: 'mental health services primary healthcare district level counseling treatment', category: 'scheme', subcategory: 'health' },
  { text: 'setting up AIIMS like institutions upgrading medical colleges across India', category: 'scheme', subcategory: 'health' },
  { text: 'HIV AIDS prevention treatment control free testing counseling ART', category: 'scheme', subcategory: 'health' },
  { text: 'tuberculosis elimination free diagnosis treatment nutritional support', category: 'scheme', subcategory: 'health' },
  { text: 'free maternal neonatal healthcare public health facilities pregnant women infants', category: 'scheme', subcategory: 'health' },
  { text: 'free dialysis poor patients chronic kidney disease BPL', category: 'scheme', subcategory: 'health' },
  { text: 'adolescent health nutrition sexual health mental health ages 10 to 19', category: 'scheme', subcategory: 'health' },
  { text: 'non communicable diseases screening management cancer diabetes CVD stroke primary level', category: 'scheme', subcategory: 'health' },
  { text: 'immunization unvaccinated children pregnant women vaccine preventable diseases', category: 'scheme', subcategory: 'health' },
  { text: 'organ transplantation financial assistance BPL patients government hospitals', category: 'scheme', subcategory: 'health' },

  // === SCHEMES - AGRICULTURE ===
  { text: 'direct income support landholding farmers financial assistance three equal installments PM Kisan', category: 'scheme', subcategory: 'agriculture' },
  { text: 'crop insurance financial coverage crop loss natural calamities premium kharif rabi', category: 'scheme', subcategory: 'agriculture' },
  { text: 'irrigation efficiency water conservation micro irrigation systems water stressed districts', category: 'scheme', subcategory: 'agriculture' },
  { text: 'soil health cards nutrient management recommendations free soil testing fertilizer', category: 'scheme', subcategory: 'agriculture' },
  { text: 'online trading platform agricultural commodities connecting APMC mandis farmers traders', category: 'scheme', subcategory: 'agriculture' },
  { text: 'horticulture development fruits vegetables flowers subsidy projects integrated mission', category: 'scheme', subcategory: 'agriculture' },
  { text: 'sustainable agriculture climate resilient farming practices water saving technologies', category: 'scheme', subcategory: 'agriculture' },
  { text: 'organic farming cluster approach certification Paramparagat Krishi', category: 'scheme', subcategory: 'agriculture' },
  { text: 'agricultural marketing infrastructure scientific storage farm produce capital subsidy', category: 'scheme', subcategory: 'agriculture' },
  { text: 'short term credit farmers subsidized interest rates Kisan Credit Card', category: 'scheme', subcategory: 'agriculture' },
  { text: 'pension scheme small marginal farmers monthly pension after age 60', category: 'scheme', subcategory: 'agriculture' },
  { text: 'food grain production increase area expansion productivity enhancement', category: 'scheme', subcategory: 'agriculture' },
  { text: 'agriculture sector development flexibility states projects', category: 'scheme', subcategory: 'agriculture' },
  { text: 'dairy processing modernization cold chain infrastructure milk unions cooperatives', category: 'scheme', subcategory: 'agriculture' },
  { text: 'fisheries development inland marine fish farmers aquaculture subsidy', category: 'scheme', subcategory: 'agriculture' },

  // === SCHEMES - OTHERS ===
  { text: 'housing pucca houses rural urban economically weaker sections subsidy home construction', category: 'scheme', subcategory: 'others' },
  { text: 'free LPG connections below poverty line households cooking gas cylinder', category: 'scheme', subcategory: 'others' },
  { text: 'electrification unelectrified households rural urban free electricity connection', category: 'scheme', subcategory: 'others' },
  { text: 'loans micro enterprises small businesses without collateral Mudra', category: 'scheme', subcategory: 'others' },
  { text: 'startup innovation entrepreneurship tax benefits funding registration', category: 'scheme', subcategory: 'others' },
  { text: 'entrepreneurship SC ST women bank loans greenfield enterprises', category: 'scheme', subcategory: 'others' },
  { text: 'digital empowerment knowledge economy digital services infrastructure', category: 'scheme', subcategory: 'others' },
  { text: 'skill development vocational training youth certification stipend', category: 'scheme', subcategory: 'others' },
  { text: 'financial inclusion bank accounts insurance pension households Jan Dhan', category: 'scheme', subcategory: 'others' },
  { text: 'pension unorganized sector workers guaranteed pension after age 60 Atal', category: 'scheme', subcategory: 'others' },
  { text: 'savings scheme girl child education marriage expenses tax benefits Sukanya', category: 'scheme', subcategory: 'others' },
  { text: 'pension elderly widows disabled persons BPL social assistance', category: 'scheme', subcategory: 'others' },
  { text: 'free food grains poor households priority under food security act', category: 'scheme', subcategory: 'others' },
  { text: 'skill training Industry 4.0 emerging technologies placement assistance', category: 'scheme', subcategory: 'others' },
  { text: 'job seekers employers career guidance online portal matching', category: 'scheme', subcategory: 'others' },

  // === JOBS - EDUCATION ===
  { text: 'teaching recruitment PGT TGT staff Jawahar Navodaya Vidyalayas graduate BEd CTET', category: 'job', subcategory: 'education' },
  { text: 'teacher recruitment principals vice principals PGT TGT PRT Kendriya Vidyalayas', category: 'job', subcategory: 'education' },
  { text: 'junior research fellowship assistant professorship universities UGC NET national eligibility', category: 'job', subcategory: 'education' },
  { text: 'assistant professor academic positions NCERT PhD NET SLET qualified', category: 'job', subcategory: 'education' },
  { text: 'faculty recruitment assistant professors IIT engineering disciplines PhD research', category: 'job', subcategory: 'education' },
  { text: 'faculty recruitment professors associate professors assistant professors NIT', category: 'job', subcategory: 'education' },
  { text: 'faculty recruitment teaching positions central universities PhD NET', category: 'job', subcategory: 'education' },
  { text: 'central teacher eligibility test CTET teach central government schools CBSE', category: 'job', subcategory: 'education' },
  { text: 'teacher recruitment Delhi government schools assistant teachers TGT PGT DSSSB', category: 'job', subcategory: 'education' },
  { text: 'faculty development programme short term positions training fellowships AICTE institutions', category: 'job', subcategory: 'education' },

  // === JOBS - HEALTH ===
  { text: 'nursing officer recruitment AIIMS institutions BSc nursing registered', category: 'job', subcategory: 'health' },
  { text: 'scientist recruitment biomedical research ICMR institutes MD PhD medical health sciences', category: 'job', subcategory: 'health' },
  { text: 'medical officer specialist ESIC hospitals MBBS MD DNB MCI registration', category: 'job', subcategory: 'health' },
  { text: 'community health officer Ayushman Bharat health wellness centres BSc nursing', category: 'job', subcategory: 'health' },
  { text: 'faculty recruitment PGIMER professors associate assistant professors MD PhD', category: 'job', subcategory: 'health' },
  { text: 'clinical psychologists psychiatrists mental health professionals NIMHANS MPhil PhD', category: 'job', subcategory: 'health' },
  { text: 'faculty junior residents JIPMER medical education MBBS MD MS', category: 'job', subcategory: 'health' },
  { text: 'research scientist defence biomedical research DRDO MBBS PhD', category: 'job', subcategory: 'health' },
  { text: 'medical officers health staff Indian Railways chief medical officer MBBS', category: 'job', subcategory: 'health' },
  { text: 'medical officers staff nurses health program managers NHM state health departments', category: 'job', subcategory: 'health' },

  // === JOBS - AGRICULTURE ===
  { text: 'agricultural research service scientist ICAR institutes masters agriculture NET', category: 'job', subcategory: 'agriculture' },
  { text: 'agricultural marketing officer state marketing boards bachelors agriculture', category: 'job', subcategory: 'agriculture' },
  { text: 'agriculture officer assistant directors state agriculture departments BSc agriculture', category: 'job', subcategory: 'agriculture' },
  { text: 'assistant manager rural development agriculture allied NABARD grade A', category: 'job', subcategory: 'agriculture' },
  { text: 'seed certification officer state agencies seed science plant breeding MSc agriculture', category: 'job', subcategory: 'agriculture' },
  { text: 'plant protection officer pest management plant quarantine entomology pathology', category: 'job', subcategory: 'agriculture' },
  { text: 'soil conservation officer watershed management agricultural engineering soil science', category: 'job', subcategory: 'agriculture' },
  { text: 'horticulture officer state horticulture development programs BSc MSc horticulture', category: 'job', subcategory: 'agriculture' },
  { text: 'food safety officer FSSAI enforcement food safety standards food technology', category: 'job', subcategory: 'agriculture' },
  { text: 'agricultural field officer rural banks financial institutions agriculture degree', category: 'job', subcategory: 'agriculture' },

  // === JOBS - OTHERS ===
  { text: 'civil services examination IAS IPS IFS group A services UPSC bachelors degree', category: 'job', subcategory: 'others' },
  { text: 'combined graduate level exam group B C posts government departments SSC CGL', category: 'job', subcategory: 'others' },
  { text: 'probationary officer public sector banks IBPS PO graduate any discipline', category: 'job', subcategory: 'others' },
  { text: 'probationary officer State Bank of India SBI PO graduate', category: 'job', subcategory: 'others' },
  { text: 'grade B officer Reserve Bank of India RBI graduate postgraduate', category: 'job', subcategory: 'others' },
  { text: 'level 1 recruitment technical non technical posts Indian Railways group D', category: 'job', subcategory: 'others' },
  { text: 'graduate non technical popular categories Indian Railways NTPC', category: 'job', subcategory: 'others' },
  { text: 'officers soldiers Indian Armed Forces Army Navy Air Force defence', category: 'job', subcategory: 'others' },
  { text: 'state civil services group A B posts state government state PSC', category: 'job', subcategory: 'others' },
  { text: 'postmen mail guards sorting assistants Indian Postal Department', category: 'job', subcategory: 'others' },
  { text: 'income tax inspector officer CBDT SSC UPSC bachelors degree', category: 'job', subcategory: 'others' },
  { text: 'police constable sub inspector state police forces class 12 graduate', category: 'job', subcategory: 'others' },
  { text: 'management trainee public sector undertakings GAIL ONGC NTPC SAIL engineering MBA', category: 'job', subcategory: 'others' },
  { text: 'faculty research positions statistics mathematics data science ISI', category: 'job', subcategory: 'others' },
  { text: 'officers staff Election Commission of India graduate postgraduate', category: 'job', subcategory: 'others' },
];

export const testingData: TrainingExample[] = [
  // SCHEMES - EDUCATION
  { text: 'central sector scholarship college university students merit cum means top 20% class XII', category: 'scheme', subcategory: 'education' },
  { text: 'AICTE Pragati scholarship girl child technical education tuition fee women', category: 'scheme', subcategory: 'education' },
  { text: 'Saksham scholarship differently abled 40 percent disability technical courses AICTE', category: 'scheme', subcategory: 'education' },
  { text: 'Indira Gandhi scholarship single girl child postgraduate studies UGC', category: 'scheme', subcategory: 'education' },
  { text: 'Ishan Uday scholarship north east students higher education MDoNER', category: 'scheme', subcategory: 'education' },
  { text: 'Begum Hazrat Mahal national scholarship minority community girls class 9 to 12', category: 'scheme', subcategory: 'education' },
  { text: 'NMMS means cum merit scholarship class 8 economically weaker sections', category: 'scheme', subcategory: 'education' },
  { text: 'PM Research Fellowship PhD IIT IISc central university 70000 per month', category: 'scheme', subcategory: 'education' },
  { text: 'overseas scholarship SC OBC ST EBC higher education abroad tuition living', category: 'scheme', subcategory: 'education' },
  { text: 'national fellowship ST students MPhil PhD higher education tribal affairs', category: 'scheme', subcategory: 'education' },

  // SCHEMES - HEALTH
  { text: 'Ayushman Bharat PMJAY health insurance cashless hospitalization 5 lakh per family', category: 'scheme', subcategory: 'health' },
  { text: 'National Health Mission primary healthcare rural areas free services', category: 'scheme', subcategory: 'health' },
  { text: 'Janani Suraksha Yojana cash assistance institutional delivery pregnant BPL', category: 'scheme', subcategory: 'health' },
  { text: 'Rashtriya Bal Swasthya Karyakram child health screening 0 to 18 years defects diseases', category: 'scheme', subcategory: 'health' },
  { text: 'National Mental Health Programme counseling treatment primary healthcare district level', category: 'scheme', subcategory: 'health' },

  // SCHEMES - AGRICULTURE
  { text: 'PM Kisan Samman Nidhi direct income support landholding farmers 6000 per year', category: 'scheme', subcategory: 'agriculture' },
  { text: 'PM Fasal Bima Yojana crop insurance natural calamities kharif rabi premium', category: 'scheme', subcategory: 'agriculture' },
  { text: 'Soil Health Card Scheme free soil testing nutrient recommendations farmers', category: 'scheme', subcategory: 'agriculture' },
  { text: 'eNAM national agriculture market online trading platform APMC mandi', category: 'scheme', subcategory: 'agriculture' },
  { text: 'Paramparagat Krishi Vikas Yojana organic farming cluster certification 50000 per hectare', category: 'scheme', subcategory: 'agriculture' },

  // SCHEMES - OTHERS
  { text: 'PM Awas Yojana housing for all pucca house subsidy urban rural poor', category: 'scheme', subcategory: 'others' },
  { text: 'PM Ujjwala Yojana free LPG connection BPL households cooking gas', category: 'scheme', subcategory: 'others' },
  { text: 'PM Mudra Yojana loans micro enterprises small business without collateral', category: 'scheme', subcategory: 'others' },
  { text: 'Startup India tax holiday fund of funds innovation entrepreneurship', category: 'scheme', subcategory: 'others' },
  { text: 'PM Jan Dhan Yojana bank accounts insurance overdraft financial inclusion', category: 'scheme', subcategory: 'others' },

  // JOBS - EDUCATION
  { text: 'NVS teaching recruitment PGT TGT Navodaya Vidyalayas graduate BEd CTET', category: 'job', subcategory: 'education' },
  { text: 'KVS teacher recruitment Kendriya Vidyalaya Sangathan principal PGT TGT PRT', category: 'job', subcategory: 'education' },
  { text: 'UGC NET JRF December 2025 assistant professor junior research fellowship', category: 'job', subcategory: 'education' },
  { text: 'NCERT assistant professor recruitment PhD NET academic positions Delhi', category: 'job', subcategory: 'education' },
  { text: 'IIT faculty recruitment assistant professor engineering PhD research publications', category: 'job', subcategory: 'education' },

  // JOBS - HEALTH
  { text: 'AIIMS nursing officer recruitment BSc nursing registered nurse', category: 'job', subcategory: 'health' },
  { text: 'ICMR scientist recruitment biomedical research PhD MD medical sciences', category: 'job', subcategory: 'health' },
  { text: 'ESIC medical officer MBBS MD specialist hospitals insurance corporation', category: 'job', subcategory: 'health' },
  { text: 'NHSRC community health officer Ayushman Bharat wellness centre BSc nursing', category: 'job', subcategory: 'health' },
  { text: 'PGIMER Chandigarh faculty recruitment professor associate assistant MD PhD', category: 'job', subcategory: 'health' },

  // JOBS - AGRICULTURE
  { text: 'ICAR ARS scientist recruitment agriculture research service board', category: 'job', subcategory: 'agriculture' },
  { text: 'agriculture officer state PSC BSc agriculture extension services', category: 'job', subcategory: 'agriculture' },
  { text: 'NABARD grade A assistant manager rural development agriculture economics', category: 'job', subcategory: 'agriculture' },
  { text: 'seed certification officer MSc agriculture seed science plant breeding', category: 'job', subcategory: 'agriculture' },
  { text: 'food safety officer FSSAI BSc food technology chemistry biology', category: 'job', subcategory: 'agriculture' },

  // JOBS - OTHERS
  { text: 'UPSC civil services examination IAS IPS IFS prelims mains interview', category: 'job', subcategory: 'others' },
  { text: 'SSC CGL combined graduate level tier 1 2 3 government jobs', category: 'job', subcategory: 'others' },
  { text: 'IBPS PO probationary officer public sector banks 2025 2026', category: 'job', subcategory: 'others' },
  { text: 'SBI PO recruitment probationary officer State Bank of India graduate', category: 'job', subcategory: 'others' },
  { text: 'RBI grade B officer Reserve Bank of India notification', category: 'job', subcategory: 'others' },
  { text: 'railway group D recruitment level 1 Indian Railways class 10', category: 'job', subcategory: 'others' },
  { text: 'Indian Army soldier recruitment general duty technical', category: 'job', subcategory: 'others' },
  { text: 'state PSC civil services Group A B state government posts', category: 'job', subcategory: 'others' },
  { text: 'India post recruitment postman mail guard sorting assistant', category: 'job', subcategory: 'others' },
  { text: 'PSU management trainee GAIL ONGC NTPC SAIL engineer MBA graduate', category: 'job', subcategory: 'others' },
];
