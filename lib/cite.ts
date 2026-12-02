/**
 * Turns internal evidence paths (kept in content/*.ts for traceability) into
 * readable citations for visitors. The raw path stays available as a tooltip.
 */
const RULES: [RegExp, string][] = [
  [/MSc\\Dissertation\\02-pub\\Diss\\[^,;§]*?\.pdf/gi, "MSc dissertation (Ulster University, 2025)"],
  [/MSc\\Dissertation\\Final\\[^;]*?results_metrics\.csv(; combined_defect_metrics\.csv)?/gi, "MSc dissertation evaluation outputs (per-class metrics)"],
  [/MSc\\Dissertation\\Final\\[^;]*?\*\.png/gi, "MSc dissertation figures"],
  [/CV\\CERTIFICATES\\MSC\\MSc_Transcript\.pdf/gi, "Ulster University MSc transcript"],
  [/MSc\\BEN-715-IND\\REPORT\\[^,;§]*?\.pdf/gi, "MSc industry-project report (with AECOM, 2025)"],
  [/MSc\\BEN-715-IND\\crack_project\\\*/gi, "MSc industry-project files: Revit, Dynamo, Power BI"],
  [/AECAI\\Aecom\\\*\.png/gi, "MSc industry-project dashboard captures"],
  [/MSc\\BEN-714\\01-PROJECT\\00-Final\\\*\.rvt/gi, "MSc BIM project: federated Revit models"],
  [/MSc\\BEN-714\\01-PROJECT\\02-PDF TO CAD\\\*\.dwg/gi, "MSc BIM project: PDF-to-CAD drawing set"],
  [/MSc\\BEN-714\\01-PROJECT\\\*/gi, "MSc BIM project files"],
  [/CV\\01-TEMP-UNI\\[^;]*?Portfolio[^;]*?\.pdf/gi, "Project portfolio captures (2026)"],
  [/AECAI\\Spalling\\01_last_version\\MD\\PROGRESS\.MD/gi, "AECAI model-evaluation log"],
  [/AECAI\\PROJECT_KNOWLEDGE\.md/gi, "AECAI engineering knowledge base"],
  [/AECAI\\04-campaign\\AECAI APP\\[^;]*/gi, "AECAI product screenshots (identifiers blurred)"],
  [/…\\[^;]*?test_metrics\.csv/gi, "R&D 8-class test metrics"],
  [/…\\[^;]*?results\.csv/gi, "R&D 8-class training log"],
  [/…\\final_training_dataset\\README_DATASET\.md/gi, "R&D dataset card"],
  [/CV\\Portfolio\\NC2x-\*\.pdf/gi, "NCE design packages (client material, not reproduced)"],
];

export function cite(raw: string): string {
  let s = raw;
  for (const [re, label] of RULES) s = s.replace(re, label);
  return s.replace(/([^\s(])§/g, "$1 §").replace(/\s{2,}/g, " ").trim();
}
