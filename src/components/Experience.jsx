import React from 'react'
import { FaMapMarkerAlt } from 'react-icons/fa'
import Reveal from './Reveal'
import RichText from './RichText'

const roles = [
  {
    title: 'Data Scientist',
    org: 'University of Northern Iowa — Institutional Effectiveness and Planning',
    location: 'Cedar Falls, Iowa',
    period: 'Aug 2026 – Present',
    current: true,
    tech: ['Python', 'CatBoost', 'Scikit-learn', 'SQL', 'Tableau'],
    bullets: [
      'Developed a **CatBoost model** using 20,000+ applicant records to predict enrollment likelihood (**0.93 AUC**), generating enrollment forecasts used by the University President and senior leadership for **annual budget planning**.',
      'Analyzed 5,100+ course enrollments using cross-validated **logistic regression**, finding high school GPA predicted passing better than ALEKS (**AUC 0.83–0.91 vs. 0.43–0.67**), informing leadership’s placement-test contract renewal decision.',
      'Build and maintain **15+ Tableau dashboards**, integrating data from **10+ sources** to track institutional **KPIs** and support enrollment forecasting, budget planning, and resource allocation.',
    ],
  },
  {
    title: 'Data Analyst',
    org: 'University of Northern Iowa — College of Education',
    location: 'Cedar Falls, Iowa',
    period: 'Jul 2026 – Present',
    current: true,
    tech: ['Python', 'R', 'Excel'],
    bullets: [
      'Analyze **8,000+ student records** using Python and R to identify performance trends over time, helping academic advisors develop targeted student-support and intervention strategies.',
      'Validate and reconcile **400+ student records weekly** across multiple source files, identifying incomplete or conflicting information before submission.',
      'Maintain **98% data accuracy**, reducing downstream corrections and improving the reliability of institutional records.',
    ],
  },
  {
    title: 'Software Engineer Intern',
    org: 'Advance Iowa',
    location: 'Cedar Falls, Iowa',
    period: 'Jun 2026 – Aug 2026',
    current: false,
    tech: ['TypeScript', 'Next.js', 'NestJS', 'PostgreSQL', 'Prisma'],
    bullets: [
      'Built **Milestone**, a full-stack engagement-tracking platform using **Next.js, NestJS, PostgreSQL, and Prisma**, centralizing Advance Iowa’s organizational contacts, business engagements, and program records.',
      'Automated annual **Excel and PDF reports** with fiscal-year filtering, client deduplication, and county-level aggregation, reducing manual data entry by **80%** and saving **3 hours per day**.',
      'Developed **interactive dashboards** displaying monthly activity, program performance, and **engagement trends**, enabling staff to monitor outreach and prepare fiscal-year summaries.',
    ],
  },
]

const Experience = () => {
  return (
    <section id="experience" className="py-24">
      <div className="section-wrap">
        <p className="section-kicker">Experience</p>
        <h2 className="section-title mb-4">Data & internships</h2>
        <p className="text-ink-500 max-w-2xl mb-12">
          From institutional analytics to full-stack engineering&mdash;focused on clean data
          pipelines, dashboards, and measurable outcomes.
        </p>

        <div className="space-y-6">
          {roles.map((job, i) => (
            <Reveal key={job.org} delay={i * 90}>
              <article className="card-surface p-8 lg:p-10 relative transition-transform hover:-translate-y-1">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-ink-900">{job.org}</h3>
                    <p className="text-accent font-medium mt-1">{job.title}</p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-sm text-ink-400">
                      <span className="inline-flex items-center gap-1.5">
                        <FaMapMarkerAlt className="text-ink-300" />
                        {job.location}
                      </span>
                      <span className={job.current ? 'text-accent font-medium' : ''}>
                        {job.period}
                      </span>
                    </div>
                  </div>
                  {job.current && (
                    <span className="inline-flex self-start rounded-full bg-accent-light px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent-dark border border-accent/20">
                      Current
                    </span>
                  )}
                </div>
                {job.tech && (
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
                    {job.tech.map((tech) => (
                      <li key={tech} className="tag-pill">{tech}</li>
                    ))}
                  </ul>
                )}
                <ul className="mt-8 space-y-3 text-ink-500 leading-relaxed">
                  {job.bullets.map((b) => (
                    <li key={b} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span><RichText text={b} /></span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
