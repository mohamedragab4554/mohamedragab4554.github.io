import Link from "next/link";
import { profile, proofStrip, pillars } from "@/content/profile";
import { projects } from "@/content/projects";
import { dissertation } from "@/content/research";
import SectionHeading from "@/components/SectionHeading";
import ChartBlock from "@/components/charts/Charts";
import Contact from "@/components/Contact";
import CountUp from "@/components/CountUp";
import { cite } from "@/lib/cite";
import Reveal from "@/components/Reveal";
import SystemsMap from "@/components/SystemsMap";
import InferenceViewer from "@/components/InferenceViewer";
import WorkCard from "@/components/WorkCard";
import Programme from "@/components/Programme";
import Showcase from "@/components/Showcase";
import MosqueVisual from "@/components/model/MosqueVisual";
import ScanVisual from "@/components/scan/ScanVisual";
import Lifecycle from "@/components/Lifecycle";
import { aiStats, level3, twinLoop } from "@/content/ai";
import { bimStats, bimCards, cadSteps, cadLegend, cadFacts, privateAi } from "@/content/bim";

export default function Home() {
  const field = projects[0].charts[1];
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden bg-[#0A1220] text-white" aria-labelledby="hero-title">
        <div aria-hidden className="blueprint pointer-events-none absolute inset-0 opacity-70" />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_75%_40%,rgba(95,211,205,0.10),transparent_70%)]" />
        <div className="container-page relative grid gap-8 pb-10 pt-10 sm:pt-14 lg:min-h-[640px] lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:items-center lg:gap-6 lg:pb-12">
          <div className="relative z-10">
            <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="boot-line inline-block text-[19px] font-semibold tracking-tight text-white" style={{ animationDelay: "0ms" }}>{profile.name}</span>
              <span className="boot-line inline-block font-mono text-[12px] uppercase tracking-[0.14em] text-accent-onDark" style={{ animationDelay: "160ms" }}>{profile.title}</span>
            </p>
            <h1 id="hero-title" className="mt-5 max-w-[36rem] text-[2.5rem] leading-[1.03] sm:text-[3.3rem] lg:text-[3.0rem] xl:text-[3.3rem]">
              {profile.headline}
            </h1>
            <p className="mt-6 max-w-[35rem] text-[17.5px] leading-relaxed text-white/75">
              {profile.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#bim" className="btn-ghost-dark">BIM work</Link>
              <Link href="#work" className="btn bg-accent-onDark font-semibold text-[#0A1220] hover:bg-[#8BE3DE]">View projects</Link>
              <a href={profile.cvHref} download className="btn-ghost-dark">Download CV</a>
              <Link href="#contact" className="btn-ghost-dark">Contact</Link>
            </div>
            <dl className="mt-8 grid max-w-[35rem] gap-2 border-t border-white/10 pt-5 text-[13.5px] sm:grid-cols-[4.5rem_1fr]">
              <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/45 sm:pt-[3px]">Now</dt>
              <dd className="text-white/85">CTO, AECAI <span className="text-white/35">·</span> R&amp;D AI-Construction Specialist, {profile.showEmployerNames ? "AGECS" : "construction-tech R&D"}</dd>
              <dt className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/45 sm:mt-0 sm:pt-[3px]">Before</dt>
              <dd className="text-white/85">Structural &amp; façade design engineer, National Consulting Engineers (US) <span className="text-white/35">·</span> AECOM × Ulster industry project</dd>
            </dl>
          </div>

          <div className="relative -mx-4 h-[470px] sm:mx-0 sm:h-[520px] lg:-mr-10 lg:h-[600px]">
            <MosqueVisual />
          </div>
        </div>

        <div className="container-page relative pb-14">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 lg:grid-cols-4">
            {proofStrip.map((m) => (
              <div key={m.label} className="bg-[#0C1626] p-5 sm:p-6" title={`Source: ${cite(m.source)}`}>
                <dd className="text-[1.85rem] font-semibold leading-none tracking-tight sm:text-[2.2rem]"><CountUp value={m.value} /></dd>
                <dt className="mt-3 text-[13.5px] font-medium text-white/90">{m.label}</dt>
                <dd className="mt-1 font-mono text-[10.5px] leading-snug text-white/50">{m.context}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- BIM ENGINEERING ---------- */}
      <section id="bim" className="signal-top ai-bg scroll-mt-16 py-20 sm:py-24" aria-labelledby="bim-title">
        <div className="container-page">
          <Reveal>
            <SectionHeading id="bim-title" label="BIM engineering" title="Revit, coordination, ISO 19650 and the tools behind them." intro="Before the AI, there is the model. I model and document in Revit, coordinate disciplines in Navisworks, work to ISO 19650 information requirements, and write my own Revit add-ins and automation so teams spend less time on repetitive work." />
          </Reveal>
          <Reveal delay={60}>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
              {bimStats.map(([v, l, c]) => (
                <div key={l} className="bg-surface p-5">
                  <dd className="text-[1.7rem] font-semibold leading-none tracking-tight">{v}</dd>
                  <dt className="mt-2 text-[13.5px] font-medium">{l}</dt>
                  <dd className="mt-1 font-mono text-[10.5px] text-ink-muted">{c}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {bimCards.map((b, i) => (
              <Reveal key={b.k} delay={i * 60} className="h-full">
                <div className="card flex h-full flex-col p-5">
                  <span aria-hidden className="h-[2px] w-10" style={{ background: b.accent, boxShadow: `0 0 12px ${b.accent}` }} />
                  <p className="mt-4 font-mono text-[10.5px] uppercase tracking-[0.14em]" style={{ color: b.accent }}>{b.k}</p>
                  <h3 className="mt-1.5 text-[16.5px] leading-snug">{b.title}</h3>
                  <ul className="mt-3 space-y-1.5 text-[13.5px] leading-relaxed text-ink-soft">
                    {b.points.map((pt) => (<li key={pt} className="flex gap-2"><span aria-hidden style={{ color: b.accent }}>▸</span><span>{pt}</span></li>))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                    {b.tags.map((t) => (<span key={t} className="rounded-full border border-line px-2.5 py-1 font-mono text-[10.5px] text-ink-muted">{t}</span>))}
                  </div>
                  {b.href ? <Link href={b.href} className="mt-3 text-[12.5px] font-medium" style={{ color: b.accent }}>{b.hrefLabel} →</Link> : null}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CAD-TO-BIM IN PLAIN WORDS ---------- */}
      <section id="cad-explained" className="signal-top ai-bg-2 scroll-mt-16 py-20 sm:py-24" aria-labelledby="cadx-title">
        <div className="container-page">
          <Reveal>
            <SectionHeading id="cadx-title" label="CAD-to-BIM AI · in plain words" title="From a 2D drawing to a 3D BIM model, automatically." intro="Engineers still rebuild models by hand from drawings. My AI reads the drawing, finds every structural element and builds the model from what it found. This is real output on a building the model never saw in training." />
          </Reveal>
          <div className="grid gap-4 lg:grid-cols-3">
            {cadSteps.map((st, i) => (
              <Reveal key={st.n} delay={i * 80} className="h-full">
                <figure className="card flex h-full flex-col p-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-[15px] font-semibold text-[#0A1220]">{st.n}</span>
                    <h3 className="text-[17px]">{st.title}</h3>
                  </div>
                  <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">{st.body}</p>
                  <div className="mt-3 flex flex-1 items-center justify-center overflow-hidden rounded-lg bg-white p-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={st.img} alt={st.alt} loading="lazy" className="max-h-[300px] w-full object-contain" />
                  </div>
                  {st.n === "2" ? (
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12.5px] text-ink-soft">
                      {cadLegend.map(([c, l]) => (<span key={l} className="flex items-center gap-1.5"><i aria-hidden className="inline-block h-3 w-3 rounded-sm" style={{ background: c }} />{l}</span>))}
                    </div>
                  ) : null}
                </figure>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120}>
            <dl className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {cadFacts.map(([v, l]) => (
                <div key={l} className="rounded-lg border-l-4 border-accent bg-accent/[0.07] px-4 py-3">
                  <dd className="text-[1.35rem] font-semibold leading-tight">{v}</dd>
                  <dt className="mt-0.5 text-[12.5px] text-ink-muted">{l}</dt>
                </div>
              ))}
            </dl>
            <Link href="/projects/structural-drawing-understanding/" className="btn-ghost mt-6">Read the CAD-to-BIM case study →</Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- PRIVATE, LOW-COST AI ---------- */}
      <section id="private-ai" className="signal-top ai-bg scroll-mt-16 py-20 sm:py-24" aria-labelledby="pai-title">
        <div className="container-page">
          <Reveal>
            <SectionHeading id="pai-title" label="Private & low-cost AI" title="AI a company can actually use: private, cheap to run, honest." intro="Engineering firms worry about two things with AI: their drawings leaking, and the bill. I design for both from day one, and the model admits when it is not sure." />
          </Reveal>
          <div className="grid gap-4 lg:grid-cols-3">
            {privateAi.map((b, i) => (
              <Reveal key={b.k} delay={i * 70} className="h-full">
                <div className="card flex h-full flex-col p-5">
                  <span aria-hidden className="h-[2px] w-10" style={{ background: b.accent, boxShadow: `0 0 12px ${b.accent}` }} />
                  <p className="mt-4 font-mono text-[10.5px] uppercase tracking-[0.14em]" style={{ color: b.accent }}>{b.k}</p>
                  <h3 className="mt-1.5 text-[17px] leading-snug">{b.title}</h3>
                  <ul className="mt-3 space-y-2 text-[13.5px] leading-relaxed text-ink-soft">
                    {b.points.map((pt) => (<li key={pt} className="flex gap-2"><span aria-hidden style={{ color: b.accent }}>▸</span><span>{pt}</span></li>))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={150}>
            <Link href="/projects/local-llm-drawing-reader/" className="btn-ghost mt-6">Read the private AI case study →</Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- SCAN-TO-BIM (real data) ---------- */}
      <section id="cad" className="signal-top scroll-mt-16 overflow-hidden bg-[#08101D] py-20 text-white sm:py-24" aria-labelledby="scan-title">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_80%_50%,rgba(197,179,255,0.09),transparent_70%)]" />
        <div className="container-page relative grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:items-center">
          <Reveal>
            <SectionHeading id="scan-title" dark label="Scan-to-BIM · real data" title="From a 250-million-point scan to an IFC model." intro="A real laser scan of Kladno railway station, and the IFC model my pipeline produced from it, shown in the same coordinates. Every wall, slab and window is backed by the points around it." />
            <dl className="grid grid-cols-2 gap-3">
              {[["250.5 M", "Points in the scan", "Kladno station benchmark"], ["190", "IFC walls extracted", "12 slabs · 10 windows · 1 roof"], ["79%", "Of sampled points", "support an IFC element"], ["3", "Storeys", "L0 · L1 · L2"]].map(([v, l, c]) => (
                <div key={l} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <dd className="text-[1.6rem] font-semibold leading-none"><CountUp value={v} /></dd>
                  <dt className="mt-2 text-[13px] text-white/85">{l}</dt>
                  <dd className="mt-0.5 font-mono text-[10.5px] text-white/50">{c}</dd>
                </div>
              ))}
            </dl>
            <Link href="/projects/scan-to-bim/" className="mt-6 inline-flex text-[14px] font-medium text-[#C5B3FF] hover:underline">Read the Scan-to-BIM case study →</Link>
          </Reveal>
          <div className="relative -mx-4 h-[470px] sm:mx-0 sm:h-[520px] lg:-mr-10 lg:h-[600px]">
            <ScanVisual />
          </div>
        </div>
      </section>

      {/* ---------- AI LIFECYCLE ---------- */}
      <section id="ai" className="signal-top ai-bg scroll-mt-16 py-20 sm:py-24" aria-labelledby="ai-title">
        <div className="container-page">
          <Reveal>
            <SectionHeading id="ai-title" label="AI lifecycle" title="From raw site data to deployed models." intro="Most of the work in construction AI happens before and after the model. I run the whole loop: engineering the data, training and testing the models, deploying them in the cloud, and wiring the results into BIM and digital twins." />
          </Reveal>
          <Reveal delay={60}>
            <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {aiStats.map((a) => (
                <div key={a.label} className="card p-5" title={a.detail}>
                  <dd className="text-signal text-[2rem] font-semibold leading-none"><CountUp value={a.value} /></dd>
                  <dt className="mt-3 text-[13.5px] font-medium text-ink">{a.label}</dt>
                  <dd className="mt-1 font-mono text-[10.5px] leading-snug text-ink-muted">{a.detail}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={100}><div className="mt-10"><Lifecycle /></div></Reveal>
        </div>
      </section>

      {/* ---------- SYSTEMS MAP ---------- */}
      <section id="systems" className="signal-top scroll-mt-16 bg-[#0B1424] py-20 text-white sm:py-24" aria-labelledby="systems-title">
        <div className="container-page">
          <Reveal>
            <SectionHeading id="systems-title" dark label="Systems map" title="From engineering data to decisions an engineer can sign off." intro="Four kinds of input, four method families, four outcomes. Pick a project, or hover a step, to trace the route it takes." />
          </Reveal>
          <Reveal delay={100}><SystemsMap /></Reveal>
        </div>
      </section>

      {/* ---------- INFERENCE VIEWER ---------- */}
      {profile.useIndustryPhotos ? (
        <section className="signal-top bg-[#08101D] py-20 text-white sm:py-24" aria-labelledby="viewer-title">
          <div className="container-page">
            <Reveal>
              <SectionHeading id="viewer-title" dark label="Live evidence" title="Three models, one real site photo." intro="On the curated benchmark these detectors scored within 0.02 mAP50 of each other. On site they behave very differently. Switch models and drag the divider." />
            </Reveal>
            <Reveal delay={100}><InferenceViewer /></Reveal>
          </div>
        </section>
      ) : null}

      {/* ---------- DIGITAL TWINS & BIM LEVEL 3 ---------- */}
      <section id="twin" className="signal-top ai-bg scroll-mt-16 py-20 sm:py-24" aria-labelledby="twin-title">
        <div className="container-page">
          <Reveal>
            <SectionHeading id="twin-title" label="Digital twins & BIM Level 3" title="From federated files to live, connected models." intro="BIM Level 2 is coordinated files under ISO 19650. Level 3 is one open, cloud-connected model that live data flows into. My Brinell project was a full BIM Level 2 delivery, my MSc covered BIM Levels 2 and 3 and digital-twin workflows, and these are the Level 3 building blocks I already build." />
          </Reveal>
          <Reveal delay={60}>
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em]" aria-label="Digital twin loop">
              {twinLoop.map((n, i) => (
                <li key={n} className="flex items-center gap-2">
                  <span className="rounded-full border border-accent/40 bg-accent/[0.08] px-3 py-1.5 text-accent">{n}</span>
                  <span aria-hidden className="text-ink-muted">{i < twinLoop.length - 1 ? "→" : "↺ next inspection"}</span>
                </li>
              ))}
            </ol>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {level3.map((b, i) => (
              <Reveal key={b.k} delay={i * 70} className="h-full">
                <Link href={b.href} className="card card-hover group flex h-full flex-col p-5">
                  <span aria-hidden className="h-[2px] w-10" style={{ background: b.accent, boxShadow: `0 0 12px ${b.accent}` }} />
                  <p className="mt-4 font-mono text-[10.5px] uppercase tracking-[0.14em]" style={{ color: b.accent }}>{b.k}</p>
                  <h3 className="mt-1.5 text-[16.5px] leading-snug">{b.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-ink-soft">{b.body}</p>
                  <p className="mt-auto pt-4 font-mono text-[11px] text-ink-muted">{b.proof}</p>
                  <span className="mt-3 text-[12.5px] font-medium" style={{ color: b.accent }}>{b.hrefLabel} →</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- BEYOND THE MODEL ---------- */}
      <section id="beyond" className="signal-top ai-bg-2 scroll-mt-16 py-20 sm:py-24" aria-labelledby="beyond-title">
        <div className="container-page">
          <Reveal>
            <SectionHeading id="beyond-title" label="Beyond the model" title="BIM, digital twins, automation and cloud." intro="A detector on its own changes nothing on site. These are the parts that put results in front of engineers and asset owners, all taken from my own project files." />
          </Reveal>
          <Reveal delay={100}><Showcase /></Reveal>
        </div>
      </section>

      {/* ---------- SELECTED WORK ---------- */}
      <section id="work" className="signal-top ai-bg scroll-mt-16 py-20 sm:py-24" aria-labelledby="work-title">
        <div className="container-page">
          <Reveal>
            <SectionHeading id="work-title" label="Selected work" title={`${projects.length} case studies, each traced to its source files.`} intro="Research, a product, applied R&D and industry projects. Each one follows the same arc: the engineering challenge, the input data, the workflow, the result and why it matters." />
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 90} className={i === 0 || i === projects.length - 1 ? "md:col-span-2" : ""}>
                <WorkCard p={p} index={i + 1} large={i === 0 || i === projects.length - 1} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CAPABILITIES + FIELD CHART ---------- */}
      <section className="signal-top ai-bg-2 py-20 sm:py-24" aria-labelledby="bring">
        <div className="container-page mb-16">
          <Reveal>
            <div className="grid gap-6 rounded-2xl bg-[#0A1220] p-6 text-white sm:p-8 lg:grid-cols-[1.1fr_2fr] lg:items-center">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-accent-onDark">Why it matters</p>
                <p className="mt-2 text-[1.3rem] font-semibold leading-snug">The industry need is real, and adoption is still early.</p>
                <p className="mt-2 text-[12.5px] text-white/55">21 inspection and engineering professionals, UK, KSA, UAE and Egypt. MSc dissertation §4.1.</p>
              </div>
              <dl className="grid gap-4 sm:grid-cols-3">
                {[["4–7 days", "to inspect a medium-sized building by hand"], ["9%", "had used computer-vision tools in their work"], ["~75%", "were open to adopting them"]].map(([v, l]) => (
                  <div key={l} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <dd className="text-[1.7rem] font-semibold leading-none">{v}</dd>
                    <dt className="mt-2 text-[13px] leading-snug text-white/65">{l}</dt>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
        <div className="container-page">
          <Reveal>
            <SectionHeading id="bring" label="What I bring" title="AI depth, BIM fluency and structural judgement in one person." intro="Most AI for construction is built by engineers without ML depth, or by ML teams without site knowledge. My work sits in the overlap: from data and models to cloud, BIM and digital twins." />
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 70} className="h-full">
                <div className="card card-hover flex h-full flex-col p-6">
                  <h3 className="text-[17px]">{p.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">{p.body}</p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                    {p.tags.map((t) => <span key={t} className="chip">{t}</span>)}
                  </div>
                  <Link href={p.href} className="mt-4 text-[13px] font-medium text-accent hover:underline">{p.hrefLabel} →</Link>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-center">
            <Reveal>
              <p className="eyebrow text-accent">Why field testing matters</p>
              <h3 className="mt-3 text-2xl">The benchmark picks one detector. The site picks another.</h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-ink-soft">
                On 44 manually verified site photos, YOLO11x-seg correctly cleared 13 crack-free images. YOLOv8x-seg cleared only 1, even though its benchmark mAP50 was
                slightly higher. That result decides which detector goes into a product.
              </p>
              <Link href={`/projects/${projects[0].slug}/`} className="mt-5 inline-flex text-sm font-medium text-accent hover:underline">Read the full study →</Link>
            </Reveal>
            <Reveal delay={120}><ChartBlock chart={field} /></Reveal>
          </div>
        </div>
      </section>

      {/* ---------- PROGRAMME ---------- */}
      <section className="signal-top ai-bg py-20 sm:py-24" aria-labelledby="programme">
        <div className="container-page">
          <Reveal>
            <SectionHeading id="programme" label="Programme" title="Career, laid out like a construction programme." intro="Education, engineering practice and AI work, running in parallel. Select a bar for details." />
          </Reveal>
          <Reveal delay={100}><Programme /></Reveal>
          <Link href="/experience/" className="btn-ghost mt-12">Full experience & skills →</Link>
        </div>
      </section>

      {/* ---------- RESEARCH ---------- */}
      <section className="signal-top ai-bg-2 py-20 sm:py-24" aria-labelledby="research">
        <div className="container-page">
          <Reveal>
            <SectionHeading id="research" label="Research & education" title="A Distinction MSc, with research grounded in industry." />
          </Reveal>
          <Reveal>
            <div className="card grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <p className="eyebrow text-accent">MSc dissertation · {dissertation.submitted}</p>
                <h3 className="mt-2 text-xl leading-snug">{dissertation.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{dissertation.abstract}</p>
                <p className="mt-4 text-sm text-ink-muted">{dissertation.publication}</p>
              </div>
              <dl className="grid grid-cols-2 gap-3 self-start">
                {[["Distinction", "MSc classification"], ["AECOM", "Industry project partner"], [String(dissertation.survey.respondents), "Practitioners surveyed"], ["1", "Journal paper in review"]].map(([v, l]) => (
                  <div key={l} className="rounded-lg border border-line bg-paper p-4">
                    <dd className="text-2xl font-semibold"><CountUp value={v} /></dd>
                    <dt className="mt-1 text-[12.5px] text-ink-muted">{l}</dt>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
          <Link href="/research/" className="btn-ghost mt-8">Research, education & certificates →</Link>
        </div>
      </section>

      <Contact />
    </>
  );
}
