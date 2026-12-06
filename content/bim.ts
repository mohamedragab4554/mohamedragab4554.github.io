/**
 * BIM engineering section on the home page.
 * Every line is work Mohamed confirmed (job-search notes, Dec 2026) or traces to his project files:
 * Brinell Building (MSc), AECOM water tank (MSc industry project), RevitMCP add-in (C#/.NET, Dec 2026).
 */
export const bimStats: [string, string, string][] = [
  ["B1 – L7", "Building modelled in Revit", "Brinell Building, from 2D PDF drawings"],
  ["3", "Discipline models federated", "Architecture · structure · MEP"],
  ["C# / .NET", "My own Revit add-in", "Revit API + MCP server, Revit 2024"],
  ["115+", "Drawing packages delivered", "Structural & façade, US codes"],
];

export type BimCard = {
  k: string;
  title: string;
  accent: string;
  points: string[];
  tags: string[];
  href?: string;
  hrefLabel?: string;
};

export const bimCards: BimCard[] = [
  {
    k: "Modelling & documentation",
    title: "Revit models, sheets and schedules",
    accent: "#E8C468",
    points: [
      "Modelled a multi-storey office, basement to level 7, from 2D PDF general arrangements.",
      "Plans, sections, sheets and schedules produced straight from the model.",
      "Revit families, project templates and content libraries; renderings and walkthroughs.",
    ],
    tags: ["Revit", "Families", "Templates", "Sheets"],
    href: "/projects/brinell-building-bim/",
    hrefLabel: "Brinell Building case study",
  },
  {
    k: "Coordination",
    title: "Federated models and clash detection",
    accent: "#5FD3CD",
    points: [
      "Federated the architectural, structural and MEP models in Navisworks.",
      "Ran clash detection and model reviews, and tracked issues with the designers to resolution.",
      "Kept shared levels, grids and naming consistent across disciplines.",
    ],
    tags: ["Navisworks", "Clash detection", "Model review"],
    href: "/projects/brinell-building-bim/",
    hrefLabel: "See the clash checks",
  },
  {
    k: "Information management",
    title: "ISO 19650, BEP and the CDE",
    accent: "#9BB8FF",
    points: [
      "Information requirements: OIR, AIR, PIR and EIR, answered in a BIM Execution Plan.",
      "ISO 19650 container naming and the ACC / BIM 360 common data environment.",
      "COBie and Uniclass for asset data; 4D and 5D BIM in the MSc programme.",
    ],
    tags: ["ISO 19650", "BEP", "CDE", "COBie", "Uniclass"],
  },
  {
    k: "Revit API · C#",
    title: "A Revit add-in that lets AI work inside Revit",
    accent: "#C5B3FF",
    points: [
      "Wrote a C# / .NET add-in (IExternalApplication, ExternalEvent bridge) with a Model Context Protocol server.",
      "An AI agent reads elements, levels, views and DWG layers, and creates elements, sheets and schedules.",
      "Used it to model a multi-level concrete building from DWG plans, with sheets, quantity schedules and a review report.",
    ],
    tags: ["Revit API", "C# / .NET", "MCP", "AI agents"],
  },
  {
    k: "Automation",
    title: "Dynamo, pyRevit and model checking",
    accent: "#7FE0A8",
    points: [
      "Dynamo graphs and pyRevit tools for parameters, schedules, sheets and exports.",
      "IFC Model Auditor (Python): checks models against ISO 19650 naming and buildingSMART rules before issue.",
      "AI coding agents (Claude Code, Codex) to build each tool in hours, not days.",
    ],
    tags: ["Dynamo", "pyRevit", "Python", "IFC"],
  },
  {
    k: "BIM data & digital twins",
    title: "From the model to a dashboard",
    accent: "#FF9F6B",
    points: [
      "AECOM industry project: Revit model of a concrete water tank linked to crack data and a Power BI dashboard.",
      "Brinell model data published to a Power BI model dashboard.",
      "Gave BIM and automation training to colleagues.",
    ],
    tags: ["Power BI", "Digital twin", "Training"],
    href: "/projects/water-tank-digital-twin/",
    hrefLabel: "Water tank digital twin",
  },
];

/** CAD-to-BIM explained in three steps (real output on the held-out BLD_09 test building, public BLD-ST dataset). */
export const cadSteps = [
  { n: "1", title: "The drawing", body: "A normal 2D foundation plan, the kind engineers receive every day as a PDF or CAD file.", img: "/images/cad/plan0-drawing.webp", alt: "2D structural foundation plan" },
  { n: "2", title: "The AI finds every element", body: "My trained model outlines each pile, beam, column and wall. Nobody traces anything by hand.", img: "/images/cad/plan0-ai.webp", alt: "The same plan with piles, beams, columns and walls outlined in colour" },
  { n: "3", title: "A full BIM model, on a real project", body: "The same pipeline on a real project: 1,066 members, from footings to two minarets, as BIM elements that open in Revit. Name and location withheld.", img: "/images/model/structure-still.webp", alt: "3D structural BIM model of a real project with two minarets, built from its 2D drawings" },
];
export const cadLegend: [string, string][] = [["#C81E6E", "Piles (40)"], ["#3B63DE", "Beams (48)"], ["#EB7814", "Columns (24)"], ["#8246D2", "Walls (2)"]];
export const cadFacts: [string, string][] = [
  ["0.94 mAP50", "column detection accuracy"],
  ["21,000", "drawing tiles used to train the AI"],
  ["Unseen building", "tested outside the training data"],
  ["8 classes", "piles, beams, columns, walls, openings…"],
];

/** Private, low-cost AI. Figures: private R&D reports (2026); cost and time saving is Mohamed's own measurement, not audited. */
export const privateAi = [
  {
    k: "No data leakage",
    accent: "#5FD3CD",
    title: "Client drawings never leave the company",
    points: [
      "The drawing-reading model runs fully offline on the company's own GPU server. No cloud API, nothing uploaded.",
      "Training data built only from approved engineering rules; client material without training permission is excluded.",
      "Sealed, hash-checked packages for the offline server, and an audit log of every AI-agent report.",
    ],
  },
  {
    k: "Lower AI cost",
    accent: "#E8C468",
    title: "About 90% fewer tokens for the same work",
    points: [
      "Token-saving prompts and reusable agent skills cut token and API cost by about 90% per task.",
      "The same tasks finish about 50% faster (my own measurement on daily R&D work, not an audited figure).",
      "Ordinary code does the counting and measuring, so the language model is only used where it adds value.",
    ],
  },
  {
    k: "Safe to trust",
    accent: "#C5B3FF",
    title: "It says “I can't read this” instead of guessing",
    points: [
      "Every model version is scored on the same questions before release: 59 of 61 right after fine-tuning (34 before).",
      "Read-only AI agents with guardrails; an engineer reviews anything the model is unsure about.",
      "A cost study of self-hosting versus a hosted LLM API, so the company chose with real numbers.",
    ],
  },
];
