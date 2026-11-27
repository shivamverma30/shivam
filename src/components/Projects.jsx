// src/components/Projects.jsx
// Two-tier project section:
//   1. Featured Projects  — large, visually emphasised cards (ROBIN AI, HemoScan AI, GreenCart)
//   2. Other Projects     — compact secondary grid (Stayhub, CaraKart, SaveKaro, Testify)

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { HiStar, HiCheckCircle, HiPause } from 'react-icons/hi';
import { featuredProjects, otherProjects, profiles } from '../data';

/* ─────────────────────────────────────────────
   FEATURED PROJECT CARD
   Large card with highlight chips, prominent
   description, and dual CTA buttons.
───────────────────────────────────────────── */
function FeaturedCard({ project, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      id={`project-${project.id}`}
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15, ease: 'easeOut' }}
      className="project-featured-card flex flex-col group"
    >
      <div className="project-glass-noise" />

      {/* Gradient top bar — thicker on featured */}
      <div className={`h-[3px] w-full bg-gradient-to-r ${project.gradient}`} />

      {/* Glow orb */}
      <div className="project-glow-orb" />

      <div className="p-7 sm:p-8 flex flex-col flex-1">

        {/* ── Top row: featured badge + label + link icons ── */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-full font-semibold"
              style={{ backgroundColor: 'rgba(0,212,170,0.12)', color: '#00D4AA', border: '1px solid rgba(0,212,170,0.25)' }}
            >
              <HiStar className="w-3 h-3" />
              Featured
            </span>
            {project.label && (
              <span
                className="text-xs font-mono px-2.5 py-1 rounded-full"
                style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}
              >
                {project.label}
              </span>
            )}
          </div>

          {/* Link icons */}
          <div className="flex gap-2">
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub repository"
              className="p-1.5 rounded-lg hover:text-accent transition-colors project-icon-btn"
              style={{ color: 'var(--text-secondary)' }}
              whileHover={{ scale: 1.2 }}
            >
              <FaGithub className="w-4 h-4" />
            </motion.a>
            {project.live && (
              <motion.a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Live demo"
                className="p-1.5 rounded-lg hover:text-accent transition-colors project-icon-btn"
                style={{ color: 'var(--text-secondary)' }}
                whileHover={{ scale: 1.2 }}
              >
                <FaExternalLinkAlt className="w-3.5 h-3.5" />
              </motion.a>
            )}
          </div>
        </div>

        {/* ── Title ── */}
        <h3
          className="text-xl sm:text-2xl font-bold mb-3 group-hover:text-accent transition-colors leading-snug"
          style={{ color: 'var(--text-primary)' }}
        >
          {project.title}
        </h3>

        {/* ── Description ── */}
        <p
          className="text-sm sm:text-base leading-relaxed mb-5"
          style={{ color: 'var(--text-secondary)' }}
        >
          {project.description}
        </p>

        {/* ── Highlight chips ── */}
        {project.highlights && (
          <div className="flex flex-col gap-2 mb-6">
            {project.highlights.map((h) => (
              <div key={h} className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                <HiCheckCircle className="w-4 h-4 flex-shrink-0 text-accent" />
                <span>{h}</span>
              </div>
            ))}
          </div>
        )}

        {/* ── Tech tags ── */}
        <div className="flex flex-wrap gap-1.5 mb-6 mt-auto">
          {project.tech.map((t) => (
            <span key={t} className="tech-tag project-tech-tag">{t}</span>
          ))}
        </div>

        {/* ── CTA buttons ── */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline flex-1 justify-center text-sm py-2.5"
          >
            <FaGithub className="w-4 h-4" />
            View Code
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex-1 justify-center text-sm py-2.5"
            >
              <FaExternalLinkAlt className="w-3.5 h-3.5" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   OTHER PROJECT CARD (compact)
   Smaller card, no highlight chips.
   Supports optional "paused" status badge.
───────────────────────────────────────────── */
function OtherCard({ project, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const isPaused = project.status === 'paused';

  return (
    <motion.div
      id={`project-${project.id}`}
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
      whileHover={{ y: -6 }}
      className="project-glass-card flex flex-col overflow-hidden group"
    >
      <div className="project-glass-noise" />
      <div className="project-glow-orb" />

      {/* Gradient top bar */}
      <div className={`h-1.5 w-full bg-gradient-to-r ${project.gradient}`} />

      <div className="p-5 sm:p-6 flex flex-col flex-1">

        {/* ── Title row + link icons ── */}
        <div className="flex items-start justify-between mb-2">
          {/* Status badge */}
          {isPaused ? (
            <span
              className="flex items-center gap-1.5 text-xs font-mono px-2 py-0.5 rounded-full"
              style={{ backgroundColor: 'rgba(139,92,246,0.1)', color: '#a78bfa', border: '1px solid rgba(139,92,246,0.25)' }}
            >
              <HiPause className="w-3 h-3" />
              Development Paused
            </span>
          ) : (
            <div />
          )}
          {/* Link icons */}
          <div className="flex gap-1.5">
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub repository"
              className="p-1.5 rounded-lg hover:text-accent transition-colors project-icon-btn"
              style={{ color: 'var(--text-secondary)' }}
              whileHover={{ scale: 1.2 }}
            >
              <FaGithub className="w-3.5 h-3.5" />
            </motion.a>
            {project.live && project.live !== '' && (
              <motion.a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Live demo"
                className="p-1.5 rounded-lg hover:text-accent transition-colors project-icon-btn"
                style={{ color: 'var(--text-secondary)' }}
                whileHover={{ scale: 1.2 }}
              >
                <FaExternalLinkAlt className="w-3 h-3" />
              </motion.a>
            )}
          </div>
        </div>

        {/* ── Title ── */}
        <h3
          className="text-base font-bold mb-2 group-hover:text-accent transition-colors leading-snug"
          style={{ color: 'var(--text-primary)' }}
        >
          {project.title}
        </h3>

        {/* ── Description ── */}
        <p
          className="text-sm leading-relaxed flex-1 mb-4"
          style={{ color: 'var(--text-secondary)' }}
        >
          {project.description}
        </p>

        {/* ── Tech tags ── */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.map((t) => (
            <span key={t} className="tech-tag project-tech-tag">{t}</span>
          ))}
        </div>

        {/* ── CTA buttons ── */}
        <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t" style={{ borderColor: 'var(--border)' }}>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline flex-1 justify-center text-xs py-2"
          >
            <FaGithub className="w-3.5 h-3.5" />
            GitHub
          </a>
          {project.live && project.live !== '' && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex-1 justify-center text-xs py-2"
            >
              <FaExternalLinkAlt className="w-3 h-3" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   PROJECTS SECTION
───────────────────────────────────────────── */
export default function Projects() {
  const headerRef  = useRef(null);
  const otherRef   = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true });
  const isOtherInView  = useInView(otherRef,  { once: true, margin: '-60px' });

  return (
    <section id="projects" className="py-20 sm:py-24 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="project-section-bg" />
      <div className="project-section-bg-2" />

      <div className="section-wrapper">

        {/* ── Section header ── */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-accent font-mono text-sm mb-2">04. projects</p>
          <h2 className="section-title">Selected Projects</h2>
          <div className="w-12 h-1 rounded-full bg-accent mt-3" />
          <p className="mt-4 text-sm max-w-lg" style={{ color: 'var(--text-secondary)' }}>
            Flagship AI/ML and full-stack builds, followed by additional frontend and utility projects.
          </p>
        </motion.div>

        {/* ══════════════════════════════════════
            FEATURED PROJECTS
            2-column grid on md+, single col mobile
        ══════════════════════════════════════ */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {featuredProjects.map((project, i) => (
            <FeaturedCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* ══════════════════════════════════════
            OTHER PROJECTS — sub-header
        ══════════════════════════════════════ */}
        <motion.div
          ref={otherRef}
          initial={{ opacity: 0, y: 20 }}
          animate={isOtherInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          {/* Divider */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px" style={{ backgroundColor: 'var(--border)' }} />
            <span
              className="text-xs font-mono px-3 py-1 rounded-full flex-shrink-0"
              style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}
            >
              More Projects
            </span>
            <div className="flex-1 h-px" style={{ backgroundColor: 'var(--border)' }} />
          </div>
        </motion.div>

        {/* ══════════════════════════════════════
            OTHER PROJECTS GRID
            3-column on lg, 2-column on sm, 1 on mobile
        ══════════════════════════════════════ */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {otherProjects.map((project, i) => (
            <OtherCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* ── GitHub CTA ── */}
        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0 }}
          animate={isHeaderInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
        >
          <a
            href={profiles.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex"
          >
            <FaGithub className="w-4 h-4" />
            View All Projects on GitHub
          </a>
        </motion.div>

      </div>
    </section>
  );
}
