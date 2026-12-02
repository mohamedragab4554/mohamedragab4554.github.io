import Link from "next/link";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { experience } from "@/content/experience";
import { education } from "@/content/research";
import Contact from "@/components/Contact";
import HeroDemo from "@/components/HeroDemo";
import { LlmDrawing } from "@/components/LlmDemo";

/* Plain-English results for the first screen. Each one is on a case-study page with its source. */
const results = [
  { value: "14 of 15", label: "cracked site photos flagged by my best crack model", detail: "YOLO11x-seg on real photos, MSc dissertation", href: "/projects/concrete-defect-detection/" },
  { value: "59 of 61", label: "drawing questions answered right by the language model I fine-tuned", detail: "34 before fine-tuning · pilot test", href: "/projects/local-llm-drawing-reader/" },
  { value: "93%", label: "of columns found on test structural plans", detail: "trained on 21,000 drawing tiles", href: "/projects/structural-drawing-understanding/" },
  { value: "115+", label: "structural and façade design packages delivered", detail: "to US codes, 2023–24", href: "/experience/" },
];

/* Plain description of the three featured projects (details live on each case-study page). */
const featured: { slug: string; plain: string; points: string[]; tags: string[] }[] = [
  {
    slug: "local-llm-drawing-reader",
    plain: "A private AI that reads structural drawings and answers questions about them. It runs offline, so drawings never leave the company, and it says \"I can't read this\" instead of guessing.",
    points: ["59 of 61 test questions right after fine-tuning (34 before)", "AI-agent workflows built around it, with an evaluation tool for every model version"],
    tags: ["LLM fine-tuning", "AI agents", "Evaluation", "Python"],
  },
  {
    slug: "concrete-defect-detection",
    plain: "I compared four AI models that find cracks and defects in concrete, then tested them on real site photos. The model that won on paper was not the best one on site.",
    points: ["My best site model flagged 14 of 15 cracked photos", "MSc dissertation (Distinction degree); journal paper in review"],
    tags: ["Computer vision", "PyTorch", "YOLO", "U-Net"],
  },
  {
    slug: "aecai-inspection-platform",
    plain: "A web platform where inspectors upload site photos and AI marks cracks, spalling and exposed rebar for an engineer to review and report.",
    points: ["3 defect models running in the cloud, two in parallel on each photo", "Rebar model scores 0.90 F1 after I found a scoring bug that showed 0.14"],
    tags: ["Product", "Next.js", "Cloud GPU", "Supabase"],
  },
];
const more = ["structural-drawing-understanding", "scan-to-bim", "water-tank-digital-twin", "brinell-building-bim"];
const moreLine: Record<string, string> = {
  "structural-drawing-understanding": "AI finds columns, beams and walls on structural drawings, and builds a 3D model from them.",
  "scan-to-bim": "A 3D laser scan of a building turned into a checked BIM (IFC) model.",
  "water-tank-digital-twin": "MSc project with AECOM: crack photos linked to a Revit model and a Power BI dashboard.",
  "brinell-building-bim": "MSc team project: a full building modelled in Revit and clash-checked in Navisworks.",
};

const skills = [
  { title: "LLMs and AI agents", body: "Fine-tune and evaluate language and vision-language models; build agent workflows with tools, MCP and guardrails.", tags: ["LLM / VLM fine-tuning", "LLM evaluation", "Claude Code", "MCP", "Prompt engineering"] },
  { title: "Computer vision", body: "Train detection and segmentation models on site photos, drawings and point clouds, and test them on real data.", tags: ["PyTorch", "YOLO", "U-Net", "OpenCV", "PointNet++"] },
  { title: "BIM and digital twins", body: "Revit modelling, clash coordination and ISO 19650 workflows; AI results written into IFC and Power BI.", tags: ["Revit", "Navisworks", "IFC", "Power BI", "ISO 19650"] },
  { title: "Python, cloud and engineering", body: "Data pipelines and cloud deployment, on top of a year of structural design to US codes.", tags: ["Python", "TypeScript", "RunPod", "Supabase", "ETABS / SAP2000"] },
];

const roleLine: Record<string, string> = {
  "R&D AI-Construction Specialist": "Drawing-reading AI, Scan-to-BIM and a private language model for structural drawings. Part-time, remote.",
  "Chief Technology Officer (CTO)": "Lead the technology of an AI inspection start-up: models, cloud and the web product.",
  "MSc Industry Project with AECOM (Digital Design)": "Crack detection linked to a Revit model and Power BI dashboard, set by AECOM.",
  "Structural & Façade Design Engineer (Graduate)": "115+ structural and façade design packages to US codes, working remotely with a Florida team.",
};

export default function Home() {
  const byslug = (s: string) => projects.find((p) => p.slug === s)!;
  const mainRoles = experience.filter((r) => roleLine[r.role]);
  const msc = education[0];
  const bsc = education[1];

  return (
    <>
      {/* ---------- 1. FIRST SCREEN ---------- */}
      <section className="relative overflow-hidden bg-[#0A1220] text-white" aria-labelledby="hero-title">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_80%_35%,rgba(95,211,205,0.12),transparent_70%)]" />
        <div className="container-page relative grid gap-7 pb-12 pt-8 sm:pt-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-12 lg:pb-16">
          <div className="contents lg:block">
            <div className="order-1">
              <p className="text-[15px] font-medium text-white/80">{profile.name} · Civil engineer and AI engineer</p>
              <h1 id="hero-title" className="mt-3 max-w-[40rem] text-[2.1rem] leading-[1.08] sm:text-[3rem] lg:text-[3.4rem]">
                {profile.headline}
              </h1>
            </div>
            <div className="order-3 lg:mt-6">
              <p className="max-w-[38rem] text-[17px] leading-relaxed text-white/85 sm:text-[18px]">{profile.intro}</p>
              <p className="mt-5 max-w-[38rem] text-[15.5px] leading-relaxed text-white/85">
                <span className="font-semibold text-white">Looking for:</span> {profile.roles.join(" · ")} roles, full time.
              </p>
              <p className="mt-2 max-w-[38rem] text-[15px] leading-relaxed text-white/70">
                Now CTO of AECAI, an inspection-AI start-up, alongside part-time remote R&amp;D. Based in Belfast, UK and Cairo, Egypt.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="#work" className="btn bg-accent-onDark px-5 py-3 text-[15px] font-semibold text-[#0A1220] hover:bg-[#8BE3DE]">See my projects</Link>
                <a href={profile.cvHref} download className="btn-ghost-dark px-5 py-3 text-[15px]">Download CV</a>
                <Link href="#contact" className="btn-ghost-dark px-5 py-3 text-[15px]">Contact me</Link>
              </div>
            </div>
          </div>
          <div className="order-2">
            <HeroDemo />
          </div>
        </div>

        <div className="container-page relative pb-14">
          <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {results.map((m) => (
              <li key={m.value}>
                <Link href={m.href} className="block h-full rounded-xl border border-white/12 bg-white/[0.05] p-4 transition-colors hover:border-accent-onDark/60 sm:p-5">
                  <span className="block text-[1.7rem] font-semibold leading-none text-white sm:text-[2rem]">{m.value}</span>
                  <span className="mt-2 block text-[14.5px] leading-snug text-white/90">{m.label}</span>
                  <span className="mt-1.5 block text-[12.5px] leading-snug text-white/60">{m.detail}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- 2. PROJECTS (light section for contrast) ---------- */}
      <section id="work" className="scroll-mt-16 bg-[#F3F5F7] py-16 text-[#101826] sm:py-20" aria-labelledby="work-title">
        <div className="container-page">
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#0E7C77]">Projects</p>
          <h2 id="work-title" className="mt-2 text-[2rem] leading-tight sm:text-[2.4rem]">Three projects that show what I do</h2>
          <p className="mt-3 max-w-2xl text-[16.5px] leading-relaxed text-[#3B4656]">Each one has a full case study with the data, the method, the results and their sources.</p>

          <div className="mt-10 grid gap-6">
            {featured.map((f) => {
              const p = byslug(f.slug);
              const isLlm = f.slug === "local-llm-drawing-reader";
              const img = f.slug === "concrete-defect-detection" ? "/images/inference/20250220_083026_unet.webp" : p.hero.src;
              return (
                <article key={f.slug} className="grid overflow-hidden rounded-2xl border border-[#DCE2E8] bg-white shadow-[0_20px_40px_-30px_rgba(16,24,38,.35)] md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
                  <Link href={`/projects/${p.slug}/`} className="relative block min-h-[220px] bg-[#0B1424]" tabIndex={-1} aria-hidden>
                    {isLlm ? (
                      <LlmDrawing className="absolute inset-0 h-full w-full" />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                    )}
                  </Link>
                  <div className="p-6 sm:p-8">
                    <h3 className="text-[1.45rem] leading-snug">
                      <Link href={`/projects/${p.slug}/`} className="hover:underline">{p.title}</Link>
                    </h3>
                    <p className="mt-1 text-[14px] text-[#5A6676]">{p.context} · {p.period}</p>
                    <p className="mt-4 text-[16px] leading-relaxed text-[#2A3444]">{f.plain}</p>
                    <ul className="mt-4 space-y-2">
                      {f.points.map((pt) => (
                        <li key={pt} className="flex gap-2.5 text-[15px] leading-snug text-[#101826]">
                          <span aria-hidden className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-[#14A39E]" />{pt}
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Skills used">
                      {f.tags.map((t) => <li key={t} className="rounded-full bg-[#E8EEF3] px-3 py-1 text-[13px] text-[#2A3444]">{t}</li>)}
                    </ul>
                    <Link href={`/projects/${p.slug}/`} className="mt-6 inline-flex text-[15px] font-semibold text-[#0E7C77] hover:underline">Read the case study →</Link>
                  </div>
                </article>
              );
            })}
          </div>

          <h3 className="mt-14 text-[1.3rem]">More projects</h3>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {more.map((s) => {
              const p = byslug(s);
              return (
                <li key={s}>
                  <Link href={`/projects/${s}/`} className="group block h-full overflow-hidden rounded-xl border border-[#DCE2E8] bg-white transition-shadow hover:shadow-[0_16px_30px_-20px_rgba(16,24,38,.4)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.hero.src} alt="" loading="lazy" className="aspect-[16/9] w-full bg-[#0B1424] object-cover" />
                    <span className="block p-4">
                      <span className="block text-[16px] font-semibold leading-snug group-hover:underline">{p.shortTitle}</span>
                      <span className="mt-1.5 block text-[14px] leading-snug text-[#3B4656]">{moreLine[s]}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ---------- 3. SKILLS ---------- */}
      <section id="ai" className="scroll-mt-16 bg-[#0A1220] py-16 text-white sm:py-20" aria-labelledby="skills-title">
        <div className="container-page">
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-accent-onDark">Skills</p>
          <h2 id="skills-title" className="mt-2 text-[2rem] leading-tight sm:text-[2.4rem]">What I work with</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((s) => (
              <div key={s.title} className="rounded-2xl border border-white/12 bg-white/[0.04] p-6">
                <h3 className="text-[1.2rem]">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/80">{s.body}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {s.tags.map((t) => <li key={t} className="rounded-full border border-white/15 px-2.5 py-1 text-[12.5px] text-white/85">{t}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 4. EXPERIENCE + EDUCATION ---------- */}
      <section id="experience" className="scroll-mt-16 bg-[#F3F5F7] py-16 text-[#101826] sm:py-20" aria-labelledby="exp-title">
        <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#0E7C77]">Experience</p>
            <h2 id="exp-title" className="mt-2 text-[2rem] leading-tight sm:text-[2.4rem]">Where I have worked</h2>
            <ol className="mt-8 space-y-4">
              {mainRoles.map((r) => (
                <li key={r.role} className="rounded-xl border border-[#DCE2E8] bg-white p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-[1.1rem] leading-snug">{r.role}</h3>
                    <span className="text-[14px] text-[#5A6676]">{r.period}</span>
                  </div>
                  <p className="text-[14.5px] text-[#3B4656]">{r.orgGeneric} · {r.place}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#2A3444]">{roleLine[r.role]}</p>
                </li>
              ))}
              <li className="px-1 text-[15px] text-[#3B4656]">Earlier: site engineering and planning internships in Cairo (2021, 2023).</li>
            </ol>
            <Link href="/experience/" className="mt-6 inline-flex text-[15px] font-semibold text-[#0E7C77] hover:underline">Full experience and skills →</Link>
          </div>
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#0E7C77]">Education</p>
            <h2 className="mt-2 text-[2rem] leading-tight sm:text-[2.4rem]">Degrees</h2>
            <ul className="mt-8 space-y-4">
              <li className="rounded-xl border border-[#DCE2E8] bg-white p-5">
                <h3 className="text-[1.1rem] leading-snug">{msc.degree}</h3>
                <p className="mt-1 text-[14.5px] text-[#3B4656]">{msc.institution} · {msc.period}</p>
                <p className="mt-3 inline-flex rounded-md bg-[#DDF3F1] px-2.5 py-1 text-[14px] font-semibold text-[#0E6B66]">{msc.award}</p>
              </li>
              <li className="rounded-xl border border-[#DCE2E8] bg-white p-5">
                <h3 className="text-[1.1rem] leading-snug">{bsc.degree}</h3>
                <p className="mt-1 text-[14.5px] text-[#3B4656]">{bsc.institution} · {bsc.period}</p>
                <p className="mt-2 text-[14.5px] text-[#2A3444]">Graduation project graded A+ (steel structures)</p>
              </li>
            </ul>
            <Link href="/research/" className="mt-6 inline-flex text-[15px] font-semibold text-[#0E7C77] hover:underline">Research and certificates →</Link>
          </div>
        </div>
      </section>

      <Contact />
    </>
  );
}
