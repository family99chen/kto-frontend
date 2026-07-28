import type { Company, Patent, Researcher } from "@/lib/types";

export const researchers: Researcher[] = [
  {
    id: 2,
    name: "Prof. YAN Hong",
    person_url: "https://scholars.cityu.edu.hk/en/persons/ityan",
    title: "Chair Professor",
    department: "Electrical Engineering",
  },
  {
    id: 5,
    name: "Prof. YE Ruquan",
    person_url:
      "https://scholars.cityu.edu.hk/en/persons/ruquan-ye(244f3625-9ae5-4a4b-a0bd-77af08909d89).html",
    title: "Associate Professor",
    department: "Chemistry",
  },
  {
    id: 7,
    name: "Dr. YAN Wei",
    person_url: null,
    title: "Research Fellow",
    department: "Materials Science",
  },
  {
    id: 10,
    name: "Prof. ZHENG Zongli",
    person_url: null,
    title: "Professor",
    department: "Biomedical Sciences",
  },
  {
    id: 12,
    name: "Prof. CHENG Lee Ming",
    person_url: null,
    title: "Professor",
    department: "Computer Science",
  },
  {
    id: 14,
    name: "Prof. CHUNG Shu Hung Henry",
    person_url: null,
    title: "Chair Professor",
    department: "Electrical Engineering",
  },
  {
    id: 19,
    name: "Prof. TSANG Wai Ming Peter",
    person_url: null,
    title: "Professor",
    department: "Electronic Engineering",
  },
  {
    id: 20,
    name: "Prof. LI You Fu",
    person_url: null,
    title: "Professor",
    department: "Mechanical Engineering",
  },
  {
    id: 22,
    name: "Prof. LU Jian",
    person_url: null,
    title: "Chair Professor",
    department: "Mechanical Engineering",
  },
];

export const patents: Patent[] = [
  {
    id: 2,
    title: "Representation and Extraction of Biclusters from Data Arrays",
    slug: "representation-and-extraction-biclusters-data-arrays",
    page_url:
      "https://www.cityu.edu.hk/kto/technologies/representation-and-extraction-biclusters-data-arrays",
    trl_score: 2,
    idf: "106",
    ip_status: "Patent granted",
    description: `## Opportunity
The analysis of large datasets, such as gene expression data from microarrays, is critical for identifying patterns that can reveal biological insights. Traditional clustering methods require genes to behave similarly across all samples, which is often unrealistic. Biclustering identifies subsets of genes that show consistent behaviour under subsets of conditions.

## Technology
A geometric approach represents biclusters as hyperplanes and extracts them via Hough-transform based detection, enabling robust pattern discovery in noisy microarray and similar high-dimensional arrays.

## Advantages
Computationally efficient relative to permutation-heavy merit functions; resilient to noise; suitable for genes participating in multiple pathways.

## Applications
Bioinformatics pipelines, gene expression analytics platforms, computational biology research tools, and precision diagnostics data products.`,
    keywords: [
      "Biclustering",
      "Bioinformatics",
      "Computational Biology",
      "Data Mining",
      "Gene Expression Analysis",
      "Pattern Recognition",
      "Machine Learning",
    ],
    inventor_ids: [2],
  },
  {
    id: 3,
    title:
      "Method of Altering Degree of Curvature of a Molecular Catalyst for Higher Catalytic Activity",
    slug: "method-altering-degree-curvature-molecular-catalyst",
    page_url:
      "https://www.cityu.edu.hk/kto/technologies/method-altering-degree-curvature-molecular-catalyst",
    trl_score: 2,
    idf: "1214",
    ip_status: "Patent filed",
    description: `## Opportunity
Electrochemical conversion of CO₂ into valuable chemicals is promising for carbon recycling, yet industrial-scale methanol production via multi-electron pathways remains inefficient with mixed products and low Faradaic efficiency.

## Technology
A method alters the curvature of molecular catalysts supported on single-walled carbon nanotubes to raise catalytic activity for CO₂ reduction toward methanol and related green fuels.

## Advantages
Higher methanol selectivity potential, improved Faradaic efficiency pathways, and a design lever (curvature) transferable across molecular catalyst systems.

## Applications
Carbon recycling plants, green fuel production, fuel-cell feedstock synthesis, renewable energy storage, and sustainable chemistry R&D.`,
    keywords: [
      "CO₂ Reduction Reaction (CO₂RR)",
      "Carbon Recycling",
      "Electrochemical Catalysis",
      "Green Fuel Production",
      "Methanol Production",
      "Renewable Energy Storage",
      "Sustainable Chemistry",
    ],
    inventor_ids: [5],
  },
  {
    id: 4,
    title:
      "Facilitating Improved Luminance Uniformity in Organic Light Emitting Diode Device Panels",
    slug: "facilitating-improved-luminance-uniformity-organic",
    page_url:
      "https://www.cityu.edu.hk/kto/technologies/facilitating-improved-luminance-uniformity-organic",
    trl_score: 2,
    idf: "368",
    ip_status: "Patent granted",
    description: `## Opportunity
Large-area OLED panels often show non-uniform luminance due to low conductivity of transparent electrodes, creating visible hotspots and limiting high-performance lighting and display use.

## Technology
A panel architecture and thermal/electrical distribution approach improves luminance uniformity across OLED device panels without heavy reliance on opaque metal grids.

## Advantages
Better visual quality at larger sizes, improved energy efficiency, and compatibility with thin flexible form factors.

## Applications
Consumer electronics displays, architectural lighting, automotive panels, and optoelectronic device manufacturing.`,
    keywords: [
      "Consumer Electronics",
      "Display Technology",
      "Energy Efficiency",
      "Organic Light-emitting Diode (Oled)",
      "Optoelectronic Devices",
      "Semiconductor Material",
    ],
    inventor_ids: [7],
  },
  {
    id: 6,
    title: "Method and System for Measuring Multiple RNA Expression",
    slug: "method-and-system-measuring-multiple-rna-expression",
    page_url:
      "https://www.cityu.edu.hk/kto/technologies/method-and-system-measuring-multiple-rna-expression",
    trl_score: 2,
    idf: "1120",
    ip_status: "Patent filed",
    description: `## Opportunity
Clinical RNA expression analysis is constrained by cost, multiplexing limits, and poor performance on FFPE samples. Reliable biomarkers are essential for selecting patients for immunotherapy.

## Technology
A multiplex RNA expression measurement system combining targeted amplification strategies suitable for clinical samples, including FFPE tissues, with improved sensitivity for low-expression markers.

## Advantages
Higher multiplexing than single-gene PCR, better clinical-sample compatibility, and pathways toward precision oncology companion diagnostics.

## Applications
Cancer diagnostics, immunotherapy patient selection, molecular pathology labs, and precision medicine platforms.`,
    keywords: [
      "Biomarkers",
      "Cancer Diagnosis",
      "Molecular Diagnostics",
      "Precision Medicine",
      "Immunotherapy",
      "Next Generation Sequencing",
      "RNA Expression Measurement",
    ],
    inventor_ids: [10],
  },
  {
    id: 7,
    title: "Multivariate Cryptography Based on Clipped Hopfield Neural Network",
    slug: "multivariate-cryptography-based-clipped-hopfield",
    page_url:
      "https://www.cityu.edu.hk/kto/technologies/multivariate-cryptography-based-clipped-hopfield",
    trl_score: 2,
    idf: "432",
    ip_status: "Patent granted",
    description: `## Opportunity
RSA and ECC face long-term risk from quantum computing. Industry needs post-quantum public-key schemes that remain practical for secure communications.

## Technology
A multivariate cryptosystem based on an extended Clipped Hopfield Neural Network combined with a Diffie–Hellman-like key exchange across initialization, synchronization, and encryption stages.

## Advantages
Designed for quantum resistance, neural-network based key dynamics, and applicability to secure messaging and key exchange.

## Applications
Cybersecurity products, enterprise secure communications, fintech infrastructure, and post-quantum migration toolkits.`,
    keywords: [
      "Cybersecurity",
      "Data Encryption",
      "Multivariate Cryptography",
      "Network Security",
      "Public Key Cryptosystem",
      "Quantum Computing Resistance",
      "Secure Communications",
      "Machine Learning",
    ],
    inventor_ids: [12],
  },
  {
    id: 8,
    title:
      "Method for Regulating An Electrical Power Circuit And Electrical Power Regulating Apparatus",
    slug: "method-regulating-electrical-power-circuit-and",
    page_url:
      "https://www.cityu.edu.hk/kto/technologies/method-regulating-electrical-power-circuit-and",
    trl_score: 3,
    idf: "479",
    ip_status: "Patent granted",
    description: `## Opportunity
Modern electronics and EV-related power stages require precise, efficient electrical power regulation across varying loads.

## Technology
A regulation method and apparatus for electrical power circuits that stabilises output under dynamic operating conditions.

## Advantages
Improved efficiency, tighter regulation, and suitability for compact power electronics modules.

## Applications
Electric vehicles, consumer power adapters, industrial power supplies, and renewable inverter subsystems.`,
    keywords: [
      "Power Electronics",
      "Electric Vehicles",
      "Energy Storage",
      "Power Regulating Apparatus",
      "Wireless Charging",
    ],
    inventor_ids: [14],
  },
  {
    id: 10,
    title: "Augmented Reality Systems and Methods",
    slug: "augmented-reality-systems-and-methods",
    page_url:
      "https://www.cityu.edu.hk/kto/technologies/augmented-reality-systems-and-methods",
    trl_score: 2,
    idf: "492",
    ip_status: "Patent granted",
    description: `## Opportunity
Traditional AR headsets are heavy and costly due to integrated projectors, optics, and power systems, limiting all-day professional use.

## Technology
Decoupled AR component architectures and holographic spectacle approaches that overlay synthetic imagery onto the physical scene with reduced bulk.

## Advantages
Lighter wearables, potentially lower cost, and modular optical design for industrial and consumer AR.

## Applications
Industrial training, design review, consumer electronics, virtual reality adjacent products, and holographic displays.`,
    keywords: [
      "Augmented Reality (AR)",
      "Virtual Reality",
      "Consumer Electronics",
      "Holographic Spectacles",
      "Decoupled AR Components",
    ],
    inventor_ids: [19],
  },
  {
    id: 11,
    title: "System And Method For Gaze Estimation",
    slug: "system-and-method-gaze-estimation",
    page_url:
      "https://www.cityu.edu.hk/kto/technologies/system-and-method-gaze-estimation",
    trl_score: 2,
    idf: "678",
    ip_status: "Patent granted",
    description: `## Opportunity
3D gaze estimation for head-mounted trackers struggles with inflexible calibration and depth errors, especially on low-cost devices.

## Technology
An auto-calibrating gaze estimation system using saliency-aware optimisation for head-mounted eye tracking with improved depth generalisation.

## Advantages
Reduced marker-based calibration burden, better depth estimation, and suitability for AR/VR interaction.

## Applications
AR/VR headsets, automotive attention monitoring, accessibility interfaces, and human–computer interaction research products.`,
    keywords: [
      "3D Gaze Estimation",
      "Augmented Reality (AR)",
      "Virtual Reality",
      "Auto-calibration",
      "Head-mounted Gaze Tracking System",
      "Medical Imaging",
    ],
    inventor_ids: [20],
  },
  {
    id: 12,
    title:
      "Entropy-Stabilized Ceramic Thin Film Coating, Method for Preparing the Same, and Component Coated with the Same",
    slug: "entropy-stablilized-ceramic-thin-film-coating-method",
    page_url:
      "https://www.cityu.edu.hk/kto/technologies/entropy-stablilized-ceramic-thin-film-coating-method",
    trl_score: 3,
    idf: "687",
    ip_status: "Patent granted",
    description: `## Opportunity
High-performance components need durable thin-film coatings that withstand wear, heat, and corrosive environments beyond conventional ceramics.

## Technology
Entropy-stabilized ceramic thin films with mesoporous structure (including TiAlV / TiAlVCr systems) and preparation methods for coated components.

## Advantages
Enhanced stability from entropy design, tunable microstructure, and applicability to precision-engineered parts.

## Applications
Aerospace and precision engineering components, biomedical device surfaces, energy equipment, and advanced materials manufacturing.`,
    keywords: [
      "Ceramic Thin Film",
      "Entropy-stabilized Alloys",
      "Mesoporous Structure",
      "Material and Precision Engineering",
      "Surface Coating",
    ],
    inventor_ids: [22],
  },
];

export const companies: Company[] = [
  {
    id: 1,
    name: "Great Bay Bio Limited",
    slug: "great-bay-bio-limited",
    category: "Biomedical Technology",
    categories: ["Biomedical Technology"],
    detail_url:
      "https://www.hkstp.org/en/directory/biomedical-technology/great-bay-bio-limited",
    contact_name: null,
    website_url: "https://www.greatbaybio.com/",
    email: null,
    phone: null,
    address: "Hong Kong Science Park",
    intro:
      "Great Bay Bio develops AI-enabled bioprocessing and biologics development platforms, connecting computational biology with industrial biomanufacturing for faster therapeutic development.",
  },
  {
    id: 2,
    name: "Pangenia Genomics Limited",
    slug: "pangenia-genomics-limited",
    category: "Biomedical Technology",
    categories: ["Biomedical Technology"],
    detail_url:
      "https://www.hkstp.org/en/directory/biomedical-technology/pangenia-genomics-limited",
    contact_name: null,
    website_url: null,
    email: null,
    phone: null,
    address: "Hong Kong Science Park",
    intro:
      "Pangenia Genomics focuses on genomic diagnostics and molecular testing solutions for clinical and research use across the Greater Bay Area.",
  },
  {
    id: 3,
    name: "Medusa Therapeutics Limited",
    slug: "medusa-therapeutics-limited",
    category: "Biomedical Technology",
    categories: ["Biomedical Technology"],
    detail_url:
      "https://www.hkstp.org/en/directory/biomedical-technology/medusa-therapeutics-limited",
    contact_name: null,
    website_url: null,
    email: null,
    phone: null,
    address: "Hong Kong Science Park",
    intro:
      "Medusa Therapeutics advances precision therapeutics and companion diagnostic strategies for oncology and immunotherapy-related programmes.",
  },
  {
    id: 4,
    name: "Pyramid AI Limited",
    slug: "pyramid-ai-limited",
    category: "Information Communications Technology",
    categories: ["Information Communications Technology"],
    detail_url:
      "https://www.hkstp.org/en/directory/information-communications-technology/pyramid-ai-limited",
    contact_name: null,
    website_url: "https://www.pyramidai.io/",
    email: null,
    phone: null,
    address: "Hong Kong Science Park",
    intro:
      "Pyramid AI builds generative AI assistants and vision compliance tools for architecture, engineering, and construction documentation and on-site safety.",
  },
  {
    id: 5,
    name: "LayerZero Labs Hong Kong Limited",
    slug: "layerzero-labs-hong-kong-limited",
    category: "Information Communications Technology",
    categories: ["Information Communications Technology"],
    detail_url:
      "https://www.hkstp.org/en/directory/information-communications-technology/layerzero-labs-hong-kong-limited",
    contact_name: null,
    website_url: null,
    email: null,
    phone: null,
    address: "Hong Kong Science Park",
    intro:
      "LayerZero Labs develops interoperability and secure messaging infrastructure for distributed systems where cryptographic assurance is critical.",
  },
  {
    id: 6,
    name: "Impact AI Hong Kong Limited",
    slug: "impact-ai-hong-kong-limited",
    category: "Information Communications Technology",
    categories: ["Information Communications Technology"],
    detail_url:
      "https://www.hkstp.org/en/directory/information-communications-technology/impact-ai-hong-kong-limited",
    contact_name: null,
    website_url: null,
    email: null,
    phone: null,
    address: "Hong Kong Science Park",
    intro:
      "Impact AI delivers applied machine learning products for enterprise analytics, pattern discovery, and intelligent automation.",
  },
  {
    id: 7,
    name: "01River Limited",
    slug: "01river-limited",
    category: "Green Technology",
    categories: ["Green Technology"],
    detail_url:
      "https://www.hkstp.org/en/directory/green-technology/01river-limited",
    contact_name: "Mr. Wisdom CHAN",
    website_url: "https://www.01river.com/",
    email: null,
    phone: null,
    address:
      "Unit 926, 9/F, Building 19W, No. 19 Science Park West Avenue, Hong Kong Science Park",
    intro:
      "01River develops green technology solutions spanning water, energy efficiency, and sustainable industrial processes.",
  },
  {
    id: 8,
    name: "Circular Silicon Limited",
    slug: "circular-silicon-limited",
    category: "Green Technology",
    categories: ["Green Technology"],
    detail_url:
      "https://www.hkstp.org/en/directory/green-technology/circular-silicon-limited",
    contact_name: null,
    website_url: null,
    email: null,
    phone: null,
    address: "Hong Kong Science Park",
    intro:
      "Circular Silicon works on circular materials and clean-energy related manufacturing pathways for lower-carbon industrial value chains.",
  },
  {
    id: 9,
    name: "Hong Kong EV Power Limited",
    slug: "hong-kong-ev-power-limited",
    category: "Electronics",
    categories: ["Electronics", "Green Technology"],
    detail_url:
      "https://www.hkstp.org/en/directory/electronics/hong-kong-ev-power-limited",
    contact_name: null,
    website_url: null,
    email: null,
    phone: null,
    address: "Hong Kong Science Park",
    intro:
      "Hong Kong EV Power focuses on electric vehicle charging infrastructure, power electronics, and energy management for mobility electrification.",
  },
  {
    id: 10,
    name: "Unity Power Technology Limited",
    slug: "unity-power-technology-limited",
    category: "Electronics",
    categories: ["Electronics"],
    detail_url:
      "https://www.hkstp.org/en/directory/electronics/unity-power-technology-limited",
    contact_name: null,
    website_url: null,
    email: null,
    phone: null,
    address: "Hong Kong Science Park",
    intro:
      "Unity Power Technology designs power conversion and regulation modules for industrial electronics and energy storage systems.",
  },
  {
    id: 11,
    name: "Vizguard Limited",
    slug: "vizguard-limited",
    category: "Electronics",
    categories: ["Electronics", "Information Communications Technology"],
    detail_url:
      "https://www.hkstp.org/en/directory/electronics/vizguard-limited",
    contact_name: null,
    website_url: null,
    email: null,
    phone: null,
    address: "Hong Kong Science Park",
    intro:
      "Vizguard builds sensing, imaging, and intelligent monitoring electronics for safety and industrial vision applications.",
  },
  {
    id: 12,
    name: "Mach Innovation Limited",
    slug: "mach-innovation-limited",
    category: "Material and Precision Engineering",
    categories: ["Material and Precision Engineering"],
    detail_url:
      "https://www.hkstp.org/en/directory/material-and-precision-engineering/mach-innovation-limited",
    contact_name: null,
    website_url: null,
    email: null,
    phone: null,
    address: "Hong Kong Science Park",
    intro:
      "Mach Innovation specialises in advanced materials, coatings, and precision-engineered components for demanding industrial environments.",
  },
];
