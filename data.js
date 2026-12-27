export const bio = [
  "Hello! I'm Nicolas Näpflin - a Bioinformatic researcher with experience in large-scale genomics and multi-omics data analysis projects. I am specialized in comparative genomics, NGS data processing and bioinformatic workflow management. I have experience in handling large datasets, collaborating with interdisciplinary teams and communicating results to scientific and non-specialist audiences.",
  "Outside the lab, I enjoy playing volleyball, running and boardgames.",
  "Thanks for visiting!",
];

export const socialLinks = [
  {
    id: "bluesky",
    label: "Bluesky",
    footerLabel: "Bluesky",
    url: "https://bsky.app/profile/nicolasnaepflin.bsky.social",
    icon: "images/bluesky-logo-bw.png",
    locations: ["sidebar", "contact", "footer"],
  },
  {
    id: "github",
    label: "GitHub",
    footerLabel: "github/nicolasnaepflin",
    url: "https://github.com/NicolasNaepflin",
    icon: "images/github-mark.png",
    locations: ["sidebar", "contact", "footer"],
  },
  {
    id: "eth",
    label: "ETH Zürich (Sunagawa Lab)",
    footerLabel: "ETH Zürich (Sunagawa Lab)",
    url: "https://micro.biol.ethz.ch/research/sunagawa.html",
    icon: "images/eth-logo.png",
    locations: ["contact"],
  },
  {
    id: "orcid",
    label: "ORCID",
    footerLabel: "ORCID",
    url: "https://orcid.org/0000-0001-6845-7400",
    icon: "images/orcid-logo.png",
    locations: ["sidebar", "contact", "footer"],
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    footerLabel: "LinkedIn",
    url: "https://www.linkedin.com/in/nicolas-näpflin-7b9942375",
    icon: "images/linkedin_logo.png",
    locations: ["sidebar", "contact", "footer"],
  },
];

// Preserved for optional future use; currently not rendered on the page.
export const skills = [
  { title: "Languages", skillName: "Python", color: "1", percentage: 95 },
  { title: "Languages", skillName: "R", color: "1", percentage: 85 },
  { title: "WorkflowManagement", skillName: "Snakemake", color: "5", percentage: 75 },
  { title: "WorkflowManagement", skillName: "NextFlow", color: "5", percentage: 75 },
  { title: "versionControl", skillName: "git", color: "2", percentage: 80 },
  { title: "Languages", skillName: "Bash", color: "1", percentage: 70 },
];

export const publications = [
  {
    title:
      "Gene-level analysis of core carbohydrate metabolism across the Enterobacteriaceae pan-genome",
    authorsShort: "N. Näpflin*, C. Schubert*, et al.",
    authorsFull: "Nicolas Näpflin*, Christopher Schubert* et al.",
    journalShort: "Commun Biol",
    journalFull: "Communications Biology",
    year: 2025,
    doi: "https://doi.org/10.1038/s42003-025-08640-5",
    image: "images/pangenome_paper_v2.webp",
    tags: ["pan-genome", "nutrient exploitation"],
  },
  {
    title:
      "Monosaccharides Drive Salmonella Gut Colonization in a Context-Dependent Manner",
    authorsShort: "C. Schubert, B. Nguyen, A. Sichert, N. Näpflin, et al.",
    authorsFull:
      "Christopher Schubert, Bidong D. Nguyen, Andreas Sichert, Nicolas Näpflin, et al.",
    journalShort: "Nat Commun",
    journalFull: "Nature Communications",
    year: 2025,
    doi: "https://doi.org/10.1038/s41467-025-56890-y",
    image: "images/monosaccharide_paper.webp",
    tags: ["bacterial infection", "bacteriology", "pathogens"],
  },
  {
    title:
      "Identification of gene targets regulated by the IclR-like regulator SL1344_3500 in Salmonella Typhimurium",
    authorsShort: "T. Andersen, N. Näpflin, et al.",
    authorsFull: "Thea B. Andersen, Nicolas Näpflin, et al.",
    journalShort: "J Bacteriol",
    journalFull: "Journal of Bacteriology",
    year: 2025,
    doi: "https://doi.org/10.1128/jb.00054-25",
    image: "images/lclr_paper.webp",
    tags: ["microbial pathogenesis", "metabolism", "gene regulation", "microbiota"],
  },
  {
    title:
      "The MicrobeAtlas database: Global trends and insights into Earth's microbial ecosystems",
    authorsShort:
      "J. Rodrigues*, J. Tackmann*, L. Malfertheiner, D. Patsch, E. Perez, N. Näpflin, et al.",
    authorsFull:
      "J. Rodrigues*, J. Tackmann*, L. Malfertheiner, D. Patsch, E. Perez, N. Näpflin, et al.",
    journalShort: "Cell",
    journalFull: "Cell",
    year: 2026,
    doi: "https://doi.org/10.1016/j.cell.2026.01.021",
    image: "images/mapdb_paper_2.webp",
    tags: [
      "microbial ecology",
      "global microbiome structure",
      "biogeography",
      "SSU rRNA marker gene",
    ],
  },
  {
    title:
      "Enhanced semantic classification of microbiome sample origins using Large Language Models (LLMs)",
    authorsShort: "D. Gaio, J. Tackmann, E. Perez, N. Näpflin, et al.",
    authorsFull: "D. Gaio, J. Tackmann, E. Perez, N. Näpflin, et al.",
    journalShort: "GigaScience",
    journalFull: "GigaScience",
    year: 2026,
    doi: "https://doi.org/10.1093/gigascience/giag015",
    image: "images/metadata_paper.webp",
    tags: ["text mining", "large language models", "metadata parsing"],
  },
  {
    title:
      "Non-canonical start codons confer context-dependent advantages in carbohydrate utilization for commensal E. coli in the murine gut",
    authorsShort: "Y. Cherrak, M. Salazar, N. Näpflin, et al.",
    authorsFull: "Yassine Cherrak, Miguel A. Salazar, Nicolas Näpflin, et al.",
    journalShort: "Nat Microbiol",
    journalFull: "Nature Microbiology",
    year: 2024,
    doi: "https://doi.org/10.1038/s41564-024-01775-x",
    image: "images/startcodon_paper.webp",
    tags: ["bacterial physiology", "microbial communities"],
  },
  {
    title:
      "In situ analysis of osmolyte mechanisms of proteome thermal stabilization",
    authorsShort: "M. Pepelnjak, B. Velten, N. Näpflin, et al.",
    authorsFull: "Monika Pepelnjak, Britta Velten, Nicolas Näpflin, et al.",
    journalShort: "Nat Chem Biol",
    journalFull: "Nature Chemical Biology",
    year: 2024,
    doi: "https://doi.org/10.1038/s41589-024-01568-7",
    image: "images/osmolyte_paper.webp",
    tags: [
      "Mass spectrometry",
      "Mechanism of action",
      "Protein aggregation",
      "Proteomics",
      "Small molecules",
    ],
  },
];

export const workExperience = [
  {
    title: "Bioinformatician",
    subtitle: "Institute of Microbiology, ETH Zürich",
    duration: "2026 - present",
    details: [
      "Analyse, integrate and visualise multi-omics data across collaborative microbiome research projects",
      "Develop and maintain reproducible bioinformatics workflows and support research data management",
      "Advise and train researchers in bioinformatics, study design and data interpretation",
    ],
    tags: [
      "Microbiome research",
      "Multi-omics",
      "Metagenomics",
      "Reproducible workflows",
      "Research data management",
      "Bioinformatics training",
    ],
    icon: "briefcase",
  },
];

export const education = [
  {
    title: "PhD in Systems Biology",
    subtitle: "Institute of Molecular Life Sciences, University of Zürich",
    duration: "2023 - 2026",
    details: [
      "Understanding shared functional traits of Enterobacteriaceae",
      "Exploring dynamics and mechanisms underlying the response of ESKAPE pathogens to antibiotics",
      "Collaborated with microbiologists, clinicians, and computational scientists on diverse interdisciplinary microbiome research projects",
    ],
    tags: [
      "Metagenomics",
      "Comparative genomics",
      "Microbial ecology",
      "Pan-genome analysis",
      "Antibiotic resistance",
      "Bacterial metabolism",
    ],
    icon: "graduation-cap",
  },
  {
    title: "MSc ETH Biology",
    duration: "2020 - 2022",
    subtitle: "Institute of Systems Biology, ETH Zürich",
    details: [
      "Master Thesis: Proteomic analysis of heat-stress in a cold-adapted bacterium",
      "Research project I: Evaluation of 16S rRNA gene reconstruction after PCR amplification",
      "Research project II: Effect of ATP on proteome-wide thermal stability",
    ],
    tags: [
      "LC-MS based Proteomics",
      "Microbiome composition and function",
      "Bioinformatics",
      "Data analysis",
      "Library preparation",
      "Sequencing data analysis",
    ],
    icon: "book",
  },
  {
    title: "BSc ETH Biology",
    duration: "2016 - 2020",
    subtitle: "Department of Biology, ETH Zürich",
    details: [],
    tags: [],
    icon: "book",
  },
];

export const otherProjects = [
  {
    title: "Marroni map of Zürich",
    duration: "2024",
    subtitle:
      "Map showing all public chestnut (swiss-german: Marroni) trees in Zürich",
    details: [],
    links: [{ label: "Visit map", url: "https://marronizueri.ch/" }],
    tags: [],
    icon: "tree",
  },
  {
    title: "Molecular Biology/ Computational Biology Wikipedia competition",
    duration: "since 2024",
    subtitle:
      "Co-chairing ISCB's Molecular Biology/ Computational Biology Wikipedia competition aiming to improve Wikipedia's coverage of any topic relating to ISCB's Bioinformatics Core Competencies.",
    details: [],
    links: [
      {
        label: "More information",
        url: "https://en.wikipedia.org/wiki/Wikipedia:WikiProject_Molecular_Biology/Computational_Biology/15th_ISCB_Student_Wikipedia_competition_announcement",
      },
    ],
    tags: [],
    icon: "w",
  },
  {
    title: "Co-founder and president of VBC Allset",
    duration: "05/2023 - present",
    subtitle:
      "Co-founded and elected president of a Zurich-based volleyball club that brings together young adults who share a passion for the sport.",
    details: [],
    links: [],
    tags: [],
    icon: "volleyball",
  },
];
