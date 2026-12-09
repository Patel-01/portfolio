import { motion } from 'framer-motion'
import { resume } from '../data/resume'
import { RevealHeading } from './cinematic'

type CaseStudy = (typeof resume.caseStudies)[number]

function Flow({ steps, color }: { steps: readonly string[]; color: string }) {
  return (
    <ol className="flex flex-col gap-0" aria-label="How it works">
      {steps.map((step, i) => (
        <li key={step} className="flex gap-3">
          <div className="flex flex-col items-center" aria-hidden>
            <span
              className="w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0"
              style={{ background: `${color}1A`, color, border: `1px solid ${color}40` }}
            >
              {i + 1}
            </span>
            {i < steps.length - 1 && <span className="w-px flex-1 min-h-3" style={{ background: `${color}33` }} />}
          </div>
          <p className="text-sm text-fg-muted leading-relaxed pb-3">{step}</p>
        </li>
      ))}
    </ol>
  )
}

function Study({ study, index }: { study: CaseStudy; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-5%' }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-border bg-bg-2/80 p-6 sm:p-8"
      aria-labelledby={`cs-${index}`}
    >
      <header className="mb-6">
        <span
          className="text-xs font-semibold px-2.5 py-1 rounded-full"
          style={{ background: `${study.color}1A`, color: study.color }}
        >
          {study.client} · {study.period}
        </span>
        <h3 id={`cs-${index}`} className="text-2xl sm:text-3xl font-bold text-fg mt-4 leading-tight">
          {study.title}
        </h3>
        <p className="text-fg-muted mt-2 max-w-3xl leading-relaxed">{study.problem}</p>
      </header>

      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wide text-fg-subtle mb-4">How it works</h4>
          <Flow steps={study.flow} color={study.color} />
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wide text-fg-subtle mb-4">Decisions & trade-offs</h4>
          <ul className="flex flex-col gap-3">
            {study.decisions.map(d => (
              <li key={d.title} className="text-sm leading-relaxed">
                <span className="font-semibold text-fg">{d.title}</span>{' '}
                <span className="text-fg-muted">{d.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-border grid grid-cols-2 sm:grid-cols-4 gap-4">
        {study.results.map(r => (
          <div key={r.label}>
            <div className="text-2xl font-black grad-text leading-none">{r.value}</div>
            <div className="text-xs text-fg-muted mt-1.5 leading-snug">{r.label}</div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-1.5">
        {study.stack.map(s => (
          <span key={s} className="text-[11px] px-2 py-0.5 rounded-md border border-border text-fg-muted">{s}</span>
        ))}
      </div>
    </motion.article>
  )
}

export function CaseStudies() {
  return (
    <section id="case-studies" className="section">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-5%' }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <span className="text-violet text-[13px] font-bold mb-3 block tracking-wide uppercase">Case studies</span>
          <RevealHeading weight={700} className="text-4xl font-bold text-fg leading-tight">
            How I built them.
          </RevealHeading>
        </motion.div>

        <div className="flex flex-col gap-6">
          {resume.caseStudies.map((study, i) => (
            <Study key={study.title} study={study} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
