import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity,
  Atom,
  BarChart3,
  Beaker,
  BookOpen,
  Brain,
  Building2,
  ChevronRight,
  CircleDot,
  Cpu,
  Database,
  Dna,
  Download,
  ExternalLink,
  Link2,
  LineChart as LineChartIcon,
  Gauge,
  WandSparkles,
  Bot,
  FlaskRound,
  RefreshCw,
  Lightbulb,
  FileText,
  FlaskConical,
  GitBranch,
  Globe2,
  Layers3,
  Microscope,
  Moon,
  Network,
  Rocket,
  ShieldCheck,
  Sparkles,
  Sun,
  Target,
  Users,
  Workflow,
  Zap
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis
} from "recharts";
import { motion } from "framer-motion";
import "./styles.css";

const chartColors = [
  "#06b6d4",
  "#8b5cf6",
  "#f97316",
  "#22c55e",
  "#ec4899",
  "#eab308",
  "#14b8a6",
  "#ef4444"
];


type Aim = {
  id: string;
  title: string;
  question: string;
  description: string;
  methods: string[];
  outputs: string[];
  icon: React.ReactNode;
};

type Milestone = {
  year: string;
  focus: string;
  deliverables: string;
  maturity: number;
};

type AppLink = {
  title: string;
  summary: string;
  url: string;
  theme: string;
};

const appLinks: AppLink[] = [
  {
    title: "aAidea",
    summary: "Main website for scientific AI, generative biology, drug discovery, and translational research innovation.",
    url: "https://a-aidea.com",
    theme: "Company website"
  },
  {
    title: "aAidea Co-Scientist Studio",
    summary: "Agentic research studio for idea generation, hypothesis building, scientific strategy, and structured research workflows.",
    url: "https://aidea-co-scientist-studio.vercel.app/",
    theme: "AI co-scientist"
  },
  {
    title: "RepairMet Explorer",
    summary: "Interactive platform linking DNA repair, replication stress, cancer metabolism, and therapeutic vulnerability mapping.",
    url: "https://repairmet-explorer.vercel.app/",
    theme: "DNA repair and metabolism"
  },
  {
    title: "DNA Repair Inhibitor Studio",
    summary: "Scientific platform for DNA repair biology, inhibitor discovery, translational vulnerability analysis, and therapeutic prioritisation.",
    url: "https://dna-repair-inhibitor-studio.vercel.app/",
    theme: "Genome stability"
  },
  {
    title: "Protein Fit-Lock Studio",
    summary: "Visual platform for protein complementarity, molecular fit, shape matching, and interface reasoning.",
    url: "https://protein-fit-lock-studio.vercel.app/",
    theme: "Protein design"
  },
  {
    title: "Cancer Energy Systems Studio",
    summary: "Systems-level visualisation of tumour energy demand, metabolic pressure points, and therapeutic exploitation strategies.",
    url: "https://cancer-energy-systems-studio.vercel.app/",
    theme: "Cancer bioenergetics"
  },
  {
    title: "Neuroimmune Allergy Brain Repair Studio",
    summary: "Interactive platform connecting neuroimmune signalling, allergy biology, inflammation, and brain repair concepts.",
    url: "https://neuroimmune-allergy-brain-repair-st.vercel.app/",
    theme: "Neuroimmune biology"
  }
];

const aims: Aim[] = [
  {
    id: "aim1",
    title: "AI sequence-to-function modelling",
    question:
      "Can we predict how written DNA sequences alter cellular phenotype, repair capacity, metabolism, and stress resilience?",
    description:
      "This module develops predictive and generative models that connect coding sequence, regulatory architecture, codon usage, chromatin context, repair motifs, pathway structure, and cellular state.",
    methods: [
      "Genomic language models",
      "Graph neural networks",
      "Bayesian optimisation",
      "Active learning",
      "Explainable AI",
      "Multi-omics integration"
    ],
    outputs: [
      "Sequence-to-function predictors",
      "Interpretable design rules",
      "Benchmark datasets",
      "Uncertainty-aware biological design models"
    ],
    icon: <Brain />
  },
  {
    id: "aim2",
    title: "Programmable genome stability",
    question:
      "Can DNA repair, replication stress tolerance, and genome maintenance be treated as programmable design layers?",
    description:
      "This module designs synthetic systems that tune homologous recombination, fork protection, telomere maintenance, repair pathway choice, and long-term engineered genome stability.",
    methods: [
      "Repair pathway reporters",
      "Synthetic promoters",
      "CRISPR perturbation",
      "Pooled variant libraries",
      "Longitudinal stability assays",
      "Single-cell readouts"
    ],
    outputs: [
      "Repair-control modules",
      "Genome stability maps",
      "Stable engineered cell models",
      "Design rules for maintaining written genomes"
    ],
    icon: <ShieldCheck />
  },
  {
    id: "aim3",
    title: "Bioenergetic cellular design",
    question:
      "Can written DNA be designed with awareness of ATP cost, redox balance, mitochondrial state, and metabolic burden?",
    description:
      "This module integrates mitochondrial bioenergetics and metabolic modelling into generative biology, so engineered functions are evaluated for energetic feasibility and long-term robustness.",
    methods: [
      "ATP and NADH reporters",
      "Mitochondrial membrane potential assays",
      "Proteomics",
      "Metabolomics",
      "Flux analysis",
      "Energy-burden modelling"
    ],
    outputs: [
      "Energy-aware design metrics",
      "Metabolic burden predictors",
      "Bioenergetically resilient cell designs",
      "Mitochondrial-nuclear coordination models"
    ],
    icon: <Zap />
  },
  {
    id: "aim4",
    title: "Closed-loop design-build-test-learn platform",
    question:
      "Can AI, DNA synthesis, automation, sequencing, imaging, and high-throughput phenotyping be integrated into a self-improving biological design engine?",
    description:
      "This module builds the operational platform for iterative generative genome design, where models propose DNA, experiments test function, and learning improves the next design cycle.",
    methods: [
      "DNA synthesis",
      "Automation",
      "Flow cytometry",
      "Imaging",
      "Sequencing",
      "Model-guided experimental selection"
    ],
    outputs: [
      "DBTL pipeline",
      "Autonomous experiment prioritisation",
      "Reusable dashboards",
      "Collaborative design platform"
    ],
    icon: <Workflow />
  }
];

const roadmap: Milestone[] = [
  {
    year: "Years 1–2",
    focus: "Foundational datasets and model prototypes",
    deliverables:
      "Recruit core team, build reporter systems, curate datasets, develop first sequence-to-function models, establish pooled perturbation workflows.",
    maturity: 25
  },
  {
    year: "Years 3–4",
    focus: "Synthetic module design and DBTL scaling",
    deliverables:
      "Engineer repair-control modules, energy-aware regulatory designs, automated test cycles, active learning pipelines, and collaborative datasets.",
    maturity: 50
  },
  {
    year: "Years 5–6",
    focus: "Genome-aware cellular programmes",
    deliverables:
      "Integrate genome stability, metabolic burden, and phenotype prediction into multi-objective generative design frameworks.",
    maturity: 70
  },
  {
    year: "Years 7–10",
    focus: "Translation and genome-scale design principles",
    deliverables:
      "Apply design principles to therapeutic cell models, disease systems, robust biomanufacturing, and larger genome-writing collaborations.",
    maturity: 95
  }
];

const platformData = [
  { name: "AI Models", value: 92 },
  { name: "DNA Synthesis", value: 88 },
  { name: "Automation", value: 86 },
  { name: "Sequencing", value: 94 },
  { name: "Imaging", value: 84 },
  { name: "Proteomics", value: 80 },
  { name: "Metabolomics", value: 82 },
  { name: "Translation", value: 78 }
];

const impactData = [
  { domain: "Human health", impact: 95 },
  { domain: "Genome writing", impact: 90 },
  { domain: "Synthetic cells", impact: 84 },
  { domain: "Biomanufacturing", impact: 76 },
  { domain: "Agriculture", impact: 68 },
  { domain: "Clean energy", impact: 64 }
];

const modelProgressData = [
  { year: "Y1", prediction: 25, design: 15, automation: 20 },
  { year: "Y2", prediction: 42, design: 30, automation: 38 },
  { year: "Y3", prediction: 58, design: 50, automation: 55 },
  { year: "Y4", prediction: 70, design: 64, automation: 70 },
  { year: "Y5", prediction: 82, design: 78, automation: 84 },
  { year: "Y10", prediction: 96, design: 94, automation: 97 }
];

const collaborationData = [
  { group: "Genome synthesis", synergy: 95 },
  { group: "Cellular design", synergy: 90 },
  { group: "Autonomous labs", synergy: 92 },
  { group: "AI systems", synergy: 98 },
  { group: "Enzyme design", synergy: 78 },
  { group: "Translation", synergy: 88 }
];

const modelSandboxData = [
  { name: "Design A", stability: 88, energy: 75, function: 92, risk: 28 },
  { name: "Design B", stability: 70, energy: 88, function: 78, risk: 42 },
  { name: "Design C", stability: 95, energy: 68, function: 84, risk: 20 },
  { name: "Design D", stability: 76, energy: 94, function: 72, risk: 36 },
  { name: "Design E", stability: 84, energy: 83, function: 90, risk: 25 }
];

const omicsData = [
  { layer: "Genome", signal: 94, uncertainty: 22 },
  { layer: "Epigenome", signal: 76, uncertainty: 44 },
  { layer: "Transcriptome", signal: 90, uncertainty: 26 },
  { layer: "Proteome", signal: 82, uncertainty: 34 },
  { layer: "Metabolome", signal: 78, uncertainty: 38 },
  { layer: "Phenome", signal: 88, uncertainty: 28 }
];

const riskData = [
  { risk: "Mutation", current: 70, mitigated: 28 },
  { risk: "Silencing", current: 62, mitigated: 30 },
  { risk: "Burden", current: 76, mitigated: 34 },
  { risk: "Drift", current: 65, mitigated: 32 },
  { risk: "Off-target", current: 58, mitigated: 24 },
  { risk: "Instability", current: 80, mitigated: 35 }
];

const portfolioFitData = [
  { axis: "AI and ML", score: 94 },
  { axis: "DNA repair", score: 96 },
  { axis: "Bioenergetics", score: 91 },
  { axis: "Synthetic biology", score: 84 },
  { axis: "Software platforms", score: 93 },
  { axis: "Translation", score: 88 }
];

const throughputData = [
  { cycle: "Cycle 1", designs: 96, validated: 18, learned: 12 },
  { cycle: "Cycle 2", designs: 240, validated: 52, learned: 38 },
  { cycle: "Cycle 3", designs: 620, validated: 140, learned: 104 },
  { cycle: "Cycle 4", designs: 1480, validated: 360, learned: 285 },
  { cycle: "Cycle 5", designs: 3000, validated: 820, learned: 690 }
];

const translationReadinessData = [
  { domain: "Disease models", discovery: 88, translation: 78 },
  { domain: "Therapeutic cells", discovery: 82, translation: 72 },
  { domain: "Genome safety", discovery: 92, translation: 84 },
  { domain: "Metabolic design", discovery: 86, translation: 76 },
  { domain: "Biomanufacturing", discovery: 75, translation: 66 },
  { domain: "Sustainability", discovery: 68, translation: 58 }
];

const genAISimulationData = [
  { stage: "Prompt", confidence: 70, novelty: 80, evidence: 50 },
  { stage: "Generate", confidence: 76, novelty: 92, evidence: 58 },
  { stage: "Filter", confidence: 82, novelty: 78, evidence: 70 },
  { stage: "Rank", confidence: 88, novelty: 72, evidence: 82 },
  { stage: "Validate", confidence: 94, novelty: 66, evidence: 94 }
];

const genAIPipelineSteps = [
  {
    title: "1. Define the biological design goal",
    text: "State the desired function, such as improved genome stability, lower metabolic burden, stronger repair control, or stress-resilient cellular behaviour.",
    link: "https://aidea-co-scientist-studio.vercel.app/"
  },
  {
    title: "2. Generate candidate DNA programmes",
    text: "Use generative AI to propose promoters, coding variants, regulatory logic, pathway modules, and experimental hypotheses.",
    link: "https://www.ncbi.nlm.nih.gov/genome/"
  },
  {
    title: "3. Filter by biological constraints",
    text: "Remove designs with poor repair compatibility, high predicted burden, weak evidence, unstable motifs, or unclear cellular context.",
    link: "https://www.uniprot.org/"
  },
  {
    title: "4. Rank for function, stability, and energy",
    text: "Score candidates using predicted biological function, genome stability, ATP cost, redox pressure, and translational usefulness.",
    link: "https://www.ebi.ac.uk/chembl/"
  },
  {
    title: "5. Test and learn from experiments",
    text: "Use perturbation assays, sequencing, imaging, omics, and active learning to improve the next generation of designs.",
    link: "https://pubmed.ncbi.nlm.nih.gov/"
  }
];

const generativeAiWorkflow = [
  {
    step: "Predict",
    icon: "🧠",
    title: "Predict biological function",
    action: "Use AI models to predict how DNA, RNA, protein, regulatory, and pathway features may influence cellular phenotype.",
    link: "https://aidea-co-scientist-studio.vercel.app/"
  },
  {
    step: "Write",
    icon: "🧬",
    title: "Generate candidate DNA designs",
    action: "Use generative AI to propose promoters, coding variants, repair-control modules, metabolic circuits, or synthetic regulatory logic.",
    link: "https://www.ncbi.nlm.nih.gov/genome/"
  },
  {
    step: "Test",
    icon: "🔬",
    title: "Test designs experimentally",
    action: "Prioritise designs for synthesis, CRISPR editing, pooled screening, reporter assays, sequencing, imaging, flow cytometry, and metabolomics.",
    link: "https://pubmed.ncbi.nlm.nih.gov/"
  },
  {
    step: "Learn",
    icon: "📊",
    title: "Learn from experimental feedback",
    action: "Feed measured phenotype, uncertainty, failure modes, and multi-omics results back into the model using active learning.",
    link: "https://www.ebi.ac.uk/chembl/"
  },
  {
    step: "Translate",
    icon: "🚀",
    title: "Translate into useful platforms",
    action: "Convert validated design principles into disease models, therapeutic cell systems, bioenergetic platforms, and scientific software.",
    link: "https://a-aidea.com"
  }
];

const generativeAiSimulationData = [
  { round: "Round 1", candidates: 120, predicted: 42, validated: 8, learned: 5 },
  { round: "Round 2", candidates: 360, predicted: 128, validated: 26, learned: 19 },
  { round: "Round 3", candidates: 900, predicted: 315, validated: 80, learned: 61 },
  { round: "Round 4", candidates: 1800, predicted: 720, validated: 210, learned: 172 },
  { round: "Round 5", candidates: 3200, predicted: 1450, validated: 510, learned: 430 }
];

const knowledgeLinks = [
  {
    title: "aAidea main website",
    url: "https://a-aidea.com",
    summary: "Main hub for aAidea scientific AI, translational research, and portfolio platforms."
  },
  {
    title: "aAidea Co-Scientist Studio",
    url: "https://aidea-co-scientist-studio.vercel.app/",
    summary: "AI co-scientist platform for hypothesis generation, research planning, and scientific workflows."
  },
  {
    title: "RepairMet Explorer",
    url: "https://repairmet-explorer.vercel.app/",
    summary: "DNA repair, replication stress, metabolism, and therapeutic vulnerability explorer."
  },
  {
    title: "DNA Repair Inhibitor Studio",
    url: "https://dna-repair-inhibitor-studio.vercel.app/",
    summary: "DNA repair biology and inhibitor discovery platform."
  },
  {
    title: "Protein Fit-Lock Studio",
    url: "https://protein-fit-lock-studio.vercel.app/",
    summary: "Protein interface, shape complementarity, and molecular recognition platform."
  },
  {
    title: "Cancer Energy Systems Studio",
    url: "https://cancer-energy-systems-studio.vercel.app/",
    summary: "Tumour metabolism, energy demand, and systems-level therapeutic strategy platform."
  },
  {
    title: "PubMed",
    url: "https://pubmed.ncbi.nlm.nih.gov/",
    summary: "Biomedical literature search for peer-reviewed, PubMed-indexed scientific evidence."
  },
  {
    title: "NCBI Genome",
    url: "https://www.ncbi.nlm.nih.gov/genome/",
    summary: "Genome resources for sequence, annotation, comparative biology, and functional genomics."
  },
  {
    title: "AlphaFold Protein Structure Database",
    url: "https://alphafold.ebi.ac.uk/",
    summary: "Predicted protein structures useful for molecular design and protein function interpretation."
  },
  {
    title: "ChEMBL",
    url: "https://www.ebi.ac.uk/chembl/",
    summary: "Bioactivity database for drug discovery, molecular screening, and target-ligand modelling."
  },
  {
    title: "UniProt",
    url: "https://www.uniprot.org/",
    summary: "Protein sequence, function, annotation, pathway, and disease association resource."
  },
  {
    title: "KEGG",
    url: "https://www.genome.jp/kegg/",
    summary: "Pathway, metabolism, disease, and systems biology database."
  }
];

function App() {
  const [dark, setDark] = useState(true);
  const [selectedAim, setSelectedAim] = useState<Aim>(aims[0]);
  const [activeModule, setActiveModule] = useState("vision");
  const [designFunction, setDesignFunction] = useState(82);
  const [designStability, setDesignStability] = useState(78);
  const [designEnergy, setDesignEnergy] = useState(74);
  const [modelCreativity, setModelCreativity] = useState(72);
  const [evidenceWeight, setEvidenceWeight] = useState(84);
  const [experimentalFeedback, setExperimentalFeedback] = useState(68);

  const researchScore = useMemo(() => {
    const base = platformData.reduce((sum, x) => sum + x.value, 0) / platformData.length;
    return Math.round(base);
  }, []);

  const readinessScore = Math.round((designFunction + designStability + designEnergy) / 3);
  const generativeAiScore = Math.round((modelCreativity * 0.3) + (evidenceWeight * 0.35) + (experimentalFeedback * 0.35));

  const downloadStatement = () => {
    const text = `
aAidea Generative Genome Design Studio

Central Question:
Can predictive and generative models design DNA sequences capable of programming stable, energy-aware, stress-resilient, and therapeutically useful biological systems?

Modules:
1. AI sequence-to-function modelling.
2. Programmable genome stability.
3. Bioenergetic cellular design.
4. Closed-loop design-build-test-learn platform.
5. Generative AI simulation for predict-write-test-learn-translate workflows.
6. Multi-omics engine.
7. Risk and safety dashboard.
8. Translation canvas.
9. aAidea app ecosystem.

Website:
https://a-aidea.com
    `.trim();

    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const href = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = href;
    a.download = "aAidea_Generative_Genome_Design_Summary.txt";
    a.click();
    URL.revokeObjectURL(href);
  };

  return (
    <main className={dark ? "app dark" : "app light"}>
      <div className="background-orb orb-one" />
      <div className="background-orb orb-two" />
      <div className="background-orb orb-three" />
      <div className="background-grid" />

      <header className="hero">
        <nav className="nav">
          <a className="brand link-brand" href="https://a-aidea.com" target="_blank" rel="noreferrer">
            <div className="brand-icon">
              <Dna />
            </div>
            <div>
              <strong>aAidea Generative Genome Design Studio</strong>
              <span>AI-guided genome stability, bioenergetics, and cellular design</span>
            </div>
          </a>

          <div className="nav-actions">
            <a className="ghost-button" href="https://a-aidea.com" target="_blank" rel="noreferrer">
              <Globe2 size={18} />
              aAidea website
            </a>
            <button onClick={downloadStatement} className="ghost-button">
              <Download size={18} />
              Export summary
            </button>
            <button onClick={() => setDark(!dark)} className="theme-button">
              {dark ? <Sun size={18} /> : <Moon size={18} />}
              {dark ? "Light" : "Dark"}
            </button>
          </div>
        </nav>

        <section className="hero-grid">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="eyebrow">
              <Sparkles size={18} />
              aAidea generative biology platform
            </div>

            <h1>
              From DNA sequence to engineered cellular function.
            </h1>

            <p className="hero-text">
              An interactive research studio for designing DNA programmes that connect
              AI, genome stability, bioenergetics, multi-omics, automation, disease biology,
              and translational cellular engineering.
            </p>

            <div className="hero-buttons">
              <button onClick={() => setActiveModule("aims")} className="primary-button">
                Explore research modules
                <ChevronRight size={18} />
              </button>
              <button onClick={() => setActiveModule("ecosystem")} className="secondary-button">
                View aAidea app ecosystem
              </button>
              <button onClick={() => setActiveModule("advanced")} className="secondary-button">
                Advanced analytics
              </button>
              <button onClick={() => setActiveModule("genai")} className="secondary-button">
                Generative AI simulation
              </button>
              <button onClick={() => setActiveModule("links")} className="secondary-button">
                Open knowledge links
              </button>
            </div>

            <div className="metric-row">
              <Metric label="Programme horizon" value="5–10 years" />
              <Metric label="Interactive modules" value="12" />
              <Metric label="Platform readiness" value={`${researchScore}%`} />
            </div>
          </motion.div>

          <motion.div
            className="hero-card"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <AnimatedGenomeVisual />
            <h3>Central design challenge</h3>
            <p>
              Learn what DNA to write, how to test its function, and how to keep engineered
              cells stable, energy-aware, and useful across real biological contexts.
            </p>
            <div className="tag-cloud">
              <span>DNA writing</span>
              <span>AI design</span>
              <span>Genome stability</span>
              <span>Bioenergetics</span>
              <span>Automation</span>
              <span>Translation</span>
            </div>
          </motion.div>
        </section>
      </header>

      <section className="module-tabs">
        {[
          ["vision", "Vision", Rocket],
          ["aims", "Aims", Target],
          ["dbtl", "DBTL", Workflow],
          ["omics", "Multi-omics", Database],
          ["simulator", "Design Simulator", Activity],
          ["genai", "Generative AI Simulation", Bot],
          ["safety", "Risk", ShieldCheck],
          ["analytics", "Analytics", BarChart3],
          ["advanced", "Advanced Analytics", LineChartIcon],
          ["links", "Knowledge Links", Link2],
          ["resources", "Resources", Building2],
          ["collab", "Collaborations", Users],
          ["translation", "Translation", Beaker],
          ["ecosystem", "Apps", Globe2],
          ["roadmap", "Roadmap", GitBranch],
          ["statement", "Statement", FileText]
        ].map(([id, label, Icon]) => (
          <button
            key={id as string}
            onClick={() => setActiveModule(id as string)}
            className={activeModule === id ? "tab active" : "tab"}
          >
            <Icon size={18} />
            {label}
          </button>
        ))}
      </section>

      {activeModule === "vision" && <Vision />}
      {activeModule === "aims" && (
        <Aims selectedAim={selectedAim} setSelectedAim={setSelectedAim} />
      )}
      {activeModule === "dbtl" && <DBTL />}
      {activeModule === "omics" && <MultiOmics />}
      {activeModule === "simulator" && (
        <Simulator
          designFunction={designFunction}
          setDesignFunction={setDesignFunction}
          designStability={designStability}
          setDesignStability={setDesignStability}
          designEnergy={designEnergy}
          setDesignEnergy={setDesignEnergy}
          readinessScore={readinessScore}
        />
      )}
      {activeModule === "genai" && (
        <GenerativeAISimulation
          modelCreativity={modelCreativity}
          setModelCreativity={setModelCreativity}
          evidenceWeight={evidenceWeight}
          setEvidenceWeight={setEvidenceWeight}
          experimentalFeedback={experimentalFeedback}
          setExperimentalFeedback={setExperimentalFeedback}
          generativeAiScore={generativeAiScore}
        />
      )}
      {activeModule === "genai" && <GenerativeAISimulation />}
      {activeModule === "genlab" && <GenerativeSimulationLab />}
      {activeModule === "safety" && <Safety />}
      {activeModule === "analytics" && <Analytics />}
      {activeModule === "advanced" && <AdvancedAnalytics />}
      {activeModule === "links" && <KnowledgeLinks />}
      {activeModule === "resources" && <Resources />}
      {activeModule === "collab" && <Collaborations />}
      {activeModule === "translation" && <Translation />}
      {activeModule === "ecosystem" && <Ecosystem />}
      {activeModule === "roadmap" && <Roadmap />}
      {activeModule === "statement" && <Statement />}

      <footer className="footer">
        <p>
          Research programme concept: Generative genome design for programmable
          genome stability, bioenergetics, and therapeutic cellular function.
        </p>
        <p>
          Powered by <a href="https://a-aidea.com" target="_blank" rel="noreferrer">aAidea</a>.
          Explore related platforms:
          <a href="https://repairmet-explorer.vercel.app/" target="_blank" rel="noreferrer"> RepairMet Explorer</a>,
          <a href="https://dna-repair-inhibitor-studio.vercel.app/" target="_blank" rel="noreferrer"> DNA Repair Inhibitor Studio</a>,
          <a href="https://protein-fit-lock-studio.vercel.app/" target="_blank" rel="noreferrer"> Protein Fit-Lock Studio</a>,
          <a href="https://neuroimmune-allergy-brain-repair-st.vercel.app/" target="_blank" rel="noreferrer"> Neuroimmune Allergy Brain Repair Studio</a>,
          <a href="https://aidea-co-scientist-studio.vercel.app/" target="_blank" rel="noreferrer"> aAidea Co-Scientist Studio</a>,
          <a href="https://cancer-energy-systems-studio.vercel.app/" target="_blank" rel="noreferrer"> Cancer Energy Systems Studio</a>.
        </p>
      </footer>
    </main>
  );
}

function AnimatedGenomeVisual() {
  return (
    <div className="genome-stage">
      <div className="orbit orbit-a" />
      <div className="orbit orbit-b" />
      <div className="orbit orbit-c" />
      <div className="nucleus">
        <Dna />
      </div>
      {["AI", "DNA", "ATP", "Repair", "Omics", "Cells"].map((label, i) => (
        <span key={label} className={`particle p-${i}`}>{label}</span>
      ))}
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="metric">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

function Panel({
  children,
  className = ""
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <section className={`panel ${className}`}>{children}</section>;
}

function SectionTitle({
  icon,
  eyebrow,
  title,
  text
}: {
  icon: React.ReactNode;
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <div className="section-title">
      <div className="eyebrow">
        {icon}
        {eyebrow}
      </div>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}

function Vision() {
  return (
    <Panel>
      <SectionTitle
        icon={<Rocket />}
        eyebrow="Strategic vision"
        title="A genome-aware design studio for written biology"
        text="The platform converts molecular understanding into predictive biological engineering, connecting DNA sequence, cellular state, energetic cost, and long-term stability."
      />

      <div className="three-grid">
        <InfoCard
          icon={<Dna />}
          title="What DNA should be written?"
          text="Use generative AI, regulatory logic, and pathway-aware modelling to propose DNA sequences and modules with predicted biological function."
        />
        <InfoCard
          icon={<ShieldCheck />}
          title="Will the written genome remain stable?"
          text="Treat DNA repair, replication stress, telomere biology, and genome maintenance as design constraints rather than afterthoughts."
        />
        <InfoCard
          icon={<Zap />}
          title="Can the cell sustain the design?"
          text="Model ATP cost, redox state, mitochondrial function, metabolic burden, and stress resilience as core parameters of engineered biology."
        />
      </div>

      <div className="workflow-road">
        {generativeAiWorkflow.map((item, index) => (
          <button
            key={item.step}
            onClick={() => window.open(item.link, "_blank")}
            className={`workflow-step step-tone-${index}`}
            title={item.action}
          >
            <span className="workflow-number">{index + 1}</span>
            <span className="workflow-emoji">{item.icon}</span>
            <strong>{item.step}</strong>
            <small>{item.title}</small>
          </button>
        ))}
      </div>

      <div className="statement-box">
        <h3>Platform mission</h3>
        <p>
          To build AI-guided, experimentally validated models that design DNA programmes
          capable of producing predictable, stable, energy-aware, and therapeutically useful
          cellular behaviours.
        </p>
      </div>
    </Panel>
  );
}

function InfoCard({
  icon,
  title,
  text
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <motion.div className="info-card" whileHover={{ y: -6, rotate: -0.4 }}>
      <div className="info-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </motion.div>
  );
}

function Aims({
  selectedAim,
  setSelectedAim
}: {
  selectedAim: Aim;
  setSelectedAim: (aim: Aim) => void;
}) {
  return (
    <Panel>
      <SectionTitle
        icon={<Target />}
        eyebrow="Research architecture"
        title="Four integrated research modules"
        text="Each module contributes to a closed-loop platform for moving from DNA design to validated cellular function."
      />

      <div className="aim-layout">
        <div className="aim-list">
          {aims.map((aim) => (
            <button
              key={aim.id}
              onClick={() => setSelectedAim(aim)}
              className={selectedAim.id === aim.id ? "aim-button selected" : "aim-button"}
            >
              <span>{aim.icon}</span>
              <strong>{aim.title}</strong>
            </button>
          ))}
        </div>

        <motion.div
          key={selectedAim.id}
          className="aim-detail"
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="aim-detail-icon">{selectedAim.icon}</div>
          <h3>{selectedAim.title}</h3>
          <h4>{selectedAim.question}</h4>
          <p>{selectedAim.description}</p>

          <div className="two-grid">
            <div>
              <h5>Methods</h5>
              <ul>
                {selectedAim.methods.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
            <div>
              <h5>Outputs</h5>
              <ul>
                {selectedAim.outputs.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </Panel>
  );
}

function DBTL() {
  const [running, setRunning] = useState(false);
  const [cycle, setCycle] = useState(0);
  const [selectedDesign, setSelectedDesign] = useState(0);

  const steps = [
    {
      title: "Design",
      text: "Generative models propose DNA sequences, regulatory modules, repair-control systems, and energy-aware cellular programmes.",
      colour: chartColors[0]
    },
    {
      title: "Build",
      text: "DNA synthesis, genome editing, pooled libraries, and targeted integration construct the candidate designs.",
      colour: chartColors[1]
    },
    {
      title: "Test",
      text: "Sequencing, imaging, flow cytometry, metabolomics, proteomics, and reporter assays measure biological performance.",
      colour: chartColors[2]
    },
    {
      title: "Learn",
      text: "Active learning updates the models, quantifies uncertainty, and selects the next highest-value experiments.",
      colour: chartColors[3]
    }
  ];

  const demoDesigns = useMemo(() => {
    return [
      {
        name: "Repair-stable regulatory cassette",
        sequence: "ATG-CGA-TTC-GGC-AAG-TGA",
        goal: "Improve controlled DNA repair activation",
        function: 86 + cycle * 2,
        stability: 80 + cycle * 3,
        evidence: 72 + cycle * 4,
        uncertainty: Math.max(8, 42 - cycle * 6)
      },
      {
        name: "Energy-aware expression module",
        sequence: "ATG-GCT-ACC-TTA-CGG-TAA",
        goal: "Reduce ATP and proteostasis burden",
        function: 78 + cycle * 3,
        stability: 76 + cycle * 2,
        evidence: 70 + cycle * 3,
        uncertainty: Math.max(10, 48 - cycle * 5)
      },
      {
        name: "Stress-responsive feedback circuit",
        sequence: "ATG-TAC-GGA-CTG-AAC-TAG",
        goal: "Suppress expression during metabolic stress",
        function: 82 + cycle * 2,
        stability: 74 + cycle * 3,
        evidence: 68 + cycle * 4,
        uncertainty: Math.max(12, 52 - cycle * 7)
      }
    ].map((d) => ({
      ...d,
      total: Math.round(d.function * 0.32 + d.stability * 0.28 + d.evidence * 0.25 + (100 - d.uncertainty) * 0.15)
    }));
  }, [cycle]);

  const activeDesign = demoDesigns[selectedDesign];

  const cycleData = Array.from({ length: cycle + 1 }, (_, i) => ({
    cycle: `Cycle ${i}`,
    prediction: Math.min(98, 55 + i * 9),
    validation: Math.min(96, 44 + i * 10),
    uncertainty: Math.max(8, 52 - i * 7),
    designs: 100 + i * 220
  }));

  const runDemo = () => {
    setRunning(true);
    setCycle(0);
    let i = 0;
    const timer = window.setInterval(() => {
      i += 1;
      setCycle(i);
      setSelectedDesign(i % 3);
      if (i >= 5) {
        window.clearInterval(timer);
        setRunning(false);
      }
    }, 1100);
  };

  const resetDemo = () => {
    setRunning(false);
    setCycle(0);
    setSelectedDesign(0);
  };

  const exportDemo = () => {
    const report = [
      "aAidea Design-Build-Test-Learn Demo Report",
      "",
      `Current cycle: ${cycle}`,
      `Active design: ${activeDesign.name}`,
      `Sequence mock-up: ${activeDesign.sequence}`,
      `Goal: ${activeDesign.goal}`,
      `Function score: ${activeDesign.function}`,
      `Stability score: ${activeDesign.stability}`,
      `Evidence score: ${activeDesign.evidence}`,
      `Uncertainty: ${activeDesign.uncertainty}`,
      `Total score: ${activeDesign.total}`,
      "",
      "Interpretation:",
      "Each loop improves prediction and validation while reducing uncertainty. Designs that balance biological function, genome stability, evidence, and low uncertainty move forward to translation."
    ].join("\n");

    const blob = new Blob([report], { type: "text/plain;charset=utf-8" });
    const href = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = href;
    a.download = "aAidea_DBTL_Demo_Report.txt";
    a.click();
    URL.revokeObjectURL(href);
  };

  return (
    <Panel>
      <SectionTitle
        icon={<Workflow />}
        eyebrow="Closed-loop biology"
        title="Live design-build-test-learn demo"
        text="Run an animated simulation showing how generative AI proposes DNA designs, builds candidates, tests them, learns from results, and improves the next design cycle."
      />

      <div className="demo-control-row">
        <button className="primary-button" onClick={runDemo} disabled={running}>
          {running ? "Demo running..." : "Run live demo"}
        </button>
        <button className="secondary-button" onClick={resetDemo}>
          Reset demo
        </button>
        <button className="secondary-button" onClick={exportDemo}>
          Export demo report
        </button>
        <button className="secondary-button" onClick={() => window.open("https://aidea-co-scientist-studio.vercel.app/", "_blank")}>
          Open Co-Scientist Studio
        </button>
      </div>

      <div className="dbtl-live-stage">
        <div className="animated-dbtl-orbit">
          <div className="dbtl-core">
            <strong>Cycle {cycle}</strong>
            <span>{running ? "Learning..." : "Ready"}</span>
          </div>
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              className={`dbtl-orbit-node dbtl-node-${i} ${cycle % 4 === i && running ? "active" : ""}`}
              animate={{
                scale: cycle % 4 === i && running ? 1.12 : 1,
                boxShadow: cycle % 4 === i && running ? `0 0 36px ${step.colour}` : "0 18px 50px rgba(0,0,0,0.18)"
              }}
              style={{ borderColor: step.colour }}
            >
              <strong>{step.title}</strong>
              <span>{step.text}</span>
            </motion.div>
          ))}
          {Array.from({ length: 22 }).map((_, i) => (
            <span key={i} className={`dbtl-particle dbtl-particle-${i % 6}`} />
          ))}
        </div>

        <div className="dbtl-live-output">
          <h3>Active generated design</h3>
          <div className="sequence-strip">
            {activeDesign.sequence.split("-").map((codon, i) => (
              <motion.span
                key={`${codon}-${i}-${cycle}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                {codon}
              </motion.span>
            ))}
          </div>
          <h4>{activeDesign.name}</h4>
          <p>{activeDesign.goal}</p>

          <div className="live-score-grid">
            <div><strong>{activeDesign.function}%</strong><span>Function</span></div>
            <div><strong>{activeDesign.stability}%</strong><span>Stability</span></div>
            <div><strong>{activeDesign.evidence}%</strong><span>Evidence</span></div>
            <div><strong>{activeDesign.uncertainty}%</strong><span>Uncertainty</span></div>
          </div>

          <div className="readiness-gauge compact-gauge">
            <strong>{activeDesign.total}%</strong>
            <span>Current design score</span>
          </div>
        </div>
      </div>

      <div className="dbtl-loop">
        {steps.map((step, i) => (
          <motion.div
            key={step.title}
            className={`dbtl-step ${cycle % 4 === i && running ? "step-active" : ""}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            style={{ borderColor: step.colour }}
          >
            <div className="step-number">{i + 1}</div>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </motion.div>
        ))}
      </div>

      <div className="chart-grid">
        <div className="chart-card">
          <h3>Learning curve during live demo</h3>
          <ResponsiveContainer width="100%" height={330}>
            <LineChart data={cycleData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
              <XAxis dataKey="cycle" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="prediction" stroke={chartColors[0]} strokeWidth={3} dot={{ r: 5, fill: chartColors[0] }} />
              <Line type="monotone" dataKey="validation" stroke={chartColors[3]} strokeWidth={3} dot={{ r: 5, fill: chartColors[3] }} />
              <Line type="monotone" dataKey="uncertainty" stroke={chartColors[7]} strokeWidth={3} dot={{ r: 5, fill: chartColors[7] }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Current candidate comparison</h3>
          <ResponsiveContainer width="100%" height={330}>
            <BarChart data={demoDesigns}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="function" fill={chartColors[0]} opacity={0.78} />
              <Bar dataKey="stability" fill={chartColors[3]} opacity={0.78} />
              <Bar dataKey="evidence" fill={chartColors[1]} opacity={0.78} />
              <Bar dataKey="total" fill={chartColors[4]} opacity={0.88} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="flow-line">
        AI models → DNA synthesis → cellular construction → high-dimensional phenotype → active learning → improved design
      </div>
    </Panel>
  );
}

function MultiOmics() {
  return (
    <Panel>
      <SectionTitle
        icon={<Database />}
        eyebrow="Multi-omics intelligence"
        title="Connect genome, epigenome, transcriptome, proteome, metabolome, and phenotype"
        text="This module shows how aAidea can integrate multi-layer biological evidence into one design and decision platform."
      />

      <div className="chart-grid">
        <div className="chart-card">
          <h3>Multi-omics signal and uncertainty</h3>
          <ResponsiveContainer width="100%" height={320}>
            <ComposedChart data={omicsData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
              <XAxis dataKey="layer" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="signal" fill={chartColors[0]} opacity={0.72} />
              <Line type="monotone" dataKey="uncertainty" stroke={chartColors[4]} strokeWidth={3} dot={{ r: 5, fill: chartColors[4] }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="omics-map">
          {omicsData.map((item, i) => (
            <motion.div
              className="omics-node"
              key={item.layer}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.07 }}
            >
              <CircleDot />
              <strong>{item.layer}</strong>
              <span>Signal {item.signal}%</span>
            </motion.div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

function Simulator({
  designFunction,
  setDesignFunction,
  designStability,
  setDesignStability,
  designEnergy,
  setDesignEnergy,
  readinessScore
}: {
  designFunction: number;
  setDesignFunction: (v: number) => void;
  designStability: number;
  setDesignStability: (v: number) => void;
  designEnergy: number;
  setDesignEnergy: (v: number) => void;
  readinessScore: number;
}) {
  const customData = [
    { metric: "Function", value: designFunction },
    { metric: "Stability", value: designStability },
    { metric: "Energy", value: designEnergy },
    { metric: "Readiness", value: readinessScore }
  ];

  return (
    <Panel>
      <SectionTitle
        icon={<Activity />}
        eyebrow="Interactive design sandbox"
        title="Tune biological design priorities"
        text="Use the sliders to simulate how function, genome stability, and bioenergetic sustainability shape the readiness of a synthetic DNA programme."
      />

      <div className="simulator-layout">
        <div className="slider-card">
          <Slider label="Predicted biological function" value={designFunction} setValue={setDesignFunction} />
          <Slider label="Genome stability and repair control" value={designStability} setValue={setDesignStability} />
          <Slider label="Bioenergetic sustainability" value={designEnergy} setValue={setDesignEnergy} />

          <div className="readiness-gauge">
            <strong>{readinessScore}%</strong>
            <span>Design readiness score</span>
          </div>
        </div>

        <div className="chart-card">
          <h3>Current design balance</h3>
          <ResponsiveContainer width="100%" height={320}>
            <RadarChart data={customData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="metric" />
              <PolarRadiusAxis />
              <Radar dataKey="value" fill={chartColors[4]} fillOpacity={0.28} stroke={chartColors[2]} strokeWidth={3} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card wide">
          <h3>Candidate design landscape</h3>
          <ResponsiveContainer width="100%" height={340}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
              <XAxis dataKey="stability" name="Stability" />
              <YAxis dataKey="energy" name="Energy" />
              <ZAxis dataKey="function" range={[90, 420]} name="Function" />
              <Tooltip cursor={{ strokeDasharray: "3 3" }} />
              <Scatter name="Designs" data={modelSandboxData} fill={chartColors[5]} />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Panel>
  );
}

function Slider({
  label,
  value,
  setValue
}: {
  label: string;
  value: number;
  setValue: (v: number) => void;
}) {
  return (
    <label className="slider-row">
      <span>{label}</span>
      <strong>{value}%</strong>
      <input
        type="range"
        min="0"
        max="100"
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
      />
    </label>
  );
}



function GenerativeAISimulation() {
  const [goal, setGoal] = useState("Design a DNA programme that improves genome stability while reducing metabolic burden in engineered mammalian cells.");
  const [organism, setOrganism] = useState("Mammalian cells");
  const [constraint, setConstraint] = useState("High genome stability, low ATP burden, strong biological evidence");
  const [creativity, setCreativity] = useState(62);
  const [evidence, setEvidence] = useState(82);
  const [stability, setStability] = useState(78);
  const [generated, setGenerated] = useState(false);

  const candidates = useMemo(() => {
    const base = [
      {
        name: "Repair-stable regulatory module",
        design: "Synthetic promoter and enhancer logic tuned to activate homologous recombination support only under replication stress.",
        rationale: "Balances repair activation with reduced risk of chronic DNA damage signalling.",
        functionScore: 84 + Math.round(creativity * 0.06),
        evidenceScore: evidence,
        stabilityScore: stability + 6,
        burdenScore: 100 - Math.round(creativity * 0.22)
      },
      {
        name: "Energy-aware coding variant set",
        design: "Codon-optimised repair-support cassette with reduced translation burden and controlled expression timing.",
        rationale: "Improves protein availability while limiting unnecessary ATP and proteostasis cost.",
        functionScore: 78 + Math.round(creativity * 0.08),
        evidenceScore: evidence - 4,
        stabilityScore: stability,
        burdenScore: 86
      },
      {
        name: "Stress-resilience feedback circuit",
        design: "DNA damage and redox-responsive synthetic feedback loop that suppresses expression when metabolic stress rises.",
        rationale: "Prevents engineered designs from exhausting cellular energy during stress.",
        functionScore: 80 + Math.round(creativity * 0.07),
        evidenceScore: evidence - 8,
        stabilityScore: stability - 5,
        burdenScore: 82
      },
      {
        name: "Genome-safe landing-pad strategy",
        design: "Targeted integration into a validated safe-harbour locus with insulator elements and longitudinal stability tracking.",
        rationale: "Reduces positional effects, silencing, insertional disruption, and unpredictable expression.",
        functionScore: 76,
        evidenceScore: evidence + 6,
        stabilityScore: stability + 12,
        burdenScore: 88
      }
    ];

    return base
      .map((c) => {
        const totalScore = Math.round(
          c.functionScore * 0.3 +
          c.evidenceScore * 0.25 +
          c.stabilityScore * 0.3 +
          c.burdenScore * 0.15
        );
        return {
          ...c,
          functionScore: Math.max(0, Math.min(100, c.functionScore)),
          evidenceScore: Math.max(0, Math.min(100, c.evidenceScore)),
          stabilityScore: Math.max(0, Math.min(100, c.stabilityScore)),
          burdenScore: Math.max(0, Math.min(100, c.burdenScore)),
          totalScore
        };
      })
      .sort((a, b) => b.totalScore - a.totalScore);
  }, [creativity, evidence, stability]);

  const promptText = `Biological design goal: ${goal}

Target system: ${organism}

Constraints: ${constraint}

Generate candidate DNA programmes that satisfy four criteria:
1. Predicted biological function.
2. Genome stability and repair compatibility.
3. Low metabolic and ATP burden.
4. Experimental testability using sequencing, imaging, flow cytometry, omics, and perturbation assays.

Return ranked designs with rationale, risks, validation assays, and next learning cycle.`;

  const chartData = candidates.map((c) => ({
    design: c.name.replace(" strategy", "").replace(" module", ""),
    Function: c.functionScore,
    Evidence: c.evidenceScore,
    Stability: c.stabilityScore,
    Burden: c.burdenScore,
    Total: c.totalScore
  }));

  const downloadGeneratedPlan = () => {
    const report = [
      "aAidea Generative AI Design Module",
      "",
      "PROMPT",
      promptText,
      "",
      "RANKED CANDIDATE DESIGNS",
      ...candidates.map((c, i) => `
${i + 1}. ${c.name}
Design: ${c.design}
Rationale: ${c.rationale}
Function score: ${c.functionScore}
Evidence score: ${c.evidenceScore}
Stability score: ${c.stabilityScore}
Burden compatibility score: ${c.burdenScore}
Total score: ${c.totalScore}
`)
    ].join("\n");

    const blob = new Blob([report], { type: "text/plain;charset=utf-8" });
    const href = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = href;
    a.download = "aAidea_Generative_AI_Design_Output.txt";
    a.click();
    URL.revokeObjectURL(href);
  };

  return (
    <Panel>
      <SectionTitle
        icon={<Sparkles />}
        eyebrow="Working generative AI module"
        title="Generate, rank, filter, and export biological design concepts"
        text="This module simulates a practical generative AI workflow for DNA design, genome stability, bioenergetics, and experimental validation."
      />

      <div className="genai-workbench">
        <div className="genai-input-card">
          <h3>1. Define the design brief</h3>

          <label>
            Biological design goal
            <textarea value={goal} onChange={(e) => setGoal(e.target.value)} />
          </label>

          <label>
            Target biological system
            <input value={organism} onChange={(e) => setOrganism(e.target.value)} />
          </label>

          <label>
            Design constraints
            <input value={constraint} onChange={(e) => setConstraint(e.target.value)} />
          </label>

          <Slider label="Creativity and novelty" value={creativity} setValue={setCreativity} />
          <Slider label="Evidence strength" value={evidence} setValue={setEvidence} />
          <Slider label="Genome-stability priority" value={stability} setValue={setStability} />

          <div className="genai-button-row">
            <button className="primary-button" onClick={() => setGenerated(true)}>
              Generate ranked designs
            </button>
            <button className="secondary-button" onClick={downloadGeneratedPlan}>
              Export output
            </button>
          </div>
        </div>

        <div className="genai-output-card">
          <h3>2. Generated prompt</h3>
          <pre>{promptText}</pre>

          <div className="genai-link-row">
            <button onClick={() => window.open("https://pubmed.ncbi.nlm.nih.gov/", "_blank")} className="secondary-button">
              Search PubMed
            </button>
            <button onClick={() => window.open("https://www.ncbi.nlm.nih.gov/genome/", "_blank")} className="secondary-button">
              Search NCBI Genome
            </button>
            <button onClick={() => window.open("https://www.uniprot.org/", "_blank")} className="secondary-button">
              Search UniProt
            </button>
          </div>
        </div>
      </div>

      <div className="chart-card genai-chart">
        <h3>3. Candidate scoring dashboard</h3>
        <ResponsiveContainer width="100%" height={360}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
            <XAxis dataKey="design" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Function" fill={chartColors[0]} opacity={0.78} />
            <Bar dataKey="Evidence" fill={chartColors[1]} opacity={0.78} />
            <Bar dataKey="Stability" fill={chartColors[3]} opacity={0.78} />
            <Bar dataKey="Burden" fill={chartColors[2]} opacity={0.78} />
            <Bar dataKey="Total" fill={chartColors[4]} opacity={0.88} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="candidate-grid">
        {candidates.map((c, i) => (
          <motion.div
            key={c.name}
            className={`candidate-card tone-${i % 6}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: generated ? 1 : 0.72, y: 0 }}
            whileHover={{ y: -7, scale: 1.01 }}
          >
            <div className="candidate-rank">#{i + 1}</div>
            <h3>{c.name}</h3>
            <p><strong>Design:</strong> {c.design}</p>
            <p><strong>Rationale:</strong> {c.rationale}</p>
            <div className="score-row">
              <span>Function {c.functionScore}%</span>
              <span>Evidence {c.evidenceScore}%</span>
              <span>Stability {c.stabilityScore}%</span>
              <span>Total {c.totalScore}%</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="genai-steps">
        {[
          ["Predict", "Use AI to create sequence-to-function hypotheses.", "https://aidea-co-scientist-studio.vercel.app/"],
          ["Write", "Convert hypotheses into DNA parts, modules, and design plans.", "https://www.ncbi.nlm.nih.gov/genome/"],
          ["Test", "Validate using assays, sequencing, imaging, and perturbation experiments.", "https://pubmed.ncbi.nlm.nih.gov/"],
          ["Learn", "Feed experimental results into active-learning loops.", "https://www.ebi.ac.uk/chembl/"],
          ["Translate", "Move validated designs toward applications and platforms.", "https://a-aidea.com"]
        ].map(([title, body, link], i) => (
          <motion.a
            href={link}
            target="_blank"
            rel="noreferrer"
            className={`genai-step tone-${i % 6}`}
            key={title}
            whileHover={{ y: -7, scale: 1.01 }}
          >
            <h3>{title}</h3>
            <p>{body}</p>
            <span>Open resource <ExternalLink size={15} /></span>
          </motion.a>
        ))}
      </div>
    </Panel>
  );
}


function Safety() {
  return (
    <Panel>
      <SectionTitle
        icon={<ShieldCheck />}
        eyebrow="Risk and safety dashboard"
        title="Design for robustness, not just function"
        text="This module shows how engineered biological systems can be assessed for mutation, silencing, burden, drift, off-target effects, and instability."
      />

      <div className="chart-grid">
        <div className="chart-card">
          <h3>Risk before and after design controls</h3>
          <ResponsiveContainer width="100%" height={340}>
            <BarChart data={riskData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
              <XAxis dataKey="risk" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="current" fill={chartColors[7]} opacity={0.42} />
              <Bar dataKey="mitigated" fill={chartColors[3]} opacity={0.86} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="risk-grid">
          {[
            ["Safety-by-design", "Include safety limits and biological constraints before DNA designs are built."],
            ["Longitudinal tracking", "Measure engineered function over repeated passages and stress conditions."],
            ["Off-target awareness", "Combine sequence screening, phenotype checks, and orthogonal assays."],
            ["Metabolic burden control", "Avoid synthetic designs that collapse cellular energy balance or growth."]
          ].map(([title, text]) => (
            <div className="risk-card" key={title}>
              <ShieldCheck />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

function Analytics() {
  return (
    <Panel>
      <SectionTitle
        icon={<BarChart3 />}
        eyebrow="Programme analytics"
        title="Research platform maturity and projected progress"
        text="These visuals convert the research statement into a strategy-level dashboard."
      />

      <div className="chart-grid">
        <div className="chart-card">
          <h3>Platform capability profile</h3>
          <ResponsiveContainer width="100%" height={320}>
            <RadarChart data={platformData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="name" />
              <PolarRadiusAxis />
              <Radar dataKey="value" fill={chartColors[1]} fillOpacity={0.28} stroke={chartColors[0]} strokeWidth={3} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Projected model-platform progress</h3>
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={modelProgressData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="prediction" stroke={chartColors[0]} strokeWidth={3} dot={{ r: 5, fill: chartColors[0] }} />
              <Line type="monotone" dataKey="design" stroke={chartColors[1]} strokeWidth={3} dot={{ r: 5, fill: chartColors[1] }} />
              <Line type="monotone" dataKey="automation" stroke={chartColors[2]} strokeWidth={3} dot={{ r: 5, fill: chartColors[2] }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Potential impact domains</h3>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={impactData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
              <XAxis dataKey="domain" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="impact">
                {impactData.map((_, index) => (
                  <Cell key={index} fill={chartColors[index % chartColors.length]} opacity={0.85} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Collaboration synergy</h3>
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={collaborationData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
              <XAxis dataKey="group" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="synergy" stroke={chartColors[6]} fill={chartColors[6]} fillOpacity={0.25} strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Panel>
  );
}

function Resources() {
  const resources = [
    ["DNA synthesis and genome engineering", "Variant libraries, regulatory modules, targeted integration, synthetic constructs."],
    ["Sequencing and bioinformatics", "Pooled screens, transcriptomics, variant tracking, single-cell and longitudinal readouts."],
    ["Flow cytometry and imaging", "DNA damage response, mitochondrial state, cell cycle, apoptosis, and reporter activity."],
    ["Mass spectrometry and metabolomics", "Energetic cost, metabolic flux, redox state, proteome response, and cellular burden."],
    ["Automation and robotics", "Scalable design-build-test-learn cycles and high-throughput phenotyping."],
    ["High-performance compute and AI", "Foundation models, generative modelling, active learning, and uncertainty-aware design."]
  ];

  return (
    <Panel>
      <SectionTitle
        icon={<Building2 />}
        eyebrow="Resources"
        title="Infrastructure needed for success"
        text="The platform is designed to exploit automation, sequencing, proteomics, imaging, machine learning, and compute."
      />

      <div className="resource-grid">
        {resources.map(([title, text], i) => (
          <motion.div
            key={title}
            className="resource-card"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
          >
            <span>{String(i + 1).padStart(2, "0")}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </motion.div>
        ))}
      </div>
    </Panel>
  );
}

function Collaborations() {
  return (
    <Panel>
      <SectionTitle
        icon={<Users />}
        eyebrow="Collaboration"
        title="How the platform partners across the aAidea ecosystem"
        text="The studio is designed as a bridge between AI, genome synthesis, cellular engineering, automation, and translational biology."
      />

      <div className="collab-map">
        <div className="central-node">
          <Atom />
          <strong>aAidea Generative Genome Design Studio</strong>
        </div>

        {[
          "Genome synthesis",
          "Cellular design",
          "Autonomous labs",
          "AI systems",
          "Therapeutic translation",
          "Enzyme design",
          "Expanded chemistry",
          "Plant and microbial systems"
        ].map((item, i) => (
          <motion.div
            className={`outer-node node-${i}`}
            key={item}
            whileHover={{ scale: 1.05 }}
          >
            {item}
          </motion.div>
        ))}
      </div>

      <div className="statement-box">
        <h3>Collaboration principle</h3>
        <p>
          The platform contributes genome stability, repair pathway modelling, energetic constraints,
          stress-resilience phenotyping, and AI-based design to collaborative genome-writing efforts.
        </p>
      </div>
    </Panel>
  );
}

function Translation() {
  return (
    <Panel>
      <SectionTitle
        icon={<Beaker />}
        eyebrow="Translation canvas"
        title="From research concept to useful biological platform"
        text="This module links the research engine to applications in therapeutic biology, disease models, biomanufacturing, agriculture, and sustainability."
      />

      <div className="translation-grid">
        {[
          ["Therapeutic cells", "Design safer and more resilient mammalian cell platforms.", "Human health"],
          ["Cancer vulnerability models", "Map DNA repair and metabolism dependencies for therapeutic prioritisation.", "Oncology"],
          ["Mitochondrial disease systems", "Model energy-aware cellular states and mitochondrial-nuclear coordination.", "Bioenergetics"],
          ["Stable production strains", "Reduce metabolic burden and circuit collapse in engineered cells.", "Biomanufacturing"],
          ["Stress-resilient biology", "Design systems that tolerate oxidative, metabolic, and environmental stress.", "Sustainability"],
          ["Scientific software", "Turn biological design rules into reusable aAidea decision-support tools.", "Digital platform"]
        ].map(([title, text, tag]) => (
          <motion.div className={`translation-card tone-${title.length % 6}`} key={title} whileHover={{ y: -7 }}>
            <span>{tag}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </motion.div>
        ))}
      </div>
    </Panel>
  );
}

function Ecosystem() {
  return (
    <Panel>
      <SectionTitle
        icon={<Globe2 />}
        eyebrow="Clickable ecosystem"
        title="aAidea website and related apps"
        text="A linked application ecosystem showing how this platform connects with existing scientific AI and biology tools."
      />

      <div className="app-grid">
        {appLinks.map((app, i) => (
          <motion.a
            href={app.url}
            target="_blank"
            rel="noreferrer"
            className={`app-card tone-${i % 6}`}
            key={app.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            whileHover={{ y: -8, scale: 1.01 }}
          >
            <span>{app.theme}</span>
            <h3>{app.title}</h3>
            <p>{app.summary}</p>
            <div className="app-card-link">
              Open platform <ExternalLink size={16} />
            </div>
          </motion.a>
        ))}
      </div>
    </Panel>
  );
}


function AdvancedAnalytics() {
  return (
    <Panel>
      <SectionTitle
        icon={<LineChartIcon />}
        eyebrow="Advanced analytics"
        title="Strategy, capability, throughput, and translation dashboard"
        text="This module adds decision-level analytics for evaluating the strength, maturity, risk, and translational direction of the platform."
      />

      <div className="kpi-grid">
        <div className="kpi-card cyan">
          <Gauge />
          <strong>91%</strong>
          <span>Overall research-platform fit</span>
        </div>
        <div className="kpi-card violet">
          <WandSparkles />
          <strong>4</strong>
          <span>Integrated design engines</span>
        </div>
        <div className="kpi-card orange">
          <Workflow />
          <strong>5</strong>
          <span>DBTL experimental cycles</span>
        </div>
        <div className="kpi-card green">
          <Rocket />
          <strong>6</strong>
          <span>Translation domains</span>
        </div>
      </div>

      <div className="chart-grid">
        <div className="chart-card">
          <h3>Portfolio fit profile</h3>
          <ResponsiveContainer width="100%" height={340}>
            <RadarChart data={portfolioFitData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="axis" />
              <PolarRadiusAxis />
              <Radar dataKey="score" fill={chartColors[3]} fillOpacity={0.28} stroke={chartColors[0]} strokeWidth={3} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Design-build-test-learn throughput</h3>
          <ResponsiveContainer width="100%" height={340}>
            <ComposedChart data={throughputData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
              <XAxis dataKey="cycle" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="designs" fill={chartColors[1]} opacity={0.45} />
              <Bar dataKey="validated" fill={chartColors[3]} opacity={0.75} />
              <Line type="monotone" dataKey="learned" stroke={chartColors[2]} strokeWidth={3} dot={{ r: 5, fill: chartColors[2] }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card wide">
          <h3>Discovery-to-translation readiness</h3>
          <ResponsiveContainer width="100%" height={360}>
            <BarChart data={translationReadinessData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
              <XAxis dataKey="domain" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="discovery" fill={chartColors[0]} opacity={0.72} />
              <Bar dataKey="translation" fill={chartColors[4]} opacity={0.72} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="analytics-actions">
        <button onClick={() => window.open("https://a-aidea.com", "_blank")} className="primary-button">
          Open aAidea website <ExternalLink size={18} />
        </button>
        <button onClick={() => window.open("https://aidea-co-scientist-studio.vercel.app/", "_blank")} className="secondary-button">
          Open Co-Scientist Studio <ExternalLink size={18} />
        </button>
        <button onClick={() => window.open("https://repairmet-explorer.vercel.app/", "_blank")} className="secondary-button">
          Open RepairMet Explorer <ExternalLink size={18} />
        </button>
      </div>
    </Panel>
  );
}

function KnowledgeLinks() {
  return (
    <Panel>
      <SectionTitle
        icon={<Link2 />}
        eyebrow="Clickable knowledge base"
        title="Scientific resources and aAidea platform links"
        text="This module turns the studio into a navigable research dashboard with direct links to evidence resources, biology databases, and related aAidea applications."
      />

      <div className="knowledge-grid">
        {knowledgeLinks.map((item, i) => (
          <motion.a
            key={item.title}
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className={`knowledge-card tone-${i % 6}`}
            whileHover={{ y: -8, scale: 1.015 }}
          >
            <div className="knowledge-icon">
              {i < 6 ? <Globe2 /> : <BookOpen />}
            </div>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
            <span>Open link <ExternalLink size={15} /></span>
          </motion.a>
        ))}
      </div>
    </Panel>
  );
}


function GenerativeSimulationLab() {
  const [sampleSize, setSampleSize] = useState(120);
  const [modelTemperature, setModelTemperature] = useState(55);
  const [evidenceFilter, setEvidenceFilter] = useState(65);
  const [stabilityFilter, setStabilityFilter] = useState(70);
  const [feedbackCycles, setFeedbackCycles] = useState(4);

  const simulationData = useMemo(() => {
    const designs = Array.from({ length: sampleSize }, (_, i) => {
      const wave = Math.sin(i * 0.37) * 10;
      const novelty = Math.max(5, Math.min(100, modelTemperature + wave + (i % 17)));
      const evidence = Math.max(5, Math.min(100, 95 - novelty * 0.35 + (i % 11)));
      const stability = Math.max(5, Math.min(100, stabilityFilter + Math.cos(i * 0.29) * 14 - novelty * 0.08));
      const energy = Math.max(5, Math.min(100, 88 - novelty * 0.18 + Math.sin(i * 0.51) * 9));
      const functionScore = Math.max(5, Math.min(100, 50 + novelty * 0.28 + evidence * 0.22 + Math.cos(i * 0.21) * 8));
      const total = Math.round(functionScore * 0.28 + evidence * 0.24 + stability * 0.28 + energy * 0.2);
      const pass = evidence >= evidenceFilter && stability >= stabilityFilter && total >= 68;
      return {
        id: `D${String(i + 1).padStart(3, "0")}`,
        novelty: Math.round(novelty),
        evidence: Math.round(evidence),
        stability: Math.round(stability),
        energy: Math.round(energy),
        functionScore: Math.round(functionScore),
        total,
        pass
      };
    });

    return designs;
  }, [sampleSize, modelTemperature, evidenceFilter, stabilityFilter]);

  const passed = simulationData.filter((d) => d.pass);
  const topDesigns = [...simulationData].sort((a, b) => b.total - a.total).slice(0, 8);

  const summary = {
    generated: simulationData.length,
    passed: passed.length,
    hitRate: Math.round((passed.length / simulationData.length) * 100),
    best: topDesigns[0]?.total ?? 0,
    mean: Math.round(simulationData.reduce((s, d) => s + d.total, 0) / simulationData.length)
  };

  const learningCurve = Array.from({ length: feedbackCycles + 1 }, (_, i) => {
    const gain = 1 - Math.exp(-i / 2.2);
    return {
      cycle: `Cycle ${i}`,
      prediction: Math.round(48 + gain * 42 + modelTemperature * 0.04),
      validation: Math.round(35 + gain * 50 + evidenceFilter * 0.03),
      uncertainty: Math.round(55 - gain * 34)
    };
  });

  const paretoData = simulationData
    .filter((d) => d.pass)
    .slice(0, 60)
    .map((d) => ({
      id: d.id,
      stability: d.stability,
      functionScore: d.functionScore,
      energy: d.energy,
      total: d.total
    }));

  const uncertaintyData = [
    { source: "Sequence context", uncertainty: Math.max(10, 68 - feedbackCycles * 5) },
    { source: "Cell state", uncertainty: Math.max(10, 72 - feedbackCycles * 6) },
    { source: "Metabolic burden", uncertainty: Math.max(10, 64 - feedbackCycles * 4) },
    { source: "Repair pathway choice", uncertainty: Math.max(10, 70 - feedbackCycles * 5) },
    { source: "Translation risk", uncertainty: Math.max(10, 58 - feedbackCycles * 4) }
  ];

  const downloadSimulation = () => {
    const report = [
      "aAidea Generative Simulation Lab Report",
      "",
      `Generated candidates: ${summary.generated}`,
      `Passed candidates: ${summary.passed}`,
      `Hit rate: ${summary.hitRate}%`,
      `Best total score: ${summary.best}%`,
      `Mean total score: ${summary.mean}%`,
      "",
      "Top ranked designs:",
      ...topDesigns.map((d, i) =>
        `${i + 1}. ${d.id}, total=${d.total}, function=${d.functionScore}, evidence=${d.evidence}, stability=${d.stability}, energy=${d.energy}, novelty=${d.novelty}`
      ),
      "",
      "Interpretation:",
      "Higher novelty increases design-space exploration, but may reduce evidence strength and energy compatibility. Stronger evidence and stability filters reduce hit rate but improve translational confidence."
    ].join("\n");

    const blob = new Blob([report], { type: "text/plain;charset=utf-8" });
    const href = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = href;
    a.download = "aAidea_Generative_Simulation_Lab_Report.txt";
    a.click();
    URL.revokeObjectURL(href);
  };

  return (
    <Panel>
      <SectionTitle
        icon={<Cpu />}
        eyebrow="Generative simulation lab"
        title="Explore, filter, rank, and learn from simulated biological design space"
        text="This module models how generative AI can sample candidate DNA programmes, apply biological constraints, identify high-value designs, reduce uncertainty, and guide the next experimental cycle."
      />

      <div className="genlab-kpi-grid">
        <div className="kpi-card cyan">
          <strong>{summary.generated}</strong>
          <span>Generated candidates</span>
        </div>
        <div className="kpi-card green">
          <strong>{summary.passed}</strong>
          <span>Passed biological filters</span>
        </div>
        <div className="kpi-card orange">
          <strong>{summary.hitRate}%</strong>
          <span>Simulated hit rate</span>
        </div>
        <div className="kpi-card violet">
          <strong>{summary.best}%</strong>
          <span>Best design score</span>
        </div>
      </div>

      <div className="genlab-layout">
        <div className="slider-card">
          <h3>Simulation controls</h3>
          <Slider label="Generated candidate number" value={sampleSize} setValue={setSampleSize} />
          <Slider label="Model temperature and novelty" value={modelTemperature} setValue={setModelTemperature} />
          <Slider label="Evidence filter threshold" value={evidenceFilter} setValue={setEvidenceFilter} />
          <Slider label="Genome-stability filter threshold" value={stabilityFilter} setValue={setStabilityFilter} />
          <Slider label="Experimental feedback cycles" value={feedbackCycles} setValue={setFeedbackCycles} />

          <button className="primary-button full-button" onClick={downloadSimulation}>
            Export simulation report
          </button>
        </div>

        <div className="chart-card">
          <h3>Design-space landscape</h3>
          <ResponsiveContainer width="100%" height={360}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
              <XAxis dataKey="stability" name="Genome stability" />
              <YAxis dataKey="functionScore" name="Predicted function" />
              <ZAxis dataKey="total" range={[60, 420]} name="Total score" />
              <Tooltip cursor={{ strokeDasharray: "3 3" }} />
              <Scatter name="Candidate designs" data={simulationData} fill={chartColors[0]} />
            </ScatterChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card wide">
          <h3>Active-learning improvement across feedback cycles</h3>
          <ResponsiveContainer width="100%" height={360}>
            <LineChart data={learningCurve}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
              <XAxis dataKey="cycle" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="prediction" stroke={chartColors[0]} strokeWidth={3} dot={{ r: 5, fill: chartColors[0] }} />
              <Line type="monotone" dataKey="validation" stroke={chartColors[3]} strokeWidth={3} dot={{ r: 5, fill: chartColors[3] }} />
              <Line type="monotone" dataKey="uncertainty" stroke={chartColors[7]} strokeWidth={3} dot={{ r: 5, fill: chartColors[7] }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Pareto-like candidates, function versus stability</h3>
          <ResponsiveContainer width="100%" height={350}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
              <XAxis dataKey="stability" name="Stability" />
              <YAxis dataKey="functionScore" name="Function" />
              <ZAxis dataKey="energy" range={[90, 360]} name="Energy compatibility" />
              <Tooltip cursor={{ strokeDasharray: "3 3" }} />
              <Scatter name="Passed candidates" data={paretoData} fill={chartColors[4]} />
            </ScatterChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Remaining uncertainty after learning</h3>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={uncertaintyData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
              <XAxis dataKey="source" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="uncertainty" fill={chartColors[2]} opacity={0.78} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="candidate-grid">
        {topDesigns.slice(0, 6).map((d, i) => (
          <motion.div
            className={`candidate-card tone-${i % 6}`}
            key={d.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -7, scale: 1.01 }}
          >
            <div className="candidate-rank">#{i + 1}</div>
            <h3>{d.id} candidate programme</h3>
            <p>
              This simulated DNA design balances predicted function, evidence, genome stability,
              energy compatibility, and novelty.
            </p>
            <div className="score-row">
              <span>Total {d.total}%</span>
              <span>Function {d.functionScore}%</span>
              <span>Evidence {d.evidence}%</span>
              <span>Stability {d.stability}%</span>
              <span>Energy {d.energy}%</span>
            </div>
          </motion.div>
        ))}
      </div>
    </Panel>
  );
}


function Roadmap() {
  return (
    <Panel>
      <SectionTitle
        icon={<GitBranch />}
        eyebrow="5 to 10 year plan"
        title="Development roadmap"
        text="The programme begins with measurable modules and expands toward genome-aware cellular design."
      />

      <div className="timeline">
        {roadmap.map((m, i) => (
          <motion.div
            className="timeline-item"
            key={m.year}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <div className="timeline-dot" />
            <div className="timeline-content">
              <h3>{m.year}</h3>
              <h4>{m.focus}</h4>
              <p>{m.deliverables}</p>
              <div className="progress-bar">
                <span style={{ width: `${m.maturity}%` }} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Panel>
  );
}

function Statement() {
  return (
    <Panel>
      <SectionTitle
        icon={<FileText />}
        eyebrow="Application-ready wording"
        title="Research statement summary"
        text="A concise narrative that can be adapted into a proposal, cover letter, interview answer, or website description."
      />

      <div className="long-text">
        <p>
          The aAidea Generative Genome Design Studio develops AI-guided methods for designing DNA
          sequences and cellular programmes that produce predictable, stable, energy-aware,
          and therapeutically useful biological functions. The central goal is to move from
          reading biology to writing biology with increasing precision.
        </p>

        <p>
          The platform integrates genome stability, DNA repair, mitochondrial bioenergetics,
          cellular metabolism, synthetic genomics, and machine learning. Engineered biological
          systems must not only express a desired function, they must preserve their genome,
          manage DNA damage, allocate energy, control redox state, and remain robust under
          stress.
        </p>

        <p>
          The studio builds predictive and generative sequence-to-function models, synthetic
          modules for repair pathway control and bioenergetic resilience, and closed-loop
          design-build-test-learn workflows using DNA synthesis, automation, sequencing,
          imaging, flow cytometry, proteomics, metabolomics, and active learning.
        </p>

        <p>
          The expected long-term outcome is a genome-aware cellular design platform that can
          support safer engineered mammalian cells, disease models, therapeutic biology,
          stable synthetic circuits, and robust biological systems for health, biotechnology,
          agriculture, sustainability, and clean energy.
        </p>
      </div>
    </Panel>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
