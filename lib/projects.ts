export type ProjectData = {
  id: string;
  title: string;
  slug: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  secondImage?: string;
  year: string;
  client?: string;
  location?: string;
  duration?: string;
  scope?: string;
  objectives?: string[];
};

export const majorProjects: ProjectData[] = [
  {
    id: "1",
    title: "Detailed Feasibility Study and Design of Bukala Irrigation System, Myagdi",
    slug: "detailed-feasibility-study-design-bukala-irrigation-system-myagdi",
    category: "Irrigation",
    shortDescription: "Feasibility study and design of a 20 ha irrigation command area.",
    fullDescription: "This irrigation system was proposed to provide irrigation water for a 20 ha command area. The assignment covered detailed survey of the intake, canal alignment, and command area, along with the location of major structural components and design of all necessary structures, cost estimates, and economic analysis.",
    image: "/image/20250525_110651.jpg",
    secondImage: "/image/20250525_110739.jpg",
    year: "2018",
    client: "Department of Water Resources and Irrigation",
    location: "Myagdi District",
    duration: "3 months (Kartik 2075 – Poush 2075)",
    scope: "Survey and design of intake, canal network, and associated structures for a 20 ha command area.",
    objectives: [
      "Carry out detailed survey of the intake, canal alignment, and command area with locations of major structural components",
      "Design an environmentally friendly, technically sound, and economically feasible irrigation system",
      "Conduct geological investigation along canals and command area, and institutional/socio-economic study",
      "Carry out detailed hydraulic and structural design, drawings, and Bill of Quantities",
      "Perform economic and financial analysis"
    ]
  },
  {
    id: "2",
    title: "Pre-Feasibility Study of East Rapti and Lothar Bank Protection Works",
    slug: "pre-feasibility-east-rapti-lothar-bank-protection",
    category: "River Management",
    shortDescription: "Bank protection works along the East Rapti River from Lothar Bridge to Sauraha.",
    fullDescription: "The project addressed bank protection along the right bank of the Rapti River, where existing embankments and spurs were no longer sufficient against recent flood overtopping. New protection works were proposed from Lothar–East/West Highway Bridge to Sauraha, spanning 30 km through Chitwan National Park, including counterfort walls, launching aprons, gabion revetment, and rehabilitation of existing spurs and road ramps.",
    image: "/image/20250525_110742.jpg",
    secondImage: "/image/20250525_114711.jpg",
    year: "2018",
    client: "Narayani River Management Project / DWRI",
    location: "Chitwan District",
    duration: "4 months (Poush 2075 – Chaitra 2075)",
    scope: "Profile and cross-sectional survey and design of river training structures along 30 km of riverbank.",
    objectives: [
      "Carry out profile and cross-sectional survey along the right bank of East Rapti and Rapti rivers for 30 km",
      "Design counterfort walls of various heights, embankments, launching aprons, gabion revetment, spurs, and road ramps",
      "Prepare drawings of profile/cross-sections and detailed structural drawings including ductile detailing",
      "Carry out quantity, cost, and economic analysis",
      "Prepare detailed pre-feasibility report"
    ]
  },
  {
    id: "3",
    title: "Detailed Feasibility Study of Khaltephant Ryale Birtakhet & Tallo Churunga Dharapani Solar Lift Irrigation Sub-Projects",
    slug: "khaltephant-tallo-churunga-solar-lift-feasibility",
    category: "Renewable Energy / Irrigation",
    shortDescription: "Feasibility studies for two 15 ha solar-powered lift irrigation sub-projects.",
    fullDescription: "Two new solar lift irrigation sub-projects were studied: Khaltephant Ryale Birtakhet (15 ha, Bhanu Municipality, Tanahun), lifting water from the Marsyangdi River, and Tallo Churunga Dharapani (15 ha, Pokhara Metropolitan City, Kaski), lifting water from groundwater sources. Neither area had an economically feasible gravity-fed alternative.",
    image: "/image/20250525_114715.jpg",
    secondImage: "/image/20250525_114722.jpg",
    year: "2019",
    client: "Integrated Energy and Irrigation Special Program",
    location: "Tanahun & Kaski Districts",
    duration: "3 months (Chaitra 2075 – Jestha 2076)",
    scope: "Survey, solar pump and pipe network design, and reservoir tank design for two 15 ha sub-projects.",
    objectives: [
      "Survey project areas and locate major structural components",
      "Design solar-powered pumps, accessories, pipe networks, and reservoir tanks",
      "Carry out hydrological, agricultural, material, and environmental studies",
      "Conduct quantity, cost, and economic analysis",
      "Prepare detailed drawings of topographic layout, well, pump house, and solar panels"
    ]
  },
  {
    id: "4",
    title: "Study for System Efficiency Measurement of Manushmara Irrigation Phase I, Sarlahi",
    slug: "manushmara-system-efficiency-study",
    category: "Irrigation",
    shortDescription: "Efficiency measurement study for a 2,214 ha irrigation system with six branch canals.",
    fullDescription: "The Manushmara Irrigation System Phase I, fed by the Manushmara River, serves about 2,214 hectares across six branch canals. The study measured system efficiency and proposed improvements.",
    image: "/image/20250525_114727.jpg",
    secondImage: "/image/20250525_114733.jpg",
    year: "2019",
    client: "Water Resources and Development Center",
    location: "Sarlahi, Province-2",
    duration: "4 months (Chaitra 2075 – Asadh 2076)",
    scope: "Efficiency measurement and economic analysis across 2,214 ha command area with six branch canals.",
    objectives: [
      "Collect and analyze meteorological and hydrological data of the project area",
      "Investigate soil characteristics and general geology along canals and command area",
      "Conduct agricultural studies of cropping pattern and crop water requirement",
      "Measure conveyance and field application efficiency, and estimate major water losses",
      "Prepare maps, drawings, and final efficiency report with recommendations"
    ]
  },
  {
    id: "5",
    title: "Detail Project Report of Rapti Municipality Ward-02 Multi-Purpose Office Building",
    slug: "rapti-municipality-ward02-multipurpose-office-dpr",
    category: "Civil Works",
    shortDescription: "Detailed project report for a multi-storeyed municipal office building.",
    fullDescription: "Preparation of a detailed project report for a multi-purpose office building for Rapti Municipality, including engineering survey, design, drawings, 3D visualization, cost estimation, and stakeholder consultation.",
    image: "/image/20250525_114738.jpg",
    secondImage: "/image/20250525_120928.jpg",
    year: "2019",
    client: "Rapti Municipality",
    location: "Bhandara, Chitwan",
    duration: "9 months (Baisakh 2076 – Asadh 2076)",
    scope: "Design, drawings, and cost estimate for a multi-storeyed office building.",
    objectives: [
      "Prepare detailed project report with necessary design and drawings for a multi-storeyed building",
      "Carry out engineering survey and produce 3-dimensional drawings",
      "Perform economic analysis and sensitivity testing",
      "Prepare phase-wise implementation plan and detailed cost estimate based on municipal rates",
      "Consult local stakeholders during design finalization"
    ]
  },
  {
    id: "6",
    title: "Detailed Engineering Survey and Design of Diversion Structure in Sikta River for Flow Augmentation to Narayani Irrigation System",
    slug: "sikta-diversion-structure-design",
    category: "Irrigation",
    shortDescription: "Design of a diversion structure to augment flow into the Nepal Eastern Canal.",
    fullDescription: "The Sikta Irrigation Project was identified to augment flow into the Nepal Eastern Canal (NEC), which had a flow deficit affecting tail-end areas. The Sikta River provides additional water to irrigate downstream areas, reducing dependence on cross-border operations.",
    image: "/image/20250525_120936.jpg",
    secondImage: "/image/20250525_123447.jpg",
    year: "2019",
    client: "Sambriddha Terai Madhesh Sinchai Bishesh Karyakram",
    location: "Mashihani, Parsa",
    duration: "6 months (Baisakh 2076 – Ashwin 2076)",
    scope: "Topographic survey (1 km upstream, 600 m downstream of barrage axis), diversion structure design, and link canal design.",
    objectives: [
      "Carry out topographic survey around the proposed barrage axis",
      "Conduct hydrological and agricultural study and assess water availability",
      "Carry out detailed design and estimate of diversion structures",
      "Design a link canal from the diversion structure to the Narayani Irrigation System main canal",
      "Conduct quantity, cost, economic, and sensitivity analysis"
    ]
  },
  {
    id: "7",
    title: "Preparation of Detailed Project Report of East Rapti River (43 to 105 km), Chitwan",
    slug: "east-rapti-dpr-43-105km",
    category: "River Management",
    shortDescription: "Flood protection DPR combining DGPS survey, HEC-RAS modeling, and social survey.",
    fullDescription: "Prepared for the Narayani River Management Project to protect flood-affected areas along the East Rapti River from Lothar Bridge to Golaghat. The study conducted detailed cross-section and profile surveys using DGPS, established permanent benchmarks, and modeled flood behavior in HEC-RAS using long-term flow data.",
    image: "/image/20250525_123454.jpg",
    secondImage: "/image/20250525_135527.jpg",
    year: "2020",
    client: "Narayani River Management Project / DWRI",
    location: "Chitwan",
    duration: "4 months (Oct 2019 – Feb 2020)",
    scope: "Cross-section survey at regular intervals, HEC-RAS flood modeling, and design of embankments and gabion walls.",
    objectives: [
      "Carry out detailed cross-section survey at specified intervals",
      "Perform hydro-meteorological analysis and flood forecasting for 50- and 100-year return periods",
      "Conduct flood damage and socio-economic surveys",
      "Perform HEC-RAS modeling for flood extent and high flood level",
      "Carry out engineering design, drawings, BOQ, and prepare the Detailed Project Report"
    ]
  },
  {
    id: "8",
    title: "Initial Environmental Examination (IEE) of Sarre Sota and Chepe Khola Storage Irrigation Sub-Projects",
    slug: "iee-sarre-sota-chepe-khola",
    category: "Environmental Assessment",
    shortDescription: "IEE for two proposed storage irrigation sub-projects.",
    fullDescription: "Prepared for the Mega Dang Valley Irrigation Project to assess environmental and social baselines for the proposed utilization of Sarre Sotta and Chepe Khola water resources, identify impacts, and outline an environmental management plan.",
    image: "/image/20250525_140635.jpg",
    secondImage: "/image/20250525_142658.jpg",
    year: "2020",
    client: "Mega Dang Valley Irrigation Project",
    location: "Ghorahi Sub-Metropolitan City, Dang",
    duration: "12 months (Baisakh 2076 – Baisakh 2077)",
    scope: "Environmental and social baseline assessment and IEE reporting for two storage sub-projects.",
    objectives: [
      "Identify physical, biological, and socio-economic baseline conditions",
      "Recognize site-specific issues and identify impacts and mitigation measures",
      "Prepare outline environmental management and monitoring plan",
      "Produce detailed cost estimate for mitigation measures",
      "Prepare draft and final IEE reports and conduct stakeholder presentations"
    ]
  },
  {
    id: "9",
    title: "Consulting Service on Annual Program for the Study of Diversity of Land in Makwanpur and Rasuwa District",
    slug: "land-diversity-study-makwanpur-rasuwa",
    category: "Environmental Assessment",
    shortDescription: "Annual program studying land diversity across two districts.",
    fullDescription: "A consulting assignment for the Botanical Research Centre, Makwanpur, studying land diversity across Makwanpur and Rasuwa districts.",
    image: "/image/20250525_145947.jpg",
    secondImage: "/image/20250525_145953.jpg",
    year: "2020",
    client: "Botanical Research Centre, Makwanpur",
    location: "Makwanpur and Rasuwa",
    duration: "3 months (Magh 2076 – Baisakh 2077)",
    scope: "Land diversity study across Makwanpur and Rasuwa districts.",
    objectives: [
      "Conduct annual program study of land diversity in Makwanpur and Rasuwa districts"
    ]
  },
  {
    id: "10",
    title: "Detailed Feasibility Study and Design of Doya Khola Manikapur Kuerepani Dam",
    slug: "doya-khola-manikapur-kuerepani-dam",
    category: "Water Resources",
    shortDescription: "Design of two small earthen storage dams for irrigation.",
    fullDescription: "Covered two earthen homogeneous dams: the Phalatte storage project and the Doye storage project. Both dams store water for irrigation with RCC spillways.",
    image: "/image/20250525_150003.jpg",
    secondImage: "/image/20250525_150010.jpg",
    year: "2020",
    client: "Mega Dang Valley Irrigation Project",
    location: "Dang, Province 5",
    duration: "6 months (Mangsir 2076 – Jestha 2077)",
    scope: "Dam site survey, design, and stability analysis for two earthen dams with RCC spillways.",
    objectives: [
      "Carry out detailed survey of dam sites and prepare topographic maps",
      "Design earthen dams checked for slope stability, sudden drawdown, and shear",
      "Design spillway, pump house, and protection works",
      "Conduct hydrological study, flood assessment, and economic analysis",
      "Estimate quantity and cost, and prepare draft and final reports"
    ]
  },
  {
    id: "11",
    title: "Soti Khola Watershed Protection Plan",
    slug: "soti-khola-watershed-protection-plan-kavre",
    category: "Watershed Management",
    shortDescription: "Watershed protection and river conservation plan for Soti Khola.",
    fullDescription: "Prepared a detailed project report with design and cost estimation for the watershed protection plan of Soti Khola in Kavrepalanchok, addressing soil conservation and watershed management needs identified by local communities.",
    image: "/image/20250526_074904.jpg",
    secondImage: "/image/20250526_074914.jpg",
    year: "2020",
    client: "Namobuddha Municipality, Kavre",
    location: "Kavrepalanchok",
    duration: "4 months (Mansir 2077 – Falgun 2077)",
    scope: "Cadastral and cross-section survey of the river and tributaries, with engineering measures for water conservation.",
    objectives: [
      "Carry out detailed survey of the project site and desk study of soil conservation needs",
      "Demarcate the river's waterway through cadastral survey for its entire length and tributaries",
      "Carry out cross-section and profile survey for river waterway reclamation",
      "Propose engineering measures for conservation of spring sources, streams, and rivers",
      "Prepare detailed drawings and cost estimation"
    ]
  },
  {
    id: "12",
    title: "Tribeni-Nayagaun-Dhatibang Road Project - Detailed Design",
    slug: "tribeni-nayagaun-dhatibang-road-detailed-design",
    category: "Infrastructure / Roads",
    shortDescription: "Detailed engineering design for the rural road connecting Tribeni, Nayagaun and Dhatibang.",
    fullDescription: "Detailed engineering survey and design for a rural road, including alignment selection, cross drainage structures, slope protection, and geometric improvements, along with cost estimates and construction drawings.",
    image: "/image/20250526_074917.jpg",
    secondImage: "/image/20250526_074949.jpg",
    year: "2020",
    client: "District Road Office",
    location: "Gulmi",
    duration: "3 months (Jestha 2077 – Ashwin 2077)",
    scope: "Topographic survey, geometric design, and cross drainage design for the rural road alignment.",
    objectives: [
      "Carry out topographic and alignment survey for the proposed road",
      "Design suitable cross-drainage structures and slope protection",
      "Prepare detailed construction drawings and BOQ",
      "Perform cost estimation and schedule for construction",
      "Provide technical specifications for supervision"
    ]
  },
  {
    id: "13",
    title: "Sathikuriya-Luwagaun Lift Water Supply Detailed Project Report",
    slug: "sathikuriya-luwagaun-lift-water-supply-dpr",
    category: "Water Supply",
    shortDescription: "DPR for lift water supply system serving multiple wards.",
    fullDescription: "The lift water supply project served multiple wards and included source investigation, pump house and transmission design, storage reservoirs, distribution network, and community consultation to ensure sustainable operation and maintenance.",
    image: "/image/20250526_080451.jpg",
    secondImage: "/image/20250526_080456.jpg",
    year: "2021",
    client: "Rural Municipality",
    location: "Okhaldhunga",
    duration: "5 months (Falgun 2077 – Asadh 2078)",
    scope: "Source investigation, pump house, transmission main, reservoir, and distribution network design.",
    objectives: [
      "Identify reliable water sources and assess yield",
      "Design pump house with necessary accessories and power supply",
      "Design transmission main and storage reservoir",
      "Prepare distribution system design and household connection plan",
      "Conduct economic analysis and O&M capacity building"
    ]
  },
  {
    id: "14",
    title: "Settlement Level Flood Hazard Mapping and Vulnerability Assessment - Sauraha",
    slug: "settlement-flood-hazard-mapping-sauraha",
    category: "Disaster Risk & Hazard Assessment",
    shortDescription: "Settlement-scale flood hazard mapping, vulnerability and risk assessment for Sauraha.",
    fullDescription: "Settlement-scale flood hazard mapping, vulnerability assessment, and risk reduction planning for Sauraha included drone-based topography, HEC-RAS modeling, community vulnerability assessment, and evacuation planning.",
    image: "/image/20250526_080653.jpg",
    secondImage: "/image/20250526_080658.jpg",
    year: "2021",
    client: "Municipality",
    location: "Sauraha, Chitwan",
    duration: "2 months (Jestha 2078 – Ashadh 2078)",
    scope: "Drone survey, hydrodynamic modeling, vulnerability assessment, and emergency evacuation planning.",
    objectives: [
      "Carry out drone survey and prepare high-resolution DEM",
      "Conduct HEC-RAS modeling for various flood return periods",
      "Map flood hazard zones and vulnerable infrastructure",
      "Prepare community-level evacuation and risk reduction plans",
      "Recommend structural and non-structural mitigation measures"
    ]
  },
  {
    id: "15",
    title: "Bagmati Canal Command Area Development DPR - Idle Head Reach",
    slug: "bagmati-canal-command-area-development-dpr",
    category: "Irrigation",
    shortDescription: "DPR for command area development of Bagmati irrigation project.",
    fullDescription: "The project prepared the DPR for command area development including detailed topographic surveys, alignment, lining options, tertiary networks, water management, and institutional strengthening for farmer cooperatives.",
    image: "/image/20250526_080729.jpg",
    secondImage: "/image/20250526_082934.jpg",
    year: "2021",
    client: "Bagmati Irrigation Project",
    location: "Bagmati Basin",
    duration: "6 months (Baisakh 2078 – Mangsir 2078)",
    scope: "Detailed topographic survey, tertiary network design, and institutional strengthening plans.",
    objectives: [
      "Carry out topographic and cadastral surveys of the command area",
      "Design tertiary networks including farm channels and field drains",
      "Assess socio-economic aspects and organize FFS for water user groups",
      "Prepare cost estimates and financial analysis",
      "Propose institutional arrangements and capacity building programs"
    ]
  },
  {
    id: "16",
    title: "Detailed Plan: Reu Khola Protection and Groundwater Irrigation Works",
    slug: "reu-khola-protection-groundwater-irrigation",
    category: "River Management / Irrigation",
    shortDescription: "Protection works and groundwater irrigation planning for Reu Khola.",
    fullDescription: "The study devised a strategy for riverbank protection and groundwater exploitation for irrigation along Reu Khola. It included detailed mapping of bank erosion, design of protection measures, and assessment of groundwater potential for shallow tubewells.",
    image: "/image/20250526_082943.jpg",
    secondImage: "/image/20250526_085720.jpg",
    year: "2021",
    client: "Local Government",
    location: "Rupandehi",
    duration: "3 months (Ashwin 2078 – Poush 2078)",
    scope: "Bank protection design and assessment of groundwater-fed irrigation potentials along Reu Khola.",
    objectives: [
      "Carry out riverbank erosion and sedimentation mapping",
      "Design cost-effective bank protection measures",
      "Assess groundwater potential and propose tubewell locations",
      "Prepare construction drawings and BOQs",
      "Provide community-level training for maintenance"
    ]
  },
  {
    id: "17",
    title: "Landslide Hazard Mitigation and Sediment Management Plan for Kulekhani Reservoir Catchment",
    slug: "kulekhani-landslide-sediment-management",
    category: "Geohazard & Landslide",
    shortDescription: "Landslide mitigation, monitoring and sediment yield management for reservoir catchment.",
    fullDescription: "Assessment of landslide-prone zones and development of a sediment yield management and monitoring plan to protect the Kulekhani reservoir and associated infrastructure. It included field mapping, instrumentation recommendations, and slope stabilization designs.",
    image: "/image/20250526_094306.jpg",
    secondImage: "/image/20250526_154916.jpg",
    year: "2022",
    client: "Hydropower Company",
    location: "Kulekhani Reservoir Catchment",
    duration: "5 months (Jestha 2079 – Kartik 2079)",
    scope: "Landslide mapping, instrumentation plan, and sediment management strategy for Kulekhani reservoir catchment.",
    objectives: [
      "Assess landslide susceptibility across reservoir catchment",
      "Design slope stabilization and monitoring instrumentation",
      "Estimate sediment yield and propose dredging/management options",
      "Develop monitoring protocols and community early warning plans",
      "Prepare detailed reports with drawings and cost estimates"
    ]
  },
  {
    id: "18",
    title: "Karnali River Training - Field Data Collection and Estimate",
    slug: "karnali-river-training-field-data-estimate",
    category: "River Management",
    shortDescription: "Field data collection and estimate preparation for Karnali river training works.",
    fullDescription: "Detailed field data collection including cross-section surveys, bank identification, and estimates for various river training measures along selected reaches of the Karnali River.",
    image: "/image/20250526_155416.jpg",
    secondImage: "/image/20250526_155431.jpg",
    year: "2022",
    client: "Regional River Management Office",
    location: "Karnali Basin",
    duration: "2 months (Ashwin 2079 – Kartik 2079)",
    scope: "Cross-section survey and estimate preparation for river training measures.",
    objectives: [
      "Conduct cross-section surveys and bank profiling",
      "Estimate quantities for spurs, revetments, and embankments",
      "Prepare cost estimation and prioritize interventions",
      "Recommend monitoring protocols",
      "Prepare field data summary report"
    ]
  },
  {
    id: "19",
    title: "Feasibility Study of Karanga Khola and Nepuwa Khola Irrigation",
    slug: "karanga-nepuwa-irrigation-feasibility-study",
    category: "Irrigation",
    shortDescription: "Feasibility study for Karanga and Nepuwa Khola irrigation schemes in Dang.",
    fullDescription: "Feasibility studies including hydrological assessment, command area survey, design alternatives, and cost-benefit analysis for Karanga Khola and Nepuwa Khola irrigation schemes.",
    image: "/image/20250526_155515.jpg",
    secondImage: "/image/20250526_155647.jpg",
    year: "2022",
    client: "Local Government",
    location: "Dang",
    duration: "3 months (Magh 2078 – Chaitra 2078)",
    scope: "Hydrological assessment, alignment survey, design alternatives and economic analysis for irrigation development.",
    objectives: [
      "Assess water availability and seasonal flows",
      "Map potential command areas and suitable alignments",
      "Prepare engineering designs for intake and canals",
      "Conduct social and environmental screening",
      "Prepare feasibility report with recommendations"
    ]
  },
  {
    id: "20",
    title: "Review of DPR of Artificial Pond (Hile-Jaljale) with Topographic Survey and Dam Break Analysis",
    slug: "artificial-pond-dpr-review-hile-jaljale",
    category: "Water Resources",
    shortDescription: "DPR review including topographic survey and dam break analysis for an artificial pond.",
    fullDescription: "A review and supplementary topographic survey for an artificial pond, combined with dam break analysis (2D plus dam breach modeling) to ensure safety and acceptable inundation levels downstream.",
    image: "/image/20250526_185329.jpg",
    secondImage: "/image/20250527_110555.jpg",
    year: "2022",
    client: "Municipality",
    location: "Hile-Jaljale",
    duration: "1 month (Asar 2079)",
    scope: "Topographic survey, review of dam design, and dam break inundation modeling.",
    objectives: [
      "Carry out topographic survey and prepare cross sections",
      "Review existing DPR and design drawings",
      "Perform dam break and inundation analysis",
      "Recommend revisions to design and safety measures",
      "Prepare review report and guidance for implementation"
    ]
  },
  {
    id: "21",
    title: "Command Area Development of S-7 Canal (Babai), Nawalparasi",
    slug: "command-area-development-s7-babai",
    category: "Irrigation",
    shortDescription: "Command area development planning for the S-7 Canal in Babai.",
    fullDescription: "Detailed study covering command area development for the S-7 Canal including tertiary improvements, distribution networks, farmers' training, and water management strategies to improve productivity in existing irrigated areas.",
    image: "/image/20250527_110557.jpg",
    secondImage: "/image/20250527_110624.jpg",
    year: "2022",
    client: "Irrigation Management Office",
    location: "Nawalparasi",
    duration: "4 months (Poush 2078 – Chaitra 2078)",
    scope: "Tertiary network design, water management plans, and farmer training for the command area.",
    objectives: [
      "Survey the command area and map tertiary networks",
      "Design on-farm water management improvements and farm channels",
      "Prepare a capacity building plan for farmer water user groups",
      "Estimate costs and prepare an implementation phasing plan",
      "Compile final report with BOQ and drawings"
    ]
  },
  {
    id: "22",
    title: "Training: Irrigation, GIS, e-GP, and SW CANAL-V2",
    slug: "training-irrigation-gis-egp-sw-canal",
    category: "Training & Capacity Building",
    shortDescription: "20-day technical training for irrigation, GIS and eGP tools.",
    fullDescription: "A 20-day hands-on training program for newly appointed engineers and technical staff focusing on irrigation engineering, GIS applications, and e-GP procurement procedures, including field demonstrations.",
    image: "/image/20250527_110627.jpg",
    secondImage: "/image/20250527_110635.jpg",
    year: "2022",
    client: "Training Institute",
    location: "Kathmandu",
    duration: "20 days (Kartik 2079)",
    scope: "Design and delivery of a 20-day training module covering irrigation, GIS, and e-GP procedures.",
    objectives: [
      "Provide practical training in irrigation system design and management",
      "Teach GIS tools for mapping and data management",
      "Introduce e-GP procedures for procurement",
      "Demonstrate best practices through field visits",
      "Strengthen institutional capacity for project implementation"
    ]
  },
  {
    id: "23",
    title: "DPR for Selected Lift Irrigation Sub-Systems, Kavre",
    slug: "dpr-lift-irrigation-subsystems-kavre",
    category: "Irrigation",
    shortDescription: "Detailed project reports for selected lift irrigation sub-systems in Kavre.",
    fullDescription: "Prepared DPRs for several lift irrigation sub-systems, detailing pump selection, transmission and distribution network, reservoir sizing, and institutional arrangements for sustainable operation.",
    image: "/image/20250527_115952.jpg",
    secondImage: "/image/20250527_115956.jpg",
    year: "2022",
    client: "District Irrigation Office",
    location: "Kavre",
    duration: "4 months (Mangsir 2079 – Chaitra 2079)",
    scope: "Pump house design, transmission main and reservoir sizing for selected lift irrigation subsystems.",
    objectives: [
      "Survey sub-projects and assess water sources",
      "Design pumps and transmission mains with energy assessments",
      "Size reservoirs and distribution networks",
      "Prepare cost estimates and operation plans",
      "Prepare DPRs for each selected sub-system"
    ]
  },
  {
    id: "24",
    title: "Trishuli River Training Master Plan (Nuwakot Reach)",
    slug: "trishuli-river-training-master-plan-nuwakot",
    category: "River Management",
    shortDescription: "Master plan for Trishuli River training using DEM and HEC-RAS.",
    fullDescription: "Prepared a river training master plan for 20+ km of the Trishuli River in Nuwakot district using DEM analysis, planform change assessment, and HEC-RAS 1D/2D modeling to propose intervention options for bank protection and floodplain management.",
    image: "/image/20250527_115959.jpg",
    secondImage: "/image/20250527_131211.jpg",
    year: "2021",
    client: "River Basin Management Authority",
    location: "Nuwakot",
    duration: "6 months (Asar 2078 – Poush 2078)",
    scope: "DEM-based analysis, HEC-RAS modeling, and design recommendations for river training.",
    objectives: [
      "Collect GIS and DEM data for reach analysis",
      "Perform HEC-RAS modeling for several scenarios",
      "Identify priority bank protection measures",
      "Prepare cost estimates and phased implementation plan",
      "Provide design guidelines for future interventions"
    ]
  },
  {
    id: "25",
    title: "Assessment of Watershed Health: Soils, Water Quality and Biodiversity (Makwanpur)",
    slug: "watershed-health-assessment-makwanpur",
    category: "Watershed Management",
    shortDescription: "Soil, water quality and biodiversity assessment for watershed health.",
    fullDescription: "A comprehensive watershed health assessment including soil mapping, runoff and sediment measurements, water quality indicators, and biodiversity surveys to inform watershed management interventions in Makwanpur.",
    image: "/image/20250528_085254.jpg",
    secondImage: "/image/20250528_085300.jpg",
    year: "2022",
    client: "Conservation Agency",
    location: "Makwanpur",
    duration: "4 months (Magh 2078 – Baisakh 2079)",
    scope: "Soil mapping, runoff measurements, water quality sampling, and biodiversity surveys across the watershed.",
    objectives: [
      "Collect baseline data for soil, water quality and biodiversity",
      "Establish monitoring protocols and sampling sites",
      "Analyze trends and identify hotspots for intervention",
      "Recommend catchment-level management measures",
      "Prepare a final report with maps and suggested projects"
    ]
  },
  {
    id: "26",
    title: "Bramhatola Water Lift Project DPR",
    slug: "bramhatola-water-lift-dpr",
    category: "Water Supply / Irrigation",
    shortDescription: "DPR for a multi-stage lift serving both irrigation and drinking water needs.",
    fullDescription: "A DPR for a multi-stage lift scheme designed to lift water for domestic use and irrigation across a hilly region, including pump selection, energy costing, reservoir design and distribution network.",
    image: "/image/20250528_085308.jpg",
    secondImage: "/image/20250528_085318.jpg",
    year: "2023",
    client: "Rural Water Supply and Sanitation",
    location: "Bajhang",
    duration: "6 months (Ashad 2079 – Kartik 2079)",
    scope: "Detailed design for multi-stage lift including pump houses, reservoirs, distribution, and eligible household connections.",
    objectives: [
      "Design multi-stage pump lifting arrangement for domestic and irrigation demand",
      "Prepare reservoir sizing and distribution network",
      "Evaluate energy supply and operational sustainability",
      "Estimate cost and propose financial model",
      "Provide institutional arrangement for O&M"
    ]
  },
  {
    id: "27",
    title: "Feasibility Study of Five Storage Dam Sub-Projects in Tulsipur",
    slug: "feasibility-storage-dams-tulsipur",
    category: "Water Resources",
    shortDescription: "Feasibility studies for five small storage dam sub-projects with dam break analysis.",
    fullDescription: "Feasibility assessment including topographic surveys, geotechnical drilling, dam design options (homogeneous earth with riprap), reservoir yield analysis, and dam break inundation modeling for proposed small storage dams.",
    image: "/image/20250528_085341.jpg",
    secondImage: "/image/20250528_085404.jpg",
    year: "2023",
    client: "District Development Committee",
    location: "Tulsipur",
    duration: "5 months (Ashad 2079 – Mangsir 2079)",
    scope: "Topographic survey, geotechnical investigations, dam design alternatives, and dam breach analysis for five small dams.",
    objectives: [
      "Perform site reconnaissance and topographic surveys",
      "Conduct geotechnical drilling and lab testing",
      "Design dam cross-sections and spillway arrangements",
      "Assess reservoir yield and irrigation potential",
      "Perform dam breach analysis and prepare feasibility reports"
    ]
  },
  {
    id: "28",
    title: "Chandra Canal System Renovation Consultancy",
    slug: "chandra-canal-renovation-consultancy",
    category: "Irrigation",
    shortDescription: "Rehabilitation and renovation plan for the Chandra canal system.",
    fullDescription: "A comprehensive rehabilitation study including structural assessments of existing canal sections, recommendations for lining, cross drainage, and training for canal operation and maintenance.",
    image: "/image/20250528_085406.jpg",
    secondImage: "/image/20250528_085411.jpg",
    year: "2023",
    client: "Irrigation Management Authority",
    location: "Eastern Terai",
    duration: "7 months (Baisakh 2079 – Poush 2079)",
    scope: "Structural assessment, rehabilitation design, and operational guidelines for Chandra canal sections.",
    objectives: [
      "Assess structural integrity and flow capacity of canal sections",
      "Propose canal lining and cross drainage improvements",
      "Prepare rehabilitation designs and BOQ",
      "Provide cost estimates and implementation plan",
      "Conduct training for canal operation and maintenance"
    ]
  },
  {
    id: "29",
    title: "Feasibility Study and Dam Break Analysis for Konjyosom and Mahankal Storage Dams",
    slug: "konjyosom-mahankal-dam-feasibility",
    category: "Water Resources",
    shortDescription: "Feasibility and dam break/inundation analysis for proposed storage dams.",
    fullDescription: "Feasibility study with emphasis on dam break analysis and reservoir inundation mapping to ensure downstream safety for proposed storage dams at Konjyosom and Mahankal.",
    image: "/image/20250528_085417.jpg",
    secondImage: "/image/20250528_090729.jpg",
    year: "2023",
    client: "Local Government",
    location: "Sindhupalchok",
    duration: "4 months (Kartik 2079 – Falgun 2079)",
    scope: "Dam site surveys, feasibility design, and dam break inundation modeling.",
    objectives: [
      "Conduct detailed topographic and geological surveys",
      "Evaluate dam design alternatives and safety factors",
      "Perform dam breach and inundation analysis",
      "Recommend mitigation and relocation measures if needed",
      "Prepare feasibility and technical reports"
    ]
  },
  {
    id: "30",
    title: "Feasibility of Palungtar - Kundutar Storage Dams with Lift Systems",
    slug: "palungtar-kundutar-storage-dams-feasibility",
    category: "Water Resources",
    shortDescription: "Feasibility study for five small storage dams integrated with lift irrigation.",
    fullDescription: "A feasibility study for five small storage dams intended for lift irrigation, including topographic surveys, hydrological assessment, dam design alternatives, and integration with lift-pumping systems.",
    image: "/photos/30a.png",
    secondImage: "/photos/30b.png",
    year: "2023",
    client: "Irrigation Development Program",
    location: "Gorkha",
    duration: "6 months (Magh 2079 – Baisakh 2080)",
    scope: "Topographic survey, hydrological assessment, dam design and lift system integration for five small dams.",
    objectives: [
      "Survey possible dam sites and command areas",
      "Assess hydrological yield for storage sizing",
      "Design dam types and lift pumping arrangements",
      "Estimate costs and prepare implementation schedule",
      "Provide environmental safeguards and community engagement plans"
    ]
  },
  {
    id: "31",
    title: "MHOLI Feasibility Study - Bajura",
    slug: "mholi-feasibility-bajura",
    category: "Renewable Energy / Irrigation",
    shortDescription: "Feasibility study of micro-hydro-powered lift irrigation (MHOLI).",
    fullDescription: "Assessed MHOLI feasibility including topographic surveys, hydropower generation potential, pump selection, and socio-economic studies to optimize combined power and irrigation benefits.",
    image: "/photos/31a.jpg",
    secondImage: "/photos/31b.jpg",
    year: "2023",
    client: "Rural Energy Program",
    location: "Bajura",
    duration: "4 months (Ashad 2080 – Kartik 2080)",
    scope: "Topographic and hydropower potential study with integration of lift irrigation systems.",
    objectives: [
      "Assess micro-hydro potential and its integration with lift irrigation",
      "Survey command areas and select optimal pump sizes",
      "Evaluate socio-economic benefits and sustainability",
      "Prepare technical and financial feasibility report",
      "Recommend implementation strategy and capacity building"
    ]
  },
  {
    id: "32",
    title: "Jumlyaha Mul Dam Multipurpose Irrigation Feasibility",
    slug: "jumlyaha-mul-dam-feasibility",
    category: "Water Resources",
    shortDescription: "Feasibility of an RCC dam with geotechnical drilling and IEE for multipurpose irrigation.",
    fullDescription: "Assessments included geotechnical drilling, RCC dam cross-section design, reservoir yield modeling, and IEE for a multi-purpose dam intended for irrigation, fisheries, and domestic use.",
    image: "/photos/32a.png",
    secondImage: "/photos/32b.png",
    year: "2023",
    client: "Department of Irrigation",
    location: "Lamjung",
    duration: "6 months (Baisakh 2079 – Mangsir 2079)",
    scope: "Geotechnical drilling, RCC dam design, irrigation system design, and initial environmental examination.",
    objectives: [
      "Carry out geotechnical investigations and lab testing",
      "Design RCC dam cross-section and preliminary structural details",
      "Analyze reservoir yield and prepare irrigation distribution plans",
      "Perform environmental screening and propose mitigation measures",
      "Prepare feasibility report and preliminary cost estimate"
    ]
  },
  {
    id: "33",
    title: "Mahakali River Training Works Study Near Four Lane Bridge",
    slug: "mahakali-river-training-four-lane-bridge",
    category: "River Management",
    shortDescription: "River training and morphological assessment for a 6 km stretch of the Mahakali River.",
    fullDescription: "Studied river morphology and proposed training works over a 6 km reach near the Four Lane Bridge, including bank protection, spurs, and re-alignment where necessary.",
    image: "/photos/33a.jpg",
    secondImage: "/photos/33b.jpg",
    year: "2023",
    client: "Border Infrastructure Authority",
    location: "Mahakali River",
    duration: "3 months (Ashad 2079 – Asar 2079)",
    scope: "Channel morphology survey, design of bank protection measures and spurs.",
    objectives: [
      "Conduct morphological study and identify zones of active erosion",
      "Design spurs, gabion revetments and bank protection structures",
      "Prepare implementation phasing and cost estimates",
      "Suggest monitoring measures post-construction",
      "Coordinate design with bridge safety requirements"
    ]
  },
  {
    id: "34",
    title: "Lohjara and Gupta Ganga Lake Conservation and Tourism Planning",
    slug: "lohjara-gupta-ganga-lake-conservation",
    category: "Water Resources",
    shortDescription: "Feasibility study for dam and lake conservation integrated with tourism planning.",
    fullDescription: "Prepared feasibility measures for lake conservation with a focus on eco-tourism potential, drainage control, and recreational amenities while maintaining water quality and biodiversity.",
    image: "/image/20250528_090733.jpg",
    secondImage: "/image/20250528_100605.jpg",
    year: "2024",
    client: "Tourism Development Board",
    location: "Gandaki Province",
    duration: "5 months (Baisakh 2080 – Shrawan 2080)",
    scope: "Lake conservation measures with tourism planning and environmental safeguards.",
    objectives: [
      "Assess current lake hydrology and water balance",
      "Propose conservation works to maintain water quality",
      "Identify tourism opportunities and develop visitor facilities",
      "Prepare cost estimates and staging plans",
      "Design monitoring and O&M frameworks"
    ]
  },
  {
    id: "35",
    title: "Khageri Ghat Dam Feasibility, Chitwan",
    slug: "khageri-ghat-dam-feasibility",
    category: "Water Resources",
    shortDescription: "Geotechnical drilling and reservoir modeling for Khageri Ghat dam proposal.",
    fullDescription: "Feasibility evaluation including geotechnical drilling, reservoir sedimentation modeling, and environmental screening for a storage reservoir serving irrigation and flood control purposes.",
    image: "/photos/35a.jpg",
    secondImage: "/photos/35b.jpg",
    year: "2024",
    client: "District Irrigation Office",
    location: "Chitwan",
    duration: "6 months (Ashad 2080 – Mangsir 2080)",
    scope: "Geotechnical drilling, reservoir modeling, and feasibility reporting.",
    objectives: [
      "Carry out site investigations and geotechnical drilling",
      "Model reservoir operation and sedimentation impacts",
      "Assess environmental and social impacts and propose mitigation",
      "Estimate costs and propose implementation phasing",
      "Prepare final feasibility report"
    ]
  },
  {
    id: "36",
    title: "Banganga River Hydrology and Canal Optimization",
    slug: "banganga-river-hydrology-canal-optimization",
    category: "Irrigation",
    shortDescription: "Flow measurement and canal calibration to optimize the Banganga canal system.",
    fullDescription: "Hydrological monitoring and canal optimization including calibration of canal sections, flow measurement, headworks adjustments, and suggestions for improved water distribution efficiency.",
    image: "/image/20250528_104445.jpg",
    secondImage: "/image/20250528_104454.jpg",
    year: "2022",
    client: "Irrigation Department",
    location: "Kapilvastu",
    duration: "2 months (Magh 2079 – Falgun 2079)",
    scope: "Flow measurement, canal calibration, and operational improvement recommendations.",
    objectives: [
      "Measure flow at strategic portions of the canal system",
      "Analyze conveyance efficiency and major loss points",
      "Propose structural and operational interventions for improved distribution",
      "Prepare cost and implementation recommendations",
      "Provide monitoring guidelines"
    ]
  },
  {
    id: "37",
    title: "Shrawan Danda Landslide Mitigation and Monitoring",
    slug: "shrawan-danda-landslide-mitigation-monitoring",
    category: "Geohazard & Landslide",
    shortDescription: "Mitigation and monitoring plan for a major landslide on Shrawan Danda.",
    fullDescription: "Developed mitigation measures including slope stabilization, toe protection, surface drainage improvement, and a monitoring plan using inclinometers and piezometers, alongside DEM/orthomosaic mapping and community engagement.",
    image: "/image/20250529_122416.jpg",
    secondImage: "/image/20250529_123312.jpg",
    year: "2024",
    client: "Municipality",
    location: "Shrawan Danda",
    duration: "5 months (Jestha 2080 – Kartik 2080)",
    scope: "Mitigation design including instrumentation, stabilization works, and monitoring plans.",
    objectives: [
      "Carry out detailed landslide mapping and hazard zoning",
      "Design slope stabilization and toe protection measures",
      "Install monitoring instrumentation and prepare a monitoring schedule",
      "Engage the local community in mitigation planning",
      "Prepare final reports, drawings, and BOQs"
    ]
  },
  {
    id: "38",
    title: "Runoff Plot Establishment and Monitoring – Kulekhani Watershed",
    slug: "runoff-plot-kulekhani-watershed-establishment",
    category: "Watershed Management",
    shortDescription: "Establishment of runoff plots and monitoring network in the Kulekhani watershed.",
    fullDescription: "Implemented runoff plots with automated gauging and sediment samplers, established database and quality control protocols, and provided recommendations for scaling up watershed monitoring.",
    image: "/image/20250529_124316.jpg",
    secondImage: "/image/20250529_124524.jpg",
    year: "2024",
    client: "Watershed Management Project",
    location: "Kulekhani Watershed",
    duration: "6 months (Baisakh 2080 – Kartik 2080)",
    scope: "Runoff plot establishment with monitoring equipment and database systems for data management.",
    objectives: [
      "Establish standardized runoff plots with gauging stations",
      "Install sediment samplers and automated data loggers",
      "Create a centralized database for runoff data management",
      "Develop protocols for sampling and QA/QC",
      "Provide recommendations for upscaling monitoring across the watershed"
    ]
  },
  {
    id: "39",
    title: "Digital Mapping of Transport Infrastructure and Online Map for Panini Rural Municipality",
    slug: "digital-mapping-transport-panini-rm",
    category: "GIS & Mapping",
    shortDescription: "Road inventory and interactive online transport map for Panini RM.",
    fullDescription: "Carried out GPS-based road inventory, produced an online interactive map for stakeholder use, and developed maintenance planning tools.",
    image: "/image/20250529_124914.jpg",
    secondImage: "/image/20250529_124936.jpg",
    year: "2021",
    client: "Panini Rural Municipality",
    location: "Gulmi",
    duration: "2 months (Shrawan 2078 – Bhadra 2078)",
    scope: "Road inventory using GPS, creation of an online interactive map, and maintenance planning tools.",
    objectives: [
      "Carry out GPS-based inventory of transport assets",
      "Produce an interactive online map and data dashboard",
      "Identify immediate maintenance priorities",
      "Prepare a short-term maintenance plan",
      "Train local staff on map maintenance and data updates"
    ]
  },
  {
    id: "40",
    title: "Tinau River Feasibility and Master Plan for Flood Mitigation",
    slug: "tinau-river-feasibility-master-plan",
    category: "River Management",
    shortDescription: "Flood mitigation master plan using HEC-RAS for the Tinau River.",
    fullDescription: "Prepared feasibility, master plan and HEC-RAS modeling for a 40 km reach of Tinau River to propose structural and non-structural measures for flood mitigation, including polder options and improved drainage connections.",
    image: "/photos/40a.jpg",
    secondImage: "/photos/40b.jpg",
    year: "2024",
    client: "Provincial Government",
    location: "Tinau River Basin",
    duration: "8 months (Baisakh 2080 – Mangsir 2080)",
    scope: "HEC-RAS hydraulic modeling, design of flood mitigation measures and master planning for a 40 km reach.",
    objectives: [
      "Collect hydrological and topographic data for modeling",
      "Model flood extents for various return periods",
      "Identify structural and non-structural mitigation measures",
      "Propose a phased master plan and institutional arrangements",
      "Provide cost estimates and environmental assessment"
    ]
  },
  {
    id: "41",
    title: "Lamakhola Storage Dam Feasibility, Tulsipur",
    slug: "lamakhola-storage-dam-feasibility-tulsipur",
    category: "Water Resources",
    shortDescription: "Feasibility study for an earthen storage dam with lift irrigation.",
    fullDescription: "Topographic and hydrological survey, reservoir sizing, and earthen dam cross-section design integrated with lift irrigation provisions to supplement local water demand.",
    image: "/photos/41a.jpg",
    secondImage: "/photos/41b.jpg",
    year: "2021",
    client: "District Development Committee",
    location: "Tulsipur",
    duration: "5 months (Ashad 2078 – Kartik 2078)",
    scope: "Topographic survey, reservoir design, and earthen dam cross-sectioning for combined surface and lift irrigation.",
    objectives: [
      "Carry out topographic and bathymetric surveys",
      "Design earthen dam including seepage and stability checks",
      "Prepare lift irrigation concept and pump sizing",
      "Estimate construction and O&M costs",
      "Prepare feasibility and technical reports"
    ]
  },
  {
    id: "42",
    title: "Thori Groundwater Irrigation DPR, Parsa",
    slug: "thori-groundwater-irrigation-dpr-parsa",
    category: "Irrigation",
    shortDescription: "Groundwater-based irrigation project with deep tubewell designs.",
    fullDescription: "The DPR evaluated deep tubewell installations, groundwater balance, distribution networks, pump selection, and energy supply options for a large-scale groundwater irrigation scheme.",
    image: "/image/20250529_130052.jpg",
    secondImage: "/image/20250529_130058.jpg",
    year: "2025",
    client: "Groundwater Initiative",
    location: "Parsa",
    duration: "6 months (Baisakh 2082 – Mangsir 2082)",
    scope: "Deep tubewell design, distribution network, and groundwater balance assessment.",
    objectives: [
      "Assess groundwater potential and sustainability",
      "Design deep tubewell structures and pump houses",
      "Design distribution networks for irrigation",
      "Analyze energy requirements and propose renewable options",
      "Prepare DPR with implementation and O&M plans"
    ]
  },
  {
    id: "43",
    title: "System Efficiency Evaluation of Chanda Mohana Irrigation System",
    slug: "chanda-mohana-efficiency-evaluation",
    category: "Irrigation",
    shortDescription: "System efficiency and water audit for the Chanda Mohana irrigation system.",
    fullDescription: "Measured conveyance losses, infiltration, and application efficiency across the Chanda Mohana system and proposed operational and structural revisions to improve water use efficiency.",
    image: "/photos/43a.jpg",
    secondImage: "/photos/43b.jpg",
    year: "2025",
    client: "Irrigation Management Office",
    location: "District TBD",
    duration: "3 months (Magh 2082 – Chaitra 2082)",
    scope: "Field efficiency measurements, water audit, and recommendations to improve on-farm and conveyance efficiency.",
    objectives: [
      "Measure conveyance and on-farm application efficiencies",
      "Identify major loss components and propose corrective actions",
      "Recommend operational scheduling and rotational irrigation plans",
      "Estimate costs of proposed interventions",
      "Prepare final efficiency improvement report"
    ]
  },
  {
    id: "44",
    title: "Budhiya-Ramfal-Sunpokhari Lake Conservation Feasibility and Irrigation Linkage",
    slug: "budhiya-ramfal-sunpokhari-lake-conservation",
    category: "Water Resources",
    shortDescription: "Lake conservation feasibility with irrigation linkage and climate resilience.",
    fullDescription: "Feasibility for lake conservation integrated with irrigation and climate resilience measures, including community consultations and hydrological assessment to maintain lake water levels and biodiversity.",
    image: "/photos/44a.jpg",
    secondImage: "/photos/44b.jpg",
    year: "2024",
    client: "Municipality",
    location: "District TBD",
    duration: "4 months (Ashad 2080 – Kartik 2080)",
    scope: "Lake conservation planning with climate change assessment and irrigation linkage options.",
    objectives: [
      "Assess hydrology and propose conservation works to increase resilience",
      "Investigate possible irrigation linkage with the lake",
      "Propose ecological restoration measures and promote biodiversity",
      "Prepare cost estimates and project phasing",
      "Engage communities and design O&M plans"
    ]
  },
  {
    id: "45",
    title: "Bheri Corridor Community Infrastructure Master Plan",
    slug: "bheri-corridor-community-infrastructure-master-plan",
    category: "Planning",
    shortDescription: "Regional master plan for community infrastructure across five districts along Bheri corridor.",
    fullDescription: "A comprehensive corridor master plan covering irrigation, river training, water supply, electrification, and rural infrastructure integrated across Bheri corridor spanning five districts and proposing phased development and institutional frameworks.",
    image: "/photos/45a.png",
    secondImage: "/photos/45b.png",
    year: "2025",
    client: "Provincial Planning Commission",
    location: "Bheri Corridor (Multiple Districts)",
    duration: "12 months (Baisakh 2081 – Baisakh 2082)",
    scope: "Corridor-wide master planning for irrigation, river training, water supply, and electrification across multiple districts.",
    objectives: [
      "Assess corridor needs for irrigation, water supply and infrastructure",
      "Prepare phased development plan and cost estimates",
      "Recommend institutional frameworks for cross-district coordination",
      "Propose financing mechanisms and prioritize interventions",
      "Prepare final master plan document with maps and implementation schedule"
    ]
  },
  {
    id: "46",
    title: "River Protection Design and Supervision for Various Sites",
    slug: "river-protection-design-supervision-various",
    category: "River Management",
    shortDescription: "Engineering design and supervision of multiple river protection sites.",
    fullDescription: "Detailed engineering design and construction supervision for multiple river protection sites including revetments, spurs, and embankment reinforcements.",
    image: "/photos/46a.jpg",
    secondImage: "/photos/46b.jpg",
    year: "2022",
    client: "Local Government",
    location: "Various",
    duration: "6 months (Shrawan 2079 – Poush 2079)",
    scope: "Engineering design, tender documentation, and supervision of river protection works.",
    objectives: [
      "Prepare design drawings and specifications for protection works",
      "Provide supervision during construction and quality assurance",
      "Coordinate with stakeholders and local contractors",
      "Ensure environmental safeguards are implemented",
      "Prepare final completion reports and as-built drawings"
    ]
  },
  {
    id: "47",
    title: "Environmental Assessment (EIA/IEE) for Small Hydro and Irrigation Projects",
    slug: "eia-iee-small-hydro-irrigation-projects",
    category: "Environment",
    shortDescription: "EIA/IEE and EMP preparation for small hydro and irrigation projects.",
    fullDescription: "Conducted EIA and IEE studies for small hydropower and irrigation projects including baseline studies, environmental management plans, public consultations, and monitoring frameworks.",
    image: "/image/20250529_131547.jpg",
    secondImage: "/image/20250529_131552.jpg",
    year: "2021",
    client: "Project Developers",
    location: "Various",
    duration: "3 months (Baisakh 2078 – Ashadh 2078)",
    scope: "Baseline EIA/IEE studies, EMP and monitoring plan preparation.",
    objectives: [
      "Conduct baseline surveys (flora, fauna, water quality)",
      "Identify potential environmental impacts and propose mitigation",
      "Prepare Environmental Management Plan with monitoring indicators",
      "Facilitate public consultations and disclosure",
      "Produce final EIA/IEE and EMP documents"
    ]
  },
  {
    id: "48",
    title: "Irrigation Canal Rehabilitation Design and Supervision",
    slug: "irrigation-canal-rehabilitation-design-supervision",
    category: "Irrigation",
    shortDescription: "Rehabilitation, lining, and cross drainage improvement for aging irrigation canals.",
    fullDescription: "Detailed design and supervision of canal lining, cross-drainage structures, and intake refurbishment to reduce seepage and improve conveyance efficiency.",
    image: "/image/20250529_131905.jpg",
    secondImage: "/image/20250529_132407.jpg",
    year: "2020",
    client: "Irrigation Users Association",
    location: "Terai",
    duration: "6 months (Magh 2077 – Bhadra 2077)",
    scope: "Canal lining, cross drainage improvements, intake rehabilitation and supervision of works.",
    objectives: [
      "Assess existing canal conditions and losses",
      "Design lining and cross-drainage improvements",
      "Prepare tender documents and supervise construction",
      "Ensure quality and compliance with specifications",
      "Provide as-built drawings and final reporting"
    ]
  },
  {
    id: "49",
    title: "Baseline Social Survey for Community Water Supply",
    slug: "baseline-social-survey-community-water-supply",
    category: "Water Supply",
    shortDescription: "Household baseline social and gender survey for community water supply project.",
    fullDescription: "Conducted a comprehensive baseline household survey focusing on water use, gender roles, and local preferences for water supply design and implementation.",
    image: "/image/20250529_133046.jpg",
    secondImage: "/image/20250529_133056.jpg",
    year: "2019",
    client: "Water Supply Authority",
    location: "Rural Municipality",
    duration: "2 months (Chaitra 2076 – Baisakh 2077)",
    scope: "Household baseline survey, gender responsive needs assessment, and site reconnaissance.",
    objectives: [
      "Collect household-level water use and demand data",
      "Conduct gender analysis and identify vulnerable groups",
      "Provide site recommendations for water source selection",
      "Develop community engagement and awareness plans",
      "Prepare baseline survey report with data visualizations"
    ]
  },
  {
    id: "50",
    title: "Capacity Building: River Training and Irrigation Management",
    slug: "capacity-building-river-training-irrigation",
    category: "Training",
    shortDescription: "Workshops and field demonstrations for river training & irrigation management.",
    fullDescription: "A series of capacity building workshops and field demonstrations aimed at local engineers and technicians to improve river training design and irrigation management practices.",
    image: "/image/20250529_133326.jpg",
    secondImage: "/image/20250529_133335.jpg",
    year: "2022",
    client: "Training Institute",
    location: "Regional",
    duration: "1 month (Shrawan 2079)",
    scope: "Design and delivery of workshops, demonstrations, and capacity building materials for river training and irrigation management.",
    objectives: [
      "Deliver practical workshops on river training design",
      "Conduct field demonstrations of canal management",
      "Provide training materials and manuals",
      "Build local capacities for monitoring and maintenance",
      "Organize follow-up mentorship sessions"
    ]
  },
  {
    id: "51",
    title: "Design of Small Storage Reservoir and Distribution Network",
    slug: "small-storage-reservoir-distribution-design",
    category: "Water Resources",
    shortDescription: "Design of small storage reservoir and distribution network for irrigation.",
    fullDescription: "Detailed design and BOQ for a small storage reservoir, including inlet/outlet works, distribution pipelines, and on-farm irrigation systems to support community agriculture.",
    image: "/photos/51a.jpg",
    secondImage: "/photos/51b.jpg",
    year: "2023",
    client: "Local Government",
    location: "District TBD",
    duration: "6 months (Ashad 2080 – Kartik 2080)",
    scope: "Reservoir structural design, inlet/outlet design, and distribution network sizing.",
    objectives: [
      "Design reservoir geometry and stabilization measures",
      "Prepare structural details of inlet and outlet works",
      "Design distribution network and field-level irrigation plans",
      "Prepare BOQ, cost estimate and implementation schedule",
      "Provide O&M and institutional recommendations"
    ]
  },
  {
    id: "52",
    title: "Sediment Yield Assessment and Management for Reservoirs",
    slug: "sediment-yield-assessment-reservoirs",
    category: "Sediment Management",
    shortDescription: "Bathymetric surveys, sediment core sampling and management planning for reservoirs.",
    fullDescription: "Implemented bathymetric surveys, sediment core sampling, trap efficiency analysis, and designed sediment management strategies including dredging, silt flushing, and upstream catchment treatment.",
    image: "/image/20250529_134527.jpg",
    secondImage: "/image/40a.jpg",
    year: "2024",
    client: "Reservoir Management Authority",
    location: "Various Reservoirs",
    duration: "5 months (Magh 2080 – Baisakh 2080)",
    scope: "Bathymetric mapping, sediment core sampling, trap efficiency analysis, and sediment management plan.",
    objectives: [
      "Carry out bathymetric surveys and sediment core sampling",
      "Estimate sediment yield and trap efficiency",
      "Develop sediment management options (dredging/flushing)",
      "Propose upstream erosion control measures",
      "Prepare final report with implementation guidance"
    ]
  },
  {
    id: "53",
    title: "Design, Supervision and Maintenance Plan for Community Irrigation Systems",
    slug: "design-supervision-maintenance-community-irrigation",
    category: "Irrigation",
    shortDescription: "End-to-end design, supervision and maintenance plan to ensure sustainability of community irrigation systems.",
    fullDescription: "Provided detailed engineering design, construction supervision and a maintenance plan for community-managed irrigation systems to ensure long-term sustainability and equitable water distribution.",
    image: "/image/40b.jpg",
    secondImage: "/image/46a.jpg",
    year: "2023",
    client: "Community Water Users Association",
    location: "Multiple Sites",
    duration: "6 months (Ashad 2079 – Kartik 2079)",
    scope: "Design, supervision, and development of maintenance plans and institutional arrangements for community irrigation systems.",
    objectives: [
      "Provide detailed design and BOQ for community irrigation systems",
      "Supervise construction to ensure quality and compliance",
      "Develop maintenance plans and train community O&M teams",
      "Establish monitoring indicators and reporting formats",
      "Prepare handover documentation and as-built drawings"
    ]
  }
];

export const allProjects: ProjectData[] = [...majorProjects];

export function slugify(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export function getProjectBySlug(slug: string) {
  return allProjects.find(p => p.slug === slug);
}
