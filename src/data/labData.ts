export type NavSection =
  | 'home'
  | 'research'
  | 'laboratories'
  | 'sustainability'
  | 'academics'
  | 'network'
  | 'contact';

export type ResearchCategory =
  | 'all'
  | 'vlsi'
  | 'biomed'
  | 'photonics'
  | 'sustainability';

export type NetworkCategory =
  | 'all'
  | 'labs'
  | 'ventures'
  | 'begeta-room401'
  | 'leadership';

export interface ResearchProject {
  id: string;
  title: string;
  category: Exclude<ResearchCategory, 'all'>;
  categoryLabel: string;
  leadInvestigator: string;
  year: number;
  nodeSpec: string;
  summary: string;
  metrics: string;
  waveformFrequencyHz: number;
  waveformAmplitude: number;
}

export interface LabFacility {
  id: string;
  name: string;
  classification: string;
  bayCode: string;
  summary: string;
  keyInstruments: string[];
  capacitySpec: string;
}

export interface SustainabilityInitiative {
  id: string;
  index: string;
  title: string;
  impactMetric: string;
  description: string;
  verificationStandard: string;
}

export interface AcademicProgram {
  id: string;
  code: string;
  title: string;
  degreeLevel: string;
  credits: string;
  focusAreas: string[];
  description: string;
}

export interface NetworkEntity {
  id: string;
  name: string;
  domainLabel: string;
  url: string;
  category: Exclude<NetworkCategory, 'all'>;
  categoryLabel: string;
  role: string;
}

export interface GlobalOffice {
  id: string;
  region: string;
  city: string;
  address: string;
}

export interface DirectContactLine {
  id: string;
  regionLabel: string;
  displayNumber: string;
  telHref: string;
}

export const CORPORATE_IDENTITY = {
  parentBrand: 'Art Electronics Labs Inc.',
  tagline: 'The Art of Innovation',
  subTagline: 'The art of electronics technologies and innovation',
  labDivision: 'Laboratory of Microelectronic Technologies',
  missionStatement:
    'The Microelectronics Laboratory is a state-of-the-art facility specializing in advanced fabrication techniques, materials science, and prototyping for microelectronic devices.',
  operationsScope:
    'Company for microelectronics technologies, distribution of laboratory equipment, and research and development centre.',
  jointSignature:
    'The Art of Innovations Electronics Laboratory Inc. & Micro-Electronics USA Inc. & Electronics Lab EU',
};

export const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'home', label: 'HOME' },
  { id: 'research', label: 'RESEARCH' },
  { id: 'laboratories', label: 'LABORATORIES' },
  { id: 'sustainability', label: 'B CORP SUSTAINABILITY' },
  { id: 'academics', label: 'ACADEMICS' },
  { id: 'network', label: 'GLOBAL NETWORK' },
  { id: 'contact', label: 'CONTACT' },
];

export const NETWORK_ENTITIES: NetworkEntity[] = [
  {
    id: 'micro-electronics-us',
    name: 'Micro-Electronics Labs Inc.',
    domainLabel: 'Micro-Electronics.us',
    url: 'https://micro-electronics.us/',
    category: 'labs',
    categoryLabel: 'Microelectronics Lab',
    role: 'U.S. microelectronic fabrication, materials science & device prototyping hub',
  },
  {
    id: 'electronics-lab-eu',
    name: 'Electronics Lab Inc.',
    domainLabel: 'ElectronicsLab.eu',
    url: 'https://electronicslab.eu/',
    category: 'labs',
    categoryLabel: 'Microelectronics Lab',
    role: 'European R&D centre & precision laboratory equipment distribution',
  },
  {
    id: 'electronics-laboratory-com',
    name: 'Electronics Laboratory Inc.',
    domainLabel: 'ElectronicsLaboratory.com',
    url: 'https://electronicslaboratory.com/',
    category: 'labs',
    categoryLabel: 'Microelectronics Lab',
    role: 'Global semiconductor instrumentation, wafer metrology & lab systems',
  },
  {
    id: 'x-lab-us',
    name: 'X-Lab Us',
    domainLabel: 'x-lab.us',
    url: 'https://x-lab.us/',
    category: 'labs',
    categoryLabel: 'X-Lab Network',
    role: 'United States experimental hardware & prototyping laboratory',
  },
  {
    id: 'x-laboratory',
    name: 'X Laboratory',
    domainLabel: 'x-laboratory.com',
    url: 'https://x-laboratory.com/',
    category: 'labs',
    categoryLabel: 'X-Lab Network',
    role: 'Cross-disciplinary applied science & microelectronic systems research',
  },
  {
    id: 'x-platform',
    name: 'X Platform',
    domainLabel: 'x-platform.eu',
    url: 'https://x-platform.eu/',
    category: 'labs',
    categoryLabel: 'X-Lab Network',
    role: 'European digital engineering infrastructure & collaborative R&D platform',
  },
  {
    id: '8-th-inc',
    name: '8-Th Inc.',
    domainLabel: '8-th.com',
    url: 'https://8-th.com/',
    category: 'ventures',
    categoryLabel: 'Ventures & Advisory',
    role: 'Strategic technology ventures & global innovation holding',
  },
  {
    id: 'q-law',
    name: 'Q Law',
    domainLabel: 'q-law.us',
    url: 'https://q-law.us/',
    category: 'ventures',
    categoryLabel: 'Ventures & Advisory',
    role: 'Technology law, semiconductor IP & cross-border regulatory counsel',
  },
  {
    id: 'le-moineau',
    name: 'Le Moineau Inc.',
    domainLabel: 'le-moineau.com',
    url: 'https://le-moineau.com/',
    category: 'ventures',
    categoryLabel: 'Ventures & Advisory',
    role: 'Design-led enterprise initiatives & international brand studio',
  },
  {
    id: 'bih-ski',
    name: 'BIH SKI',
    domainLabel: 'bih.ski',
    url: 'https://www.bih.ski/',
    category: 'ventures',
    categoryLabel: 'Ventures & Advisory',
    role: 'Bosnia & Herzegovina alpine hospitality & regional outdoor network',
  },
  {
    id: 'dejan-com',
    name: 'Dejan Bosnjak — Global',
    domainLabel: 'dejanbosnjak.com',
    url: 'https://dejanbosnjak.com/',
    category: 'leadership',
    categoryLabel: 'Executive Leadership',
    role: 'Founder & Principal — International electronics & venture architecture',
  },
  {
    id: 'dejan-eu',
    name: 'Dejan Bosnjak — Europe',
    domainLabel: 'dejanbosnjak.eu',
    url: 'https://dejanbosnjak.eu/',
    category: 'leadership',
    categoryLabel: 'Executive Leadership',
    role: 'European Union leadership office & cross-border R&D coordination',
  },
  {
    id: 'dejan-us',
    name: 'Dejan Bosnjak — United States',
    domainLabel: 'dejanbosnjak.us',
    url: 'https://dejanbosnjak.us/',
    category: 'leadership',
    categoryLabel: 'Executive Leadership',
    role: 'Washington DC executive portal & U.S. technology operations',
  },
  {
    id: 'dejanb-eu',
    name: 'Dejan B. — EU Portal',
    domainLabel: 'dejanb.eu',
    url: 'https://dejanb.eu/',
    category: 'leadership',
    categoryLabel: 'Executive Leadership',
    role: 'Direct European research & institutional correspondence hub',
  },
  {
    id: 'begeta-world',
    name: 'Begeta World',
    domainLabel: 'begeta.world',
    url: 'https://www.begeta.world/',
    category: 'begeta-room401',
    categoryLabel: 'Begeta & Room 401',
    role: 'Global science, technology & innovation ecosystem portal',
  },
  {
    id: 'begeta-us',
    name: 'Begeta US',
    domainLabel: 'begeta.us',
    url: 'https://www.begeta.us/',
    category: 'begeta-room401',
    categoryLabel: 'Begeta & Room 401',
    role: 'North American operations & research collaboration gateway',
  },
  {
    id: 'begeta-institute',
    name: 'Begeta Institute',
    domainLabel: 'begeta.institute',
    url: 'https://www.begeta.institute/',
    category: 'begeta-room401',
    categoryLabel: 'Begeta & Room 401',
    role: 'Advanced materials science, microelectronics & academic fellows',
  },
  {
    id: 'begeta-center',
    name: 'Begeta Center',
    domainLabel: 'begeta.center',
    url: 'https://www.begeta.center/',
    category: 'begeta-room401',
    categoryLabel: 'Begeta & Room 401',
    role: 'Applied research and development centre & laboratory coordination',
  },
  {
    id: 'begeta-skin',
    name: 'Begeta Skin',
    domainLabel: 'begeta.skin',
    url: 'https://www.begeta.skin/',
    category: 'begeta-room401',
    categoryLabel: 'Begeta & Room 401',
    role: 'Bio-materials, dermatological formulation & sensor R&D',
  },
  {
    id: 'begeta-boutique',
    name: 'Begeta Boutique',
    domainLabel: 'begeta.boutique',
    url: 'https://www.begeta.boutique/',
    category: 'begeta-room401',
    categoryLabel: 'Begeta & Room 401',
    role: 'Curated precision technology & design editions',
  },
  {
    id: 'room401-world',
    name: 'Room 401 World',
    domainLabel: 'room401.world',
    url: 'https://www.room401.world/',
    category: 'begeta-room401',
    categoryLabel: 'Begeta & Room 401',
    role: 'International experimental studio & innovation exchange',
  },
  {
    id: 'room401-us',
    name: 'Room 401 US',
    domainLabel: 'room401.us',
    url: 'https://www.room401.us/',
    category: 'begeta-room401',
    categoryLabel: 'Begeta & Room 401',
    role: 'United States engineering studio & partner showcase',
  },
];

export const GLOBAL_OFFICES: GlobalOffice[] = [
  {
    id: 'sarajevo',
    region: 'Bosnia and Herzegovina',
    city: 'Sarajevo',
    address: 'Marsala Tita 8, 71000 Sarajevo, Sarajevo Canton, Bosnia and Herzegovina',
  },
  {
    id: 'split-croatia',
    region: 'European Union',
    city: 'Croatia',
    address: 'Croatia, Andriceva 2, HR-21000, European Union',
  },
  {
    id: 'berlin-germany',
    region: 'Germany',
    city: 'Berlin',
    address: 'Germany, Voltairestrasse 8, 10179 Berlin',
  },
  {
    id: 'brussels-belgium',
    region: 'Belgium',
    city: 'Bruxelles',
    address: 'Belgium, Place du Trône 100, 1000 Bruxelles',
  },
  {
    id: 'washington-dc',
    region: 'United States',
    city: 'Washington DC',
    address: 'United States, 1818 H Street, NW, Washington DC, 20433',
  },
];

export const DIRECT_PHONE_LINES: DirectContactLine[] = [
  {
    id: 'us-dc',
    regionLabel: 'United States',
    displayNumber: '+1 202 271 0882',
    telHref: 'tel:+12022710882',
  },
  {
    id: 'hr-eu',
    regionLabel: 'Croatia / EU',
    displayNumber: '+385 99 839 34 73',
    telHref: 'tel:+385998393473',
  },
  {
    id: 'ba-1',
    regionLabel: 'Bosnia & Herzegovina (Primary)',
    displayNumber: '+387 60 308 00 00',
    telHref: 'tel:+387603080000',
  },
  {
    id: 'ba-2',
    regionLabel: 'Bosnia & Herzegovina (Lab Desk)',
    displayNumber: '+387 62 868 847',
    telHref: 'tel:+38762868847',
  },
  {
    id: 'ba-3',
    regionLabel: 'Bosnia & Herzegovina (Operations)',
    displayNumber: '+387 61 230 252',
    telHref: 'tel:+38761230252',
  },
];

export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    id: 'neuromorphic-22nm',
    title: 'Sub-Threshold Neuromorphic Spike Co-Processor',
    category: 'vlsi',
    categoryLabel: 'VLSI & Neuromorphic',
    leadInvestigator: 'Dr. Elena Vance, Ph.D.',
    year: 2026,
    nodeSpec: '22 nm FD-SOI CMOS',
    summary:
      'Event-driven mixed-signal inference fabric operating in deep sub-threshold bias for continuous acoustic and physiological edge classification without external DRAM.',
    metrics: '41.2 TOPS/W measured energy efficiency · 0.38 V supply rail',
    waveformFrequencyHz: 2.4,
    waveformAmplitude: 0.78,
  },
  {
    id: 'neural-cuff-asic',
    title: 'Biocompatible Chronic Neural Recording Front-End',
    category: 'biomed',
    categoryLabel: 'Biomedical Micro-Systems',
    leadInvestigator: 'Dr. Marcus Chen, Ph.D.',
    year: 2026,
    nodeSpec: '65 nm Low-Leakage CMOS',
    summary:
      '64-channel chopper-stabilized instrumentation amplifier array encapsulated in atomic-layer-deposited alumina for long-term peripheral nerve interfacing.',
    metrics: '1.82 µVrms input-referred noise · 4.2 µW per channel',
    waveformFrequencyHz: 4.1,
    waveformAmplitude: 0.62,
  },
  {
    id: 'silicon-photonics-bus',
    title: 'Monolithic Mach-Zehnder Electro-Optic Transceiver',
    category: 'photonics',
    categoryLabel: 'RF & Silicon Photonics',
    leadInvestigator: 'Dr. Priya Nair, Ph.D.',
    year: 2025,
    nodeSpec: '45 nm Silicon Photonics',
    summary:
      'Co-packaged optical modulator and Ge-on-Si photodetector matrix delivering bidirectional chip-to-chip signaling across standard multi-project wafer shuttles.',
    metrics: '112 Gbps/lane PAM-4 · 0.85 pJ/bit energy per bit',
    waveformFrequencyHz: 5.5,
    waveformAmplitude: 0.9,
  },
  {
    id: 'lead-free-interposer',
    title: 'Transient Biodegradable Substrate & Lead-Free Interposer',
    category: 'sustainability',
    categoryLabel: 'Green Microelectronics',
    leadInvestigator: 'Dr. Henrik Lindqvist, Ph.D.',
    year: 2026,
    nodeSpec: 'Cellulose-Silica Hybrid',
    summary:
      'Recyclable high-density redistribution layer replacing brominated FR-4 epoxies with water-dissolvable enzymatic delamination for circular sensor recovery.',
    metrics: '94% precious metal recovery · Zero PFAS chemistry',
    waveformFrequencyHz: 1.6,
    waveformAmplitude: 0.54,
  },
  {
    id: 'mmwave-radar-mems',
    title: '77 GHz Steerable MEMS Phased-Array Front-End',
    category: 'photonics',
    categoryLabel: 'RF & Silicon Photonics',
    leadInvestigator: 'Dr. David Okafor, Ph.D.',
    year: 2025,
    nodeSpec: 'BiCMOS SiGe 130 nm',
    summary:
      'Micro-machined waveguide phase shifters integrated directly above SiGe power amplifiers for ultra-low-loss non-contact cardiopulmonary monitoring.',
    metrics: '±48° electronic beam steering · 1.4 dB insertion loss',
    waveformFrequencyHz: 3.3,
    waveformAmplitude: 0.84,
  },
  {
    id: 'microfluidic-impedance',
    title: 'CMOS Dielectrophoretic Cellular Cytometer',
    category: 'biomed',
    categoryLabel: 'Biomedical Micro-Systems',
    leadInvestigator: 'Dr. Sofia Alvarez, Ph.D.',
    year: 2026,
    nodeSpec: '180 nm HV-CMOS + PDMS',
    summary:
      'On-chip capacitive microelectrode array bonded to soft microfluidic channels for label-free single-cell impedance spectroscopy at point of care.',
    metrics: '12,000 cells/sec throughput · 14-bit impedance resolution',
    waveformFrequencyHz: 2.9,
    waveformAmplitude: 0.71,
  },
];

export const LAB_FACILITIES: LabFacility[] = [
  {
    id: 'cleanroom-bay',
    name: 'Class 100 Nanofabrication Cleanroom',
    classification: 'ISO Class 5 · 4,800 sq ft',
    bayCode: 'BAY-01',
    summary:
      'Full 150 mm and 200 mm wafer lithography, deep reactive-ion etching, and atomic layer deposition suite supporting academic and partner tape-outs.',
    keyInstruments: [
      '100 keV Electron-Beam Lithography Writer',
      'Bosch Deep Reactive-Ion Etcher (DRIE)',
      'Thermal & Plasma-Enhanced ALD Reactor',
    ],
    capacitySpec: '0.18 µm optical / 12 nm e-beam feature pitch',
  },
  {
    id: 'mixed-signal-rf',
    name: 'Mixed-Signal & mmWave Probe Characterization Lab',
    classification: 'EMI-Shielded · 110 GHz',
    bayCode: 'BAY-02',
    summary:
      'Cryogenic and room-temperature semi-automated wafer probing stations for noise figure, phase noise, and high-speed PAM-4 eye diagram verification.',
    keyInstruments: [
      '110 GHz Vector Network Analyzer',
      '4-Channel 256 GSa/s Real-Time Oscilloscope',
      'Semi-Automated 200 mm Thermal Wafer Prober',
    ],
    capacitySpec: '4 K to 425 K thermal chuck sweep range',
  },
  {
    id: 'bio-packaging',
    name: 'Biomedical Packaging & Microfluidics Suite',
    classification: 'BSL-2 Compatible · ISO Class 6',
    bayCode: 'BAY-03',
    summary:
      'Hermetic wafer-level biocompatible encapsulation, precision wire bonding, and soft-lithography microfluidic integration for implantable microsystems.',
    keyInstruments: [
      'Au/Al Ultrasonic Wedge & Ball Wire Bonder',
      'Parylene-C Vapor Deposition Chamber',
      'Confocal Laser Scanning Profilometer',
    ],
    capacitySpec: '28 µm fine-pitch bond pad capability',
  },
  {
    id: 'sustainability-metrology',
    name: 'Circular Silicon & Equipment Distribution Bay',
    classification: 'B Corp Verified Facility',
    bayCode: 'BAY-04',
    summary:
      'Closed-loop solvent recovery, focused ion beam failure analysis, and calibration staging for global laboratory equipment distribution.',
    keyInstruments: [
      'Dual-Beam FIB / Field-Emission SEM',
      'X-Ray Fluorescence RoHS Elemental Analyzer',
      'Closed-Loop Ultrapure DI Water Reclaim Skid',
    ],
    capacitySpec: '89% process water recirculation efficiency',
  },
];

export const SUSTAINABILITY_INITIATIVES: SustainabilityInitiative[] = [
  {
    id: 'water-reclamation',
    index: '01.',
    title: 'Closed-Loop Ultrapure Water Reclamation',
    impactMetric: '89% water recirculated annually',
    description:
      'Multi-stage reverse osmosis and electrodeionization skids capture, polish, and return cleanroom rinse water back into wafer fabrication loops.',
    verificationStandard: 'B Impact Assessment · Environmental Stewardship',
  },
  {
    id: 'pfas-free-chemistry',
    index: '02.',
    title: 'PFAS-Free Photoresist & Green Etch Chemistry',
    impactMetric: '100% fluorosurfactant elimination',
    description:
      'All standard 150 mm student and faculty lithography lines operate exclusively on biodegradable, non-PFAS photoresists and low-GWP chamber clean gases.',
    verificationStandard: 'IEEE 1680 / RoHS-3 Laboratory Protocol',
  },
  {
    id: 'renewable-grid',
    index: '03.',
    title: '100% Renewable Cleanroom Microgrid',
    impactMetric: '1.42 GWh clean solar offset / yr',
    description:
      'Variable-frequency air-handling units and rooftop photovoltaic arrays reduce cleanroom HVAC energy intensity by 38% below baseline university fabs.',
    verificationStandard: 'Certified B Corporation Energy Ledger',
  },
  {
    id: 'open-silicon',
    index: '04.',
    title: 'Open-Source PDKs & Humanitarian Hardware Grants',
    impactMetric: '24 open ASIC tape-outs funded',
    description:
      'Annual shuttle subsidies provide public-interest biomedical sensor teams and Title I partner universities with free cleanroom fabrication hours.',
    verificationStandard: 'Technology for Good Charter',
  },
];

export const ACADEMIC_PROGRAMS: AcademicProgram[] = [
  {
    id: 'bs-microelectronics',
    code: 'ECE-400',
    title: 'B.S. Concentration in Microelectronics & VLSI',
    degreeLevel: 'Undergraduate',
    credits: '18 Credit Track',
    focusAreas: ['MOS Device Physics', 'CMOS Analog & Digital IC', 'Cleanroom Practicum'],
    description:
      'Hands-on undergraduate specialization taking students from semiconductor band theory through full-custom GDSII layout and wafer testing in Bay-01.',
  },
  {
    id: 'ms-bio-mems',
    code: 'BME-620',
    title: 'M.S. in Biomedical Microsystems & Neural Interfaces',
    degreeLevel: 'Graduate',
    credits: '30 Credit Thesis / Project',
    focusAreas: ['Bio-Instrumentation', 'MEMS Transducers', 'Hermetic Packaging'],
    description:
      'Interdisciplinary engineering degree uniting low-noise analog circuit design with biocompatible materials and implantable clinical telemetry.',
  },
  {
    id: 'phd-silicon-research',
    code: 'ECBE-890',
    title: 'Ph.D. Fellowship in Sustainable Nanoelectronics',
    degreeLevel: 'Doctoral',
    credits: 'Full Laboratory Residency',
    focusAreas: ['Neuromorphic Fabrics', 'Silicon Photonics', 'Circular Fabrication'],
    description:
      'Fully funded doctoral appointments embedded directly inside our cleanroom and mixed-signal probe bays with multi-project wafer shuttle access.',
  },
];

export const FLASH_SATELLITE_NODES = [
  {
    id: 'top-left',
    position: 'top-left' as const,
    label: 'MEMS Topology',
    metric: '12 nm Pitch',
    detail: '3D multi-layer polysilicon actuator mesh synthesized in Bay-01.',
  },
  {
    id: 'top-right',
    position: 'top-right' as const,
    label: 'Spectral Sweep',
    metric: '110 GHz VNA',
    detail: 'Real-time S-parameter phase locking across millimeter-wave channels.',
  },
  {
    id: 'bottom-left',
    position: 'bottom-left' as const,
    label: '3D Die Package',
    metric: '2.5D Interposer',
    detail: 'Through-silicon via thermal distribution and wire-bond matrix.',
  },
  {
    id: 'bottom-right',
    position: 'bottom-right' as const,
    label: 'Telemetry Matrix',
    metric: '99.8% Yield',
    detail: 'Automated wafer-map die sorting and B Corp energy diagnostics.',
  },
];
