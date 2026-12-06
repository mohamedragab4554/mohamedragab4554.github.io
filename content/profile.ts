/**
 * Personal profile and site-wide switches.
 * Every factual line here traces to a file listed in portfolio_evidence_inventory.md.
 */
export const profile = {
  name: "Mohamed Ragab",
  title: "AI & BIM Engineer for Construction",
  discipline: "Structural engineering · BIM · Computer vision",
  headline: "I build AI and BIM tools that inspect concrete, read drawings and work inside Revit.",
  intro:
    "Civil and structural engineer with an MSc (Distinction) in Digital Construction and BIM. I model and coordinate in Revit and Navisworks to ISO 19650, write Revit add-ins and automation in C#, Dynamo and pyRevit, and train computer-vision and language models on real site photos, drawings and laser scans, then connect the results to the BIM models engineers already use.",
  roles: [
    "AI Engineer",
    "AI Solution Engineer",
    "Computer Vision Engineer",
    "Digital Construction / BIM Engineer",
    "BIM Developer",
  ],
  email: "mohamedragab6770@gmail.com",
  linkedin: "https://www.linkedin.com/in/mohamed-ragab-278208199",
  linkedinLabel: "linkedin.com/in/mohamed-ragab-278208199",
  github: "https://github.com/mohamedragab4554",
  githubLabel: "github.com/mohamedragab4554",
  siteUrl: "https://mohamedragab4554.github.io",
  /** Phone numbers shown on the site and CV (confirmed by Mohamed, 28 Sep 2026). Empty the list to hide them. */
  phones: [
    { label: "UK · WhatsApp", display: "+44 7412 891254", tel: "+447412891254" },
    { label: "Egypt · calls", display: "+20 10 9756 1115", tel: "+201097561115" },
  ] as { label: string; display: string; tel: string }[],
  /** Locations confirmed by Mohamed (Dec 2026: add Belfast, city only). */
  location: "Belfast, UK · El Shorouk City, Cairo, Egypt",
  cvHref: "/Mohamed_Ragab_CV.pdf",
  membership: "Institution of Civil Engineers (ICE): Student Member",
  /** Mohamed's decision (Dec 2026): keep the R&D employer generic in public. */
  showEmployerNames: false,
  /** Set to false to hide industry-partner site photos from the dissertation. */
  useIndustryPhotos: true,
};

export const proofStrip = [
  {
    value: "Distinction",
    label: "MSc Digital Construction Analytics & BIM",
    context: "Ulster University, 2025",
    source: "CV\\CERTIFICATES\\MSC\\MSc_Transcript.pdf",
  },
  {
    value: "0.933",
    label: "Field recall on real site photos",
    context: "YOLO11x-seg · 44 manually verified industry images",
    source: "MSc dissertation, Table 7",
  },
  {
    value: "0.941",
    label: "mAP50: column detection on plans",
    context: "YOLOv8m-seg · P 0.944 · R 0.935",
    source: "R&D column-detection training log",
  },
  {
    value: "115+",
    label: "Structural & façade design packages",
    context: "National Consulting Engineers, 2023–24",
    source: "CVs; CV\\Portfolio\\NC2x-*.pdf",
  },
];

export const pillars = [
  {
    title: "Computer vision & deep learning",
    body: "Detection and segmentation models for concrete defects and structural drawings: cracks, spalling, exposed rebar, 18-class bridge deterioration, and columns, beams, walls, openings and piles on plans. Validated on noisy site data, not only on benchmarks.",
    tags: ["YOLOv8/11-seg", "U-Net", "FPN", "PointNet++", "PyTorch"],
    href: "/projects/concrete-defect-detection/",
    hrefLabel: "Evidence: dissertation",
  },
  {
    title: "ML engineering & data processing",
    body: "I build the datasets as well as the models: format converters, tiling, annotation QA and hash-verified copies, and pipelines that process a 264 M-point scan or hundreds of site photos in one run.",
    tags: ["pandas · NumPy", "Open3D", "OpenCV", "COCO / YOLO", "CVAT"],
    href: "/projects/structural-drawing-understanding/",
    hrefLabel: "Evidence: CAD-to-BIM AI",
  },
  {
    title: "Cloud & MLOps",
    body: "Models served as serverless GPU workers behind a web product, with versioned weights, a cloud database and push-to-deploy for both the app and the workers.",
    tags: ["RunPod", "Supabase", "Vercel", "Hugging Face", "GitHub Actions"],
    href: "/projects/aecai-inspection-platform/",
    hrefLabel: "Evidence: AECAI platform",
  },
  {
    title: "BIM, digital twins & BIM Level 3",
    body: "Federated Revit models and clash coordination under ISO 19650, Power BI twins that carry live condition data, and Scan-to-BIM that writes open IFC: the building blocks of BIM Level 3.",
    tags: ["Revit", "Navisworks", "IFC / IfcOpenShell", "Power BI", "ISO 19650"],
    href: "/#twin",
    hrefLabel: "Evidence: digital twins",
  },
  {
    title: "Generative AI & agentic workflows",
    body: "I fine-tune and evaluate a private vision-language model that reads structural drawings, build AI-agent workflows with subagents, MCP and token-saving skills (about 90% lower API cost), and integrate LLMs into products such as the optional Claude or Gemini scan in AECAI.",
    tags: ["LLM / VLM fine-tuning", "LLM evaluation", "AI agents", "MCP", "Claude Code", "Codex"],
    href: "/projects/local-llm-drawing-reader/",
    hrefLabel: "Evidence: local LLM case study",
  },
  {
    title: "Structural engineering judgement",
    body: "Before this work I delivered a year of structural and façade design packages to AISC, ASCE, ACI and the Florida Building Code. That practice shapes what I ask my models to measure and flag.",
    tags: ["ETABS", "SAP2000", "IDEA StatiCa", "EN 1992"],
    href: "/experience/",
    hrefLabel: "Evidence: experience",
  },
];
