import React from 'react';
import { notFound } from 'next/navigation';
import CaseStudyTemplate from '@/components/CaseStudyTemplate';
import { PROJECTS_DATA } from '@/data/projects';

// Generate static params for all projects
export function generateStaticParams() {
  return Object.keys(PROJECTS_DATA).map((id) => ({
    id: id,
  }));
}

export default async function ProjectShowcasePage({ params }) {
  const { id } = await params;
  
  const project = PROJECTS_DATA[id];

  if (!project) {
    notFound(); // Triggers 404 if project doesn't exist
  }

  return <CaseStudyTemplate project={project} />;
}
