'use client'

import { FC, useState, useId } from 'react'
import Image from 'next/image'
import { ExternalLink, Code, ChevronRight, ChevronDown } from 'lucide-react'
import { projects, experiences } from '../../content'
import Link from 'next/link'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

type Project = (typeof projects)[number]

const projectImages: Record<string, string> = {
  'repogent-ai': '/screenshots/repogent.png',
  'findly-ai': '/screenshots/findly.png',
  'mediconnect': '/screenshots/mediconnect.png',
  'ombre-ash': '/screenshots/ombre-ash.png',
  'biz-trade-mart': '/screenshots/biz-trade-mart.png',
}

const imageDims: Record<string, { width: number; height: number }> = {
  'repogent-ai': { width: 1275, height: 800 },
  'findly-ai': { width: 2560, height: 920 },
  'mediconnect': { width: 1275, height: 830 },
  'ombre-ash': { width: 2560, height: 1600 },
  'biz-trade-mart': { width: 2560, height: 1600 },
}

const projectMetrics: Record<string, string[]> = {
  'repogent-ai': ['<60s parse', '500+ files'],
  'findly-ai': ['8-node LangGraph', 'quality gate ≥7', 'max 3 revisions'],
  'mediconnect': ['sub-100ms queries'],
  'ombre-ash': ['4 signature extraits', '400 units per batch', '3 salons (Paris / Grasse / Kyoto)'],
  'biz-trade-mart': ['Lighthouse 62→91', '10+ product modules', '−35% bug reports'],
}

const projectCategory: Record<string, string> = {
  'repogent-ai': 'AI Agent System',
  'findly-ai': 'AI Agent System',
  'mediconnect': 'Full-stack project',
  'ombre-ash': 'E-Commerce / Brand Site',
  'biz-trade-mart': 'B2B Marketplace',
}

const projectDiagram: Record<string, string[]> = {
  'repogent-ai': ['Repo', 'AST Parse', 'Graph', 'Chat/Scan'],
  'findly-ai': ['Query', 'Decompose', 'Crawl', 'Synthesize', 'Quality Gate ≥7', 'Finalize (up to 3 revisions)'],
  'mediconnect': ['Patient', 'Search', 'Book', 'Consult', 'Record', 'Pay'],
  'ombre-ash': ['Hero', 'Collection', 'Atelier', 'Journal', 'Cart'],
  'biz-trade-mart': ['Catalogue', 'Cart', 'Escrow/Order', 'Dashboard'],
}

const liveHosts: Record<string, string> = {
  'repogent-ai': 'repogent.vercel.app',
  'findly-ai': 'findly-ai-rosy.vercel.app',
  'mediconnect': 'e-consultancy.onrender.com',
  'ombre-ash': 'ombre-ash-perfumes.vercel.app',
  'biz-trade-mart': 'www.biztrademart.com',
}

const SOLO_LINE = 'Designed and built end-to-end'
const OMBRE_LINE = 'Designed and built as a concept storefront'

// Biz role comes verbatim from content/index.ts (dates omitted — disputed, see report).
const bizRole = experiences.find((e) => e.org.startsWith('Biz'))?.title ?? ''

function chapterRole(slug: string): { tag: string; line: string; badge?: string } {
  if (slug === 'ombre-ash') return { tag: 'Solo concept', line: OMBRE_LINE, badge: 'Concept project' }
  if (slug === 'biz-trade-mart') return { tag: 'Client work', line: bizRole }
  return { tag: 'Solo', line: SOLO_LINE }
}

// AI flagships: Solution block = Architecture → orchestration decision → Outcome.
// Orchestration decision indexes content keyDecisions (documented in case studies).
const orchestrationIdx: Record<string, number> = { 'repogent-ai': 1, 'findly-ai': 0 }

function flagshipOutcome(project: Project): string {
  // Use a verified-number metric distinct from the chapter's Result sentence
  // (Repogent's results sentence would otherwise repeat as Outcome).
  return project.slug === 'repogent-ai' ? project.metrics[0] : project.metrics[1]
}

const isFlagship = (slug: string) => slug === 'repogent-ai' || slug === 'findly-ai'

const VISIBLE_STACK = 4

const BrowserFrame: FC<{
  host: string
  alt: string
  src: string
  width: number
  height: number
}> = ({ host, alt, src, width, height }) => (
  <div className="rounded-lg overflow-hidden border border-border-hairline bg-surface-container-lowest transition duration-300 md:hover:-translate-y-[2px] md:hover:border-primary-container">
    <div className="flex items-center gap-1.5 px-3 py-2 bg-surface-container-low border-b border-border-hairline">
      <span className="w-2.5 h-2.5 rounded-full bg-surface-container-highest" aria-hidden="true" />
      <span className="w-2.5 h-2.5 rounded-full bg-surface-container-highest" aria-hidden="true" />
      <span className="w-2.5 h-2.5 rounded-full bg-surface-container-highest" aria-hidden="true" />
      <span className="ml-2 flex-1 min-w-0 truncate bg-background/60 border border-border-hairline rounded px-2 py-0.5 font-mono text-[10px] text-tertiary">
        {host}
      </span>
    </div>
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes="(max-width: 1023px) 100vw, 60vw"
      quality={85}
      className="w-full h-auto"
      loading="lazy"
    />
  </div>
)

const ArchStrip: FC<{ steps: string[] }> = ({ steps }) => (
  <div className="mt-3 overflow-x-auto">
    <div className="flex items-center gap-1.5 w-max font-mono text-[11px] text-tertiary py-0.5">
      {steps.map((step, sIdx) => (
        <span key={step} className="flex items-center gap-1.5 whitespace-nowrap">
          <span className="text-bone-white">{step}</span>
          {sIdx < steps.length - 1 && (
            <span className="text-primary-container" aria-hidden="true">
              →
            </span>
          )}
        </span>
      ))}
    </div>
  </div>
)

const ChapterButtons: FC<{ project: Project; stack?: boolean }> = ({ project, stack = false }) => (
  <div className={`flex gap-3 ${stack ? 'flex-col md:flex-row' : 'flex-wrap'}`}>
    {project.links.preview && (
      <a
        href={project.links.preview}
        target="_blank"
        rel="noopener noreferrer"
        className="px-5 py-2.5 bg-primary-container text-surface-container-lowest font-label-caps text-label-caps uppercase tracking-wider rounded hover:bg-secondary-container transition-colors shadow-[0_0_16px_rgba(255,87,34,0.2)] flex items-center justify-center gap-2 w-full md:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container"
      >
        <span>LIVE DEMO</span>
        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
      </a>
    )}
    {project.links.repo && (
      <a
        href={project.links.repo}
        target="_blank"
        rel="noopener noreferrer"
        className="px-5 py-2.5 bg-surface-container-low text-bone-white font-label-caps text-label-caps uppercase tracking-wider rounded border border-border-hairline hover:border-primary-container hover:text-primary-container transition-colors flex items-center justify-center gap-2 w-full md:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container"
      >
        <span>GITHUB</span>
        <Code className="w-3.5 h-3.5" aria-hidden="true" />
      </a>
    )}
    <Link
      href={`/projects/${project.slug}`}
      className="px-5 py-2.5 bg-surface-container-low text-bone-white font-label-caps text-label-caps uppercase tracking-wider rounded border border-border-hairline hover:border-primary-container hover:text-primary-container transition-colors flex items-center justify-center gap-2 w-full md:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container"
    >
      <span>CASE STUDY</span>
      <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
    </Link>
  </div>
)

const StackChips: FC<{ stack: string[] }> = ({ stack }) => {
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? stack : stack.slice(0, VISIBLE_STACK)
  const hidden = stack.length - visible.length

  return (
    <div className="flex flex-wrap gap-2 items-center">
      {visible.map((tech) => (
        <span
          key={tech}
          className="px-2.5 py-1 bg-surface-charcoal text-on-surface-variant font-label-caps text-label-caps uppercase rounded"
        >
          {tech}
        </span>
      ))}
      {!showAll && hidden > 0 && (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          aria-label={`Show ${hidden} more technologies`}
          className="px-2.5 py-1 bg-surface-charcoal border border-border-hairline text-primary-container font-label-caps text-label-caps uppercase rounded hover:border-primary-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container"
        >
          +{hidden}
        </button>
      )}
    </div>
  )
}

const EngineeringExpander: FC<{ decisions: string[] }> = ({ decisions }) => {
  const [open, setOpen] = useState(false)
  const id = useId()
  const reduce = useReducedMotion()

  if (!decisions.length) return null

  return (
    <div className="mt-5 border-t border-border-hairline pt-4">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={id}
        className="flex items-center gap-2 font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant hover:text-primary-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container rounded px-1 py-1"
      >
        <span>Engineering decisions</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.35, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <ul className="space-y-2.5 pt-3">
              {decisions.map((d, i) => (
                <li key={i} className="flex gap-3 text-sm text-tertiary leading-relaxed">
                  <span className="font-mono text-[11px] text-primary-container mt-0.5 shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const SolutionBlock: FC<{ project: Project }> = ({ project }) => {
  if (!isFlagship(project.slug)) {
    return (
      <div className="mb-4">
        <span className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant mb-1.5 block">
          Solution
        </span>
        <p className="text-sm text-tertiary leading-relaxed">{project.architecture}</p>
      </div>
    )
  }

  const decision = project.keyDecisions[orchestrationIdx[project.slug]]

  return (
    <div className="mb-4 space-y-3">
      <div>
        <span className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant mb-1.5 block">
          Architecture
        </span>
        <p className="text-sm text-tertiary leading-relaxed">{project.architecture}</p>
      </div>
      <div>
        <span className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant mb-1.5 block">
          Orchestration decision
        </span>
        <p className="text-sm text-tertiary leading-relaxed">{decision}</p>
      </div>
      <div>
        <span className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant mb-1.5 block">
          Outcome
        </span>
        <p className="text-sm text-bone-white leading-relaxed">{flagshipOutcome(project)}</p>
      </div>
    </div>
  )
}

const ProofChips: FC<{ metrics: string[] }> = ({ metrics }) => {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className="flex flex-wrap gap-2 mb-5"
      initial={reduce ? false : 'hidden'}
      whileInView={reduce ? undefined : 'show'}
      viewport={{ once: true, margin: '-80px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
    >
      {metrics.map((m) => (
        <motion.span
          key={m}
          variants={{
            hidden: { opacity: 0, y: 8 },
            show: { opacity: 1, y: 0 },
          }}
          transition={{ duration: reduce ? 0 : 0.4, ease: 'easeOut' }}
          className="px-2.5 py-1 bg-surface-charcoal border border-border-hairline text-on-surface-variant font-label-caps text-label-caps uppercase rounded text-[11px]"
        >
          {m}
        </motion.span>
      ))}
    </motion.div>
  )
}

const Chapter: FC<{ project: Project; index: number }> = ({ project, index }) => {
  const reduce = useReducedMotion()
  const role = chapterRole(project.slug)
  const visualLeft = index % 2 === 0
  const dims = imageDims[project.slug]
  const roleText = role.line ? `${role.tag} · ${role.line}` : role.tag

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: reduce ? 0 : 0.6, ease: 'easeOut' }}
      className="py-16 md:py-20 border-t border-surface-container first:border-t-0"
      aria-label={`${project.title} chapter`}
    >
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
        {/* Visual: frame + architecture strip */}
        <div className={`w-full lg:w-[60%] ${visualLeft ? '' : 'lg:order-2'}`}>
          <BrowserFrame
            host={liveHosts[project.slug]}
            alt={`${project.title} — live product screenshot`}
            src={projectImages[project.slug]}
            width={dims?.width ?? 1920}
            height={dims?.height ?? 1080}
          />
          <ArchStrip steps={projectDiagram[project.slug]} />
        </div>

        {/* Text column */}
        <div className={`w-full lg:w-[40%] ${visualLeft ? '' : 'lg:order-1'}`}>
          <div className="flex items-baseline gap-4 mb-3">
            <span className="font-display text-base text-tertiary italic shrink-0">
              No. {String(index + 1).padStart(2, '0')}
            </span>
            <span className="font-label-caps text-label-caps text-primary-container uppercase tracking-widest">
              {projectCategory[project.slug]}
            </span>
          </div>

          <h3 className="font-headline-md text-headline-md text-bone-white mb-3">{project.title}</h3>

          <div className="flex items-center gap-3 flex-wrap mb-5">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
              {roleText}
            </span>
            {role.badge && (
              <span className="px-2 py-0.5 border border-border-hairline rounded font-label-caps text-label-caps text-[10px] uppercase tracking-widest text-on-surface-variant">
                {role.badge}
              </span>
            )}
          </div>

          <div className="mb-4">
            <span className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant mb-1.5 block">
              Problem
            </span>
            <p className="text-sm text-tertiary leading-relaxed">{project.problem}</p>
          </div>

          <SolutionBlock project={project} />

          <div className="mb-5">
            <span className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant mb-1.5 block">
              Result
            </span>
            <p className="text-sm text-tertiary leading-relaxed">{project.results}</p>
          </div>

          <ProofChips metrics={projectMetrics[project.slug]} />

          <div className="mb-6">
            <StackChips stack={project.stack} />
          </div>

          <ChapterButtons project={project} stack />

          <EngineeringExpander decisions={project.keyDecisions} />
        </div>
      </div>
    </motion.article>
  )
}

const IndexRow: FC<{ project: Project; index: number }> = ({ project, index }) => {
  const reduce = useReducedMotion()
  const role = chapterRole(project.slug)
  const metric = projectMetrics[project.slug][0]
  const roleText = role.line ? `${role.tag} · ${role.line}` : role.tag

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: reduce ? 0 : 0.6, ease: 'easeOut' }}
      className="py-8 md:py-10 border-t border-surface-container first:border-t-0"
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-4 flex-wrap">
            <span className="font-display text-sm text-tertiary italic shrink-0">
              No. {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-bone-white">
              {project.title}
            </h3>
            {role.badge && (
              <span className="px-2 py-0.5 border border-border-hairline rounded font-label-caps text-label-caps text-[10px] uppercase tracking-widest text-on-surface-variant self-center">
                {role.badge}
              </span>
            )}
          </div>
          <p className="mt-3 font-mono text-[11px] md:text-xs text-tertiary leading-relaxed max-w-3xl">
            {roleText} · {project.problem} · {metric}
          </p>
        </div>
        <div className="shrink-0">
          <ChapterButtons project={project} />
        </div>
      </div>
    </motion.div>
  )
}

export const Artifacts: FC = () => {
  const [view, setView] = useState<'chapters' | 'index'>('chapters')

  return (
    <section className="relative w-full px-6 md:px-16 py-16 md:py-24 bg-surface-dim" id="artifacts">
      <div className="max-w-6xl mx-auto relative">
        <div className="absolute -top-12 md:-top-16 right-0 select-none pointer-events-none rounded-full bg-[rgba(249,94,20,.10)] blur-[130px] w-64 h-64 opacity-20 z-0 -rotate-6"></div>

        <div className="relative z-10 mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-4 h-[1px] bg-primary-container" />
              <span className="font-label-caps text-label-caps text-primary-container uppercase tracking-widest">
                Scene 03 — Artifacts
              </span>
            </div>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-bone-white max-w-3xl">
              Five systems, shipped.
            </h2>
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 rounded-full border border-border-hairline bg-surface-container-low self-start md:self-auto shrink-0"
            role="group"
            aria-label="Project view"
          >
            {(['chapters', 'index'] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setView(v)}
                aria-pressed={view === v}
                className={`px-4 py-1.5 rounded-full font-label-caps text-[12px] tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container ${
                  view === v
                    ? 'bg-primary-container text-surface-container-lowest'
                    : 'text-tertiary hover:text-bone-white'
                }`}
              >
                {v === 'chapters' ? 'Chapters' : 'Index'}
              </button>
            ))}
          </div>
        </div>

        <div className="relative z-10">
          {projects.map((project, index) =>
            view === 'chapters' ? (
              <Chapter key={project.slug} project={project} index={index} />
            ) : (
              <IndexRow key={project.slug} project={project} index={index} />
            )
          )}
        </div>
      </div>
    </section>
  )
}
