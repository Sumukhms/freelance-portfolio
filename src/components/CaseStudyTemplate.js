'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Hero,
  Section,
  Card,
  Badge,
  Grid,
  StatBox,
  Timeline,
  Button,
  GradientText,
  LightboxGallery,
  VideoPlayer,
  ArchitectureDiagram,
  CodeSnippet,
} from '@/components/componentLibrary';
import { DARK_LUXURY, WARM_EDITORIAL, VIBRANT_GRADIENT } from '@/lib/designTokens';

const THEMES = {
  DARK_LUXURY,
  WARM_EDITORIAL,
  VIBRANT_GRADIENT
};

/**
 * CASE STUDY TEMPLATE
 * 
 * This is a reusable template for any project case study.
 * Just swap in your content and images.
 * 
 * Includes:
 * - Hero section
 * - Problem/Solution overview
 * - Key metrics/outcomes
 * - Process breakdown (timeline)
 * - Technical stack
 * - Gallery/screenshots
 * - Lessons learned
 * - Next steps/CTA
 */

export default function CaseStudyTemplate({ project }) {
  const theme = THEMES[project?.themeId] || DARK_LUXURY; // Dynamically swap theme

  React.useEffect(() => {
    // Forcefully reset any scroll locks that might have been carried over from the 3D Canvas route
    document.documentElement.style.overflow = 'auto';
    document.body.style.overflow = 'auto';
    document.documentElement.style.height = 'auto';
    document.body.style.height = 'auto';
  }, []);

  if (!project) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      style={{ backgroundColor: theme.colors.bg.primary, minHeight: '100vh', color: theme.colors.text.primary, fontFamily: theme.typography.fonts.body, position: 'relative' }}
    >
      
      {/* Floating Back Navigation */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5, type: 'spring', bounce: 0.4 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        style={{
          position: 'absolute',
          top: '2rem',
          left: '2rem',
          zIndex: 100,
        }}
      >
        <Link href="/" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          color: theme.colors.text.primary,
          textDecoration: 'none',
          fontFamily: theme.typography.fonts.code,
          fontSize: '0.9rem',
          padding: '12px 20px',
          backgroundColor: 'rgba(255,255,255,0.03)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          borderRadius: '30px',
          border: theme.borders.light,
          cursor: 'pointer',
          transition: 'all 0.3s ease'
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Back to Portfolio
        </Link>
      </motion.div>

      {/* HERO */}
      <Hero
        theme={theme}
        title={project.title}
        subtitle={project.tagline}
        backgroundImage={project.heroImage}
        livePreview={project.livePreview}
        github={project.github}
      />

      {/* OVERVIEW */}
      <Section
        theme={theme}
        title="Overview"
        subtitle="The challenge and our approach"
      >
        <Grid theme={theme} columns={2}>
          <Card theme={theme} variant="elevated">
            <h3 style={{ margin: '0 0 12px 0', color: theme.colors.accent.primary, fontFamily: theme.typography.fonts.display }}>
              The Challenge
            </h3>
            <p style={{ margin: 0, color: theme.colors.text.secondary, lineHeight: 1.6 }}>
              {project.challenge}
            </p>
          </Card>
          <Card theme={theme} variant="elevated">
            <h3 style={{ margin: '0 0 12px 0', color: theme.colors.accent.primary, fontFamily: theme.typography.fonts.display }}>
              Our Solution
            </h3>
            <p style={{ margin: 0, color: theme.colors.text.secondary, lineHeight: 1.6 }}>
              {project.solution}
            </p>
          </Card>
        </Grid>
      </Section>

      {/* KEY METRICS */}
      {project.metrics && project.metrics.length > 0 && (
        <Section theme={theme} dark title="Impact">
          <Grid theme={theme} columns={4}>
            {project.metrics.map((metric, i) => (
              <StatBox
                key={i}
                theme={theme}
                value={metric.value}
                label={metric.label}
                change={metric.change}
                changeType={metric.changeType}
              />
            ))}
          </Grid>
        </Section>
      )}

      {/* PROCESS TIMELINE */}
      {project.timeline && project.timeline.length > 0 && (
        <Section theme={theme} title="Our Process">
          <Card theme={theme} variant="flat">
            <Timeline
              theme={theme}
              items={project.timeline}
              vertical={true}
            />
          </Card>
        </Section>
      )}

      {/* TECHNICAL DETAILS */}
      <Section theme={theme} dark>
        <Grid theme={theme} columns={2}>
          <div>
            <h3
              style={{
                margin: '0 0 24px 0',
                fontSize: theme.typography.scale['2xl'].size,
                fontWeight: 700,
                color: theme.colors.text.primary,
                fontFamily: theme.typography.fonts.display,
              }}
            >
              Technical Stack
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {project.techStack?.map((tech, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      backgroundColor: theme.colors.accent.primary,
                    }}
                  />
                  <span style={{ color: theme.colors.text.secondary, fontFamily: theme.typography.fonts.code }}>
                    {tech}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3
              style={{
                margin: '0 0 24px 0',
                fontSize: theme.typography.scale['2xl'].size,
                fontWeight: 700,
                color: theme.colors.text.primary,
                fontFamily: theme.typography.fonts.display,
              }}
            >
              Key Features
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {project.features?.map((feature, i) => (
                <Badge key={i} theme={theme} color="default" size="md">
                  {feature}
                </Badge>
              ))}
            </div>
          </div>
        </Grid>
      </Section>

      {/* SYSTEM ARCHITECTURE */}
      {project.architecture && project.architecture.length > 0 && (
        <Section theme={theme} title="System Architecture">
          <ArchitectureDiagram nodes={project.architecture} theme={theme} />
        </Section>
      )}

      {/* CODE SHOWCASE */}
      {project.codeSnippets && project.codeSnippets.length > 0 && (
        <Section theme={theme} title="Under the Hood">
          {project.codeSnippets.map((snippet, i) => (
            <CodeSnippet key={i} snippet={snippet} theme={theme} />
          ))}
        </Section>
      )}

      {/* VIDEO DEMO */}
      {project.videoUrl && (
        <Section theme={theme} title="Project Demo">
          <VideoPlayer theme={theme} url={project.videoUrl} />
        </Section>
      )}

      {/* GALLERY */}
      {project.gallery && project.gallery.length > 0 && (
        <Section theme={theme} title="Gallery">
          <LightboxGallery images={project.gallery} theme={theme} />
        </Section>
      )}

      {/* RESULTS & LEARNINGS */}
      <Section theme={theme} title="Results & Learnings" dark>
        <Grid theme={theme} columns={2}>
          <Card theme={theme} variant="elevated">
            <h3 style={{ margin: '0 0 16px 0', color: theme.colors.accent.primary, fontFamily: theme.typography.fonts.display }}>
              What Worked
            </h3>
            <ul style={{ margin: 0, paddingLeft: '20px', color: theme.colors.text.secondary, lineHeight: 1.6 }}>
              {project.whatWorked?.map((item, i) => (
                <li key={i} style={{ marginBottom: '8px' }}>
                  {item}
                </li>
              ))}
            </ul>
          </Card>

          <Card theme={theme} variant="elevated">
            <h3 style={{ margin: '0 0 16px 0', color: theme.colors.accent.primary, fontFamily: theme.typography.fonts.display }}>
              Lessons Learned
            </h3>
            <ul style={{ margin: 0, paddingLeft: '20px', color: theme.colors.text.secondary, lineHeight: 1.6 }}>
              {project.lessonsLearned?.map((item, i) => (
                <li key={i} style={{ marginBottom: '8px' }}>
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        </Grid>
      </Section>

      {/* NEXT SECTION / EXPANSION */}
      {project.nextSteps && (
        <Section theme={theme} title="What's Next">
          <Card theme={theme} variant="flat">
            <p
              style={{
                margin: 0,
                color: theme.colors.text.secondary,
                lineHeight: 1.8,
                fontSize: theme.typography.scale.base.size,
              }}
            >
              {project.nextSteps}
            </p>
          </Card>
        </Section>
      )}

      {/* CTA */}
      <Section theme={theme} title="Let's Build Something Together" dark>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            padding: theme.spacing['4xl'],
            background: `radial-gradient(circle at 50% 50%, rgba(${theme.colors.accent.primaryRGB || '0, 229, 255'}, 0.1) 0%, transparent 70%)`,
            borderTop: `1px solid rgba(255,255,255,0.05)`,
            borderBottom: `1px solid rgba(255,255,255,0.05)`,
            position: 'relative'
          }}
        >
          <div style={{
            position: 'absolute',
            top: '-1px',
            left: '20%',
            right: '20%',
            height: '1px',
            background: `linear-gradient(90deg, transparent, ${theme.colors.accent.primary}, transparent)`,
            opacity: 0.5
          }} />
          <h2 style={{ 
            fontSize: theme.typography.scale['3xl'].size, 
            margin: `0 0 ${theme.spacing.lg} 0`,
            fontFamily: theme.typography.fonts.display
          }}>
            Ready to <GradientText theme={theme}>scale your vision</GradientText>?
          </h2>
          <p style={{ 
            color: theme.colors.text.secondary, 
            maxWidth: '500px', 
            margin: `0 auto ${theme.spacing.xl} auto`,
            lineHeight: 1.6 
          }}>
            I have availability starting next month to architect and build custom software solutions.
          </p>
          <div style={{ display: 'flex', gap: theme.spacing.md }}>
            <Button theme={theme} variant="primary" size="lg" onClick={() => window.open('mailto:sumukhms.25@gmail.com', '_blank')}>Start a Conversation</Button>
            <Button theme={theme} variant="outline" size="lg" onClick={() => window.location.href = '/'}>View More Projects</Button>
          </div>
        </div>
      </Section>
    </motion.div>
  );
}
