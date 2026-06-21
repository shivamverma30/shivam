// src/components/WorkExperience.jsx
// Work Experience — freelance client engagement card with expand/collapse details.

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { HiLocationMarker, HiChevronDown, HiChevronUp } from 'react-icons/hi';
import { workExperience } from '../data';

/* ── Reusable fade-in wrapper ── */
function FadeIn({ children, delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

/* ── Single experience card ── */
function ExperienceCard({ item, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: 'easeOut' }}
      className="card hover:border-accent/30 transition-all duration-300 group overflow-hidden"
    >
      {/* Gradient accent top bar */}
      <div className={`h-[3px] w-full bg-gradient-to-r ${item.gradient}`} />

      <div className="p-6 sm:p-7">

        {/* ── Header: icon + role/company + links ── */}
        <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-5">

          {/* Icon bubble */}
          <div
            className="flex-shrink-0 w-11 h-11 rounded-2xl flex items-center justify-center text-xl"
            style={{
              background: 'linear-gradient(135deg, rgba(0,212,170,0.15), rgba(0,168,255,0.12))',
              border: '1px solid rgba(0,212,170,0.2)',
            }}
          >
            {item.icon}
          </div>

          {/* Role + company */}
          <div className="flex-1 min-w-0">
            <h3
              className="text-base sm:text-lg font-bold leading-snug mb-1 group-hover:text-accent transition-colors"
              style={{ color: 'var(--text-primary)' }}
            >
              {item.role}
            </h3>

            <p className="text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>
              <span className="italic">{item.project}</span>
              <span className="mx-1.5">·</span>
              <span>{item.company}</span>
              <span className="mx-1.5">·</span>
              <span className="font-mono text-xs">{item.badge}</span>
            </p>

            {/* Period + location */}
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono" style={{ color: 'var(--text-secondary)' }}>
              <span
                className="px-2 py-0.5 rounded-lg"
                style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border)' }}
              >
                {item.period}
              </span>
              <span className="flex items-center gap-1">
                <HiLocationMarker className="w-3 h-3 text-accent" />
                {item.location}
              </span>
            </div>
          </div>

          {/* Link icons — desktop only */}
          <div className="hidden sm:flex gap-2 flex-shrink-0">
            <motion.a
              href={item.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub repository"
              className="p-2 rounded-xl hover:text-accent transition-colors"
              style={{
                color: 'var(--text-secondary)',
                backgroundColor: 'var(--card-bg)',
                border: '1px solid var(--border)',
              }}
              whileHover={{ scale: 1.1 }}
              title="Source Code"
            >
              <FaGithub className="w-4 h-4" />
            </motion.a>
            <motion.a
              href={item.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Live project"
              className="p-2 rounded-xl hover:text-accent transition-colors"
              style={{
                color: 'var(--text-secondary)',
                backgroundColor: 'var(--card-bg)',
                border: '1px solid var(--border)',
              }}
              whileHover={{ scale: 1.1 }}
              title="Live Site"
            >
              <FaExternalLinkAlt className="w-3.5 h-3.5" />
            </motion.a>
          </div>
        </div>

        {/* ── Summary — always visible, human-written ── */}
        <p
          className="text-sm leading-relaxed mb-5"
          style={{ color: 'var(--text-secondary)' }}
        >
          {item.summary}
        </p>

        {/* ── Tech stack ── */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {item.tech.map((t) => (
            <span key={t} className="tech-tag">{t}</span>
          ))}
        </div>

        {/* ── Expandable details ── */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key="details"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div
                className="mb-5 pt-4 border-t grid sm:grid-cols-2 gap-3"
                style={{ borderColor: 'var(--border)' }}
              >
                {item.details.map((d) => (
                  <div
                    key={d.area}
                    className="rounded-xl p-3.5"
                    style={{
                      backgroundColor: 'rgba(0,212,170,0.05)',
                      border: '1px solid rgba(0,212,170,0.14)',
                    }}
                  >
                    <p className="text-xs font-mono font-semibold text-accent mb-1">{d.area}</p>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {d.text}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Bottom row: Show Details toggle + mobile links ── */}
        <div
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-4 border-t"
          style={{ borderColor: 'var(--border)' }}
        >
          {/* Toggle button */}
          <button
            onClick={() => setExpanded((v) => !v)}
            className="flex items-center justify-center gap-1.5 text-xs font-mono px-4 py-2 rounded-xl transition-all duration-200 hover:text-accent"
            style={{
              color: 'var(--text-secondary)',
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border)',
            }}
            aria-expanded={expanded}
          >
            {expanded ? (
              <>
                Hide details <HiChevronUp className="w-3.5 h-3.5" />
              </>
            ) : (
              <>
                Show details <HiChevronDown className="w-3.5 h-3.5" />
              </>
            )}
          </button>

          {/* Spacer */}
          <div className="flex-1 hidden sm:block" />

          {/* Links — visible on all sizes in the footer row */}
          <a
            href={item.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline justify-center text-xs py-2 sm:w-auto"
          >
            <FaGithub className="w-3.5 h-3.5" />
            Code
          </a>
          <a
            href={item.live}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary justify-center text-xs py-2 sm:w-auto"
          >
            <FaExternalLinkAlt className="w-3 h-3" />
            Live Site
          </a>
        </div>

      </div>
    </motion.div>
  );
}

/* ── Section ── */
export default function WorkExperience() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  return (
    <section id="experience" className="py-20 sm:py-24" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="section-wrapper">

        {/* Section header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-accent font-mono text-sm mb-2">02. experience</p>
          <h2 className="section-title">Work Experience</h2>
          <div className="w-12 h-1 rounded-full bg-accent mt-3" />
          <p className="mt-4 text-sm max-w-lg" style={{ color: 'var(--text-secondary)' }}>
            Real client work. Production software. Shipped and running.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="max-w-3xl mx-auto flex flex-col gap-6">
          {workExperience.map((item, i) => (
            <ExperienceCard key={item.id} item={item} index={i} />
          ))}
        </div>

        {/* Open to work note */}
        <FadeIn delay={0.35}>
          <div className="mt-10 flex justify-center">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium border"
              style={{
                backgroundColor: 'rgba(0,212,170,0.07)',
                borderColor: 'rgba(0,212,170,0.22)',
                color: 'var(--accent)',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Open to full-time roles and freelance engagements
            </div>
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
